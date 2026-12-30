import { paleGreen } from './live.js';
// Compare center-calibrated colors while reducing sensitivity to brightness.
function lab(rgb){let [r,g,b]=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});let x=(.4124564*r+.3575761*g+.1804375*b)/.95047,y=(.2126729*r+.7151522*g+.072175*b),z=(.0193339*r+.119192*g+.9503041*b)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);return [116*y-16,500*(x-y),200*(y-z)]}
function hue(rgb){const [r,g,b]=rgb,max=Math.max(...rgb),min=Math.min(...rgb),d=max-min;if(!max||d/max<.3)return null;let h=max===r?60*((g-b)/d%6):max===g?60*((b-r)/d+2):60*((r-g)/d+4);return (h+360)%360}
const hueDistance=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));

// Rebuild from raw readings after each capture. A rescan replaces its old
// reference, and adding white recalibrates even the faces captured before it.
export function calibrate(shots){
 const white=shots.find(s=>s.face==='U')?.samples[4];
 const mean=white&&white.reduce((a,b)=>a+b,0)/3;
 const gains=white?white.map(v=>Math.max(.82,Math.min(1.2,mean/Math.max(1,v)))):[1,1,1];
 const measure=rgb=>{
  const corrected=rgb.map((v,j)=>Math.min(255,v*gains[j]));
  return {lab:lab(corrected),hue:hue(corrected),green:paleGreen(corrected)};
 };
 const centers=Object.fromEntries(shots.map(s=>[s.face,measure(s.samples[4])]));
 function rank(sample,refs){
  const {lab:v,hue:h}=sample;
  const ranked=Object.entries(refs).map(([f,ref])=>{
   let d=Math.hypot((v[0]-ref.lab[0])*.35,v[1]-ref.lab[1],v[2]-ref.lab[2]);
   if((f==='R'||f==='L')&&h!==null&&refs.R?.hue!=null&&refs.L?.hue!=null&&hueDistance(refs.R.hue,refs.L.hue)>=8){
    d=d*.5+hueDistance(h,ref.hue);
   }
   return {f,d};
  });
  return ranked.sort((a,b)=>a.d-b.d);
 }
 // Only close, unambiguous matches may adjust a center. Keep most of the
 // weight on the known center so repeated stickers cannot take over.
 const matches=Object.fromEntries(Object.keys(centers).map(f=>[f,[]]));
 for(const shot of shots)shot.samples.forEach((rgb,i)=>{
  if(i===4)return;
  const sample=measure(rgb),[best,next]=rank(sample,centers);
  if(best.d<16&&(!next||next.d-best.d>10))matches[best.f].push(sample.lab);
 });
 const refs={};
 for(const [f,center] of Object.entries(centers)){
  const group=matches[f];
  refs[f]={...center,lab:center.lab.map((v,j)=>{
   if(!group.length)return v;
   const values=group.map(x=>x[j]).sort((a,b)=>a-b);
   return .7*v+.3*values[Math.floor(values.length/2)];
  })};
 }
 return rgb=>{
  const sample=measure(rgb),ranking=rank(sample,refs);
  const [best,next]=ranking;
  const confident=best&&best.d<20&&(!next||next.d-best.d>=8)&&!(best.f==='U'&&sample.green);
  return {ranking,green:sample.green,match:confident?best.f:null};
 };
}

export function classifyShots(shots){
 const recognize=calibrate(shots),faces={},uncertain={},candidates=[];
 const counts=Object.fromEntries(shots.map(s=>[s.face,1]));
 for(const {face,samples} of shots){
  uncertain[face]=Array(9).fill(false);
  faces[face]=samples.map((rgb,i)=>{
   if(i===4)return face;
   const {ranking,green}=recognize(rgb);
   const [best,next]=ranking;
   counts[best.f]++;
   uncertain[face][i]=!next||next.d-best.d<8||best.d>28;
   if(best.f==='U'&&green&&counts.F!==undefined){
    candidates.push({face,i,from:'U',to:'F',cost:ranking.find(r=>r.f==='F').d-best.d});
   }else if(next&&next.d-best.d<=14&&next.d<=38&&!(best.f==='U'&&next.f==='F')){
    candidates.push({face,i,from:best.f,to:next.f,cost:next.d-best.d});
   }
   return best.f;
  });
 }
 // Only change plausible readings from a surplus to a deficit. Leave
 // missing or contradictory evidence for review instead of forcing 9 each.
 let balanced=false;
 if(shots.length===6)for(const {face,i,from,to} of candidates.sort((a,b)=>a.cost-b.cost)){
  if(counts[from]<=9||counts[to]>=9)continue;
  faces[face][i]=to;
  counts[from]--;counts[to]++;
  uncertain[face][i]=true;
  balanced=true;
 }
 return {faces,uncertain,balanced};
}
