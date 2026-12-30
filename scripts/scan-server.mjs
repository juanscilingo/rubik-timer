import {pairingAction} from '../relay/worker.js';
import http from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { waitForTunnel } from './tunnel-readiness.mjs';

const port=18444, sessions=new Map(), TTL=30*60*1000, faces=['U','R','F','D','L','B'];
let tunnel, tunnelUrl, ready=false, checking=false, idleSince=Date.now(), closing=false;
function shutdown(){if(closing)return;closing=true;tunnel?.kill();server.close();setTimeout(()=>process.exit(),500).unref()}
process.on('message',message=>{if(message==='shutdown')shutdown()});process.on('disconnect',shutdown);process.on('SIGINT',shutdown);process.on('SIGTERM',shutdown);process.on('exit',()=>tunnel?.kill());
function handleAction(req,res,session){
 const params=new URL(req.url,'http://local').searchParams;
 const reply=pairingAction(session,params.get('op'),params.get('id'));
 return json(res,reply?200:409,reply||{error:'Invalid pairing action'});
}
function json(res,status,data){res.writeHead(status,{'content-type':'application/json','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(data))}
function local(req){return ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)&&/^(localhost|127\.0\.0\.1):18444$/.test(req.headers.host||'')}
function allowedOrigin(origin){try{const u=new URL(origin);return u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname)}catch{return false}}
function body(req){return new Promise((resolve,reject)=>{let content='';req.on('data',chunk=>{content+=chunk;if(content.length>16384){reject(Error('Too large'));req.destroy()}});req.on('end',()=>{try{resolve(JSON.parse(content))}catch{reject(Error('Invalid JSON'))}});req.on('error',reject)})}
function file(res,name,type){res.writeHead(200,{'content-type':type,'cache-control':'no-store','x-content-type-options':'nosniff','content-security-policy':"default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; img-src 'self' data:"});res.end(readFileSync(new URL('../scanner/'+name,import.meta.url)))}
const server=http.createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://local').pathname, origin=req.headers.origin;
 if(path.startsWith('/api/session')){
  if(!local(req)||!allowedOrigin(origin))return json(res,403,{error:'Access denied'});
  res.setHeader('access-control-allow-origin',origin);res.setHeader('vary','Origin');res.setHeader('access-control-allow-methods','GET, POST, DELETE, OPTIONS');res.setHeader('access-control-allow-headers','content-type');
  if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
  if(req.method==='POST'&&path==='/api/session'){const token=randomBytes(32).toString('hex'),expires=Date.now()+TTL;sessions.set(token,{expires,result:null,requested:true});return json(res,200,{token,setupUrl:`${tunnelUrl}/#${token}`,expires})}
  const match=path.match(/^\/api\/session\/([a-f0-9]{64})$/), session=match&&sessions.get(match[1]);
  if(!session||session.expires<Date.now())return json(res,404,{error:'Pairing expired'});
  if(req.method==='POST')return handleAction(req,res,session);
  if(req.method==='DELETE'){sessions.delete(match[1]);idleSince=Date.now()-59000;return json(res,200,{ok:true})}
  if(req.method==='GET')return json(res,200,{result:session.result,id:session.id,paired:!!session.paired,expires:session.expires});return json(res,405,{error:'Method not allowed'});
 }
 if(!tunnelUrl||req.headers.host!==new URL(tunnelUrl).host)return json(res,403,{error:'Access denied'});
 if(path.startsWith('/api/')){
  const match=path.match(/^\/api\/scan\/([a-f0-9]{64})$/),session=match&&sessions.get(match[1]);
  if(!session||session.expires<Date.now())return json(res,404,{error:'Pairing expired'});
  if(origin!==tunnelUrl)return json(res,403,{error:'Access denied'});
  if(req.method!=='POST')return json(res,405,{error:'Method not allowed'});
  if(req.url.includes('?op='))return handleAction(req,res,session);
  if(session.result)return json(res,409,{error:'Scan already submitted'});
  const data=await body(req);
  if(!data.faces||!faces.every(f=>Array.isArray(data.faces[f])&&data.faces[f].length===9&&data.faces[f][4]===f&&data.faces[f].every(v=>faces.includes(v))))return json(res,400,{error:'Invalid face colors'});
  session.id=randomBytes(16).toString('hex');session.expires=Date.now()+TTL;session.result=data.faces;return json(res,200,{ok:true});
 }
 if(req.method!=='GET')return json(res,405,{error:'Method not allowed'});
 const assets={'/':['index.html','text/html; charset=utf-8'],'/logo.svg':['logo.svg','image/svg+xml'],'/scanner.js':['scanner.js','text/javascript; charset=utf-8'],'/colors.js':['colors.js','text/javascript; charset=utf-8'],'/live.js':['live.js','text/javascript; charset=utf-8'],'/orientation.js':['orientation.js','text/javascript; charset=utf-8'],'/scanner.css':['scanner.css','text/css; charset=utf-8']};
 if(assets[path])return file(res,...assets[path]);return json(res,404,{error:'Not found'});
}catch(e){if(!res.headersSent)json(res,500,{error:'Scanner error'})}});
server.on('error',err=>{console.error('Phone scanner could not start:',err.message);shutdown()});
server.listen(port,'127.0.0.1',()=>{
 tunnel=spawn('cloudflared',['tunnel','--no-autoupdate','--url',`http://127.0.0.1:${port}`],{windowsHide:true,stdio:['ignore','pipe','pipe']});
 let output='';const read=chunk=>{output=(output+chunk.toString()).slice(-16000);const match=output.match(/https:\/\/(?!api\.)[a-z0-9-]+\.trycloudflare\.com\b/i);if(match&&!tunnelUrl)tunnelUrl=match[0];if(tunnelUrl&&!checking&&output.includes('Registered tunnel connection')){checking=true;waitForTunnel(tunnelUrl).then(()=>{if(!closing){ready=true;idleSince=Date.now();console.log('Phone scanner tunnel ready')}}).catch(err=>{if(!closing){console.error(err.message);shutdown()}})}};
 tunnel.stdout.on('data',read);tunnel.stderr.on('data',read);
 tunnel.on('error',()=>{console.error('Could not start cloudflared. Install Cloudflare Tunnel and ensure it is on PATH.');shutdown()});
 tunnel.on('exit',()=>{if(!closing){console.error('Cloudflare Tunnel stopped. Check your internet connection.');shutdown()}});
});
setInterval(()=>{for(const [token,s] of sessions)if(s.expires<Date.now())sessions.delete(token);if(sessions.size)idleSince=Date.now();else if(ready&&Date.now()-idleSince>60000)shutdown()},2000).unref();
