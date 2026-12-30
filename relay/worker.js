// A short-lived bearer-token mailbox. Deploy separately from the static GitHub Pages site.
const TTL=15*60*1000, FACES=['U','R','F','D','L','B'];
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
export class PairingRoom {
 constructor(state){this.state=state}
 async fetch(request){
  const method=request.method, stored=await this.state.storage.get('session');
  if(method==='POST'&&new URL(request.url).pathname==='/session'){
   if(stored&&stored.expires>Date.now())return json({error:'Session already exists'},409);
   const session={expires:Date.now()+TTL,result:null};await this.state.storage.put('session',session);await this.state.storage.setAlarm(session.expires);return json({expires:session.expires});
  }
  if(!stored||stored.expires<=Date.now())return json({error:'Pairing expired'},404);
  if(method==='DELETE'){await this.state.storage.deleteAll();return json({ok:true})}
  if(method==='GET')return json({result:stored.result,expires:stored.expires});
  if(method==='POST'&&new URL(request.url).pathname==='/scan'){
   if(stored.result)return json({error:'Scan already submitted'},409);
   if(Number(request.headers.get('content-length')||0)>4096)return json({error:'Scan too large'},413);
   let text=await request.text();if(text.length>4096)return json({error:'Scan too large'},413);
   let data;try{data=JSON.parse(text)}catch{return json({error:'Invalid scan'},400)}
   if(!data.faces||!FACES.every(f=>Array.isArray(data.faces[f])&&data.faces[f].length===9&&data.faces[f][4]===f&&data.faces[f].every(v=>FACES.includes(v))))return json({error:'Invalid face colors'},400);
   stored.result=Object.fromEntries(FACES.map(f=>[f,data.faces[f]]));await this.state.storage.put('session',stored);return json({ok:true});
  }
  return json({error:'Method not allowed'},405);
 }
 async alarm(){await this.state.storage.deleteAll()}
}
export default {async fetch(request,env){
 const origin=request.headers.get('origin');
 const local=origin==='http://localhost:8000'||origin==='http://127.0.0.1:8000';
 if(!env.ALLOWED_ORIGIN||(!local&&origin!==env.ALLOWED_ORIGIN))return json({error:'Access denied'},403);
 const cors={'access-control-allow-origin':origin,'access-control-allow-methods':'GET, POST, DELETE, OPTIONS','access-control-allow-headers':'content-type','vary':'Origin'};
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 const match=new URL(request.url).pathname.match(/^\/(session|scan)\/([a-f0-9]{64})$/);
 if(!match)return new Response(JSON.stringify({error:'Not found'}),{status:404,headers:{...cors,'content-type':'application/json'}});
 const [,kind,token]=match;
 if((kind==='scan'&&request.method!=='POST')||(kind==='session'&&!['GET','POST','DELETE'].includes(request.method)))return new Response(null,{status:405,headers:cors});
 const stub=env.PAIRING_ROOMS.get(env.PAIRING_ROOMS.idFromName(token));
 const response=await stub.fetch(new Request(`https://room.invalid/${kind}`,request));
 const headers=new Headers(response.headers);for(const [key,value] of Object.entries(cors))headers.set(key,value);
 return new Response(response.body,{status:response.status,headers});
}};
