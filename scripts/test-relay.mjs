import { strict as assert } from 'node:assert';
import worker,{PairingRoom} from '../relay/worker.js';
const rooms=new Map(),origin='https://example.github.io',env={ALLOWED_ORIGIN:origin,PAIRING_ROOMS:{idFromName:x=>x,get(id){if(!rooms.has(id)){let data;const state={storage:{get:async()=>data,put:async(_,v)=>{data=structuredClone(v)},deleteAll:async()=>{data=undefined},setAlarm:async()=>{}}};rooms.set(id,new PairingRoom(state))}return rooms.get(id)}}};
const token='a'.repeat(64),url='https://relay.example',call=(path,method='GET',body,from=origin)=>worker.fetch(new Request(url+path,{method,headers:{origin:from,...(body?{'content-type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})}),env);
for(const local of ['http://localhost:8000','http://127.0.0.1:8000']){
 const preflight=await call('/session/'+token,'OPTIONS',null,local);
 assert.equal(preflight.status,204);
 assert.equal(preflight.headers.get('access-control-allow-origin'),local);
}
for(const rejected of ['http://localhost:8001','http://localhost.example.com:8000','null']){
 assert.equal((await call('/session/'+token,'OPTIONS',null,rejected)).status,403);
}
assert.equal((await call('/session/'+token,'POST',{},'http://localhost:8000')).status,200);
assert.equal((await call('/session/'+token,'GET',null,'https://evil.example')).status,403);
assert.equal((await call('/session/'+token)).status,200);
assert.equal((await call('/scan/'+token,'POST',{faces:{}})).status,400);
const faces=Object.fromEntries(['U','R','F','D','L','B'].map(f=>[f,Array(9).fill(f)]));
assert.equal((await call('/scan/'+token,'POST',{faces})).status,200);
assert.equal((await call('/scan/'+token,'POST',{faces})).status,409);
assert.deepEqual((await (await call('/session/'+token)).json()).result,faces);
const session='/session/'+token,phone='/scan/'+token;
const first=await (await call(session)).json();
assert.equal((await call(phone+'?op=join','POST')).status,200);
assert.equal((await (await call(session)).json()).paired,true);
assert.equal((await call(session+'?op=ack&id='+first.id,'POST')).status,200);
assert.equal((await (await call(session)).json()).result,null);
assert.equal((await (await call(phone+'?op=status','POST')).json()).requested,false);
await call(session+'?op=request','POST');
assert.equal((await (await call(phone+'?op=status','POST')).json()).requested,true);
assert.equal((await call(phone,'POST',{faces})).status,200);
assert.equal((await call(session+'?op=ack&id='+first.id,'POST')).status,409);
assert.deepEqual((await (await call(session)).json()).result,faces);
const now=Date.now;
try{
 const expires=(await (await call(session)).json()).expires;
 Date.now=()=>expires-1;
 assert.equal((await (await call(phone+'?op=status','POST')).json()).expires,expires);
 Date.now=()=>expires+1;
 assert.equal((await call(session+'?op=request','POST')).status,404);
 assert.equal((await call(phone+'?op=join','POST')).status,404);
}finally{Date.now=now}
assert.equal((await call('/session/'+token,'DELETE')).status,200);
assert.equal((await call(phone+'?op=status','POST')).status,404);
assert.equal((await call('/session/'+token)).status,404);
console.log('Relay pairing, origin restriction, submission and deletion passed.');
