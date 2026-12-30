import { paleGreen } from './live.js';
import { findOrientations } from './orientation.js';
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
  return {lab:lab(corrected),hue:hue(corrected),rgb};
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
  const choices=alternatives(rgb,ranking,centers,white);
  const confident=choices.length===1&&best&&best.d<20&&(!next||next.d-best.d>=8);
  return {ranking,choices,match:confident?best.f:null};
 };
}

// Fit a sticker to its center under reflected light or shade. Project onto
// the line segment instead of generating a table of discrete shades.
function shade(rgb,center,target){
 const v=target.map((n,i)=>n-center[i]);
 const t=Math.max(0,Math.min(.94,v.reduce((sum,n,i)=>sum+n*(rgb[i]-center[i]),0)/(v.reduce((sum,n)=>sum+n*n,0)||1)));
 const residual=Math.hypot(...center.map((n,i)=>rgb[i]-n-t*v[i]));
 return {t,cost:residual*.6+12*t};
}
function alternatives(rgb,ranking,centers,white){
 const best=ranking[0];
 if(!best)return [];
 const choices=[{...best,cost:0}];
 const spread=Math.max(...rgb)-Math.min(...rgb);
 const cast=white?Math.hypot(...rgb.map((v,i)=>v-white[i]*Math.max(...rgb)/Math.max(1,...white))):Infinity;
 for(const {f,d} of ranking.slice(1)){
  let cost=d<=38&&d-best.d<=14?d-best.d:Infinity;
  if(f!=='U'&&spread>=16&&cast>=14){
   const center=centers[f].rgb;
   const targets=[[255,255,255],[0,0,0]];
   if(white)targets.push(white);
   for(const target of targets){
    const fit=shade(rgb,center,target);
    if(fit.t>.12&&fit.cost<25)cost=Math.min(cost,fit.cost);
   }
  }
  if(best.f==='U'&&(spread<16||cast<14||spread<24&&best.d<15))continue;
  if(Number.isFinite(cost))choices.push({f,cost});
 }
 return choices.sort((a,b)=>a.cost-b.cost);
}

// Four corners and four edges of each color must be present. Only try
// optically plausible alternatives, and bound the work on poor scans.
function reconcile(faces,uncertain,tiles){
 const slots=Object.fromEntries(Object.keys(faces).flatMap(f=>[[f+0,4],[f+1,4]]));
 const flexible=[];
 for(const tile of tiles){
  if(tile.choices.length>1)flexible.push(tile);
  else if(--slots[tile.choices[0].f+(tile.i%2)]<0)return false;
 }
 if(!flexible.length)return false;
 flexible.sort((a,b)=>b.choices[1].cost-a.choices[1].cost);
 let nodes=0,checks=0,score=Infinity,solution;
 function visit(k,total){
  if(total>=score||++nodes>5000||checks>=12)return;
  if(k===flexible.length){
   checks++;
   if(!findOrientations(faces,1).length)return;
   score=total;solution=flexible.map(({face,i})=>faces[face][i]);return;
  }
  const {face,i,choices}=flexible[k],original=faces[face][i];
  for(const {f,cost} of choices){
   const key=f+(i%2);
   if(!slots[key])continue;
   slots[key]--;faces[face][i]=f;
   visit(k+1,total+cost);
   slots[key]++;
  }
  faces[face][i]=original;
 }
 visit(0,0);
 if(!solution||score===0)return false;
 flexible.forEach(({face,i},k)=>{
  if(faces[face][i]!==solution[k]){faces[face][i]=solution[k];uncertain[face][i]=true}
 });
 return true;
}

export function classifyShots(shots){
 const recognize=calibrate(shots),faces={},uncertain={},tiles=[];
 for(const {face,samples} of shots){
  uncertain[face]=Array(9).fill(false);
  faces[face]=samples.map((rgb,i)=>{
   if(i===4)return face;
   const {ranking,choices}=recognize(rgb);
   const [best,next]=ranking;
   // Without a physically valid solution, retain only the original close
   // color matches and the narrow green-tint correction for manual review.
   const fallback=best.f==='U'&&paleGreen(rgb)?ranking.find(r=>r.f==='F')
    :next&&next.d-best.d<=14&&next.d<=38&&!(best.f==='U'&&next.f==='F')?next:null;
   tiles.push({face,i,choices,fallback});
   uncertain[face][i]=!next||next.d-best.d<8||best.d>28||choices.length>1;
   return best.f;
  });
 }
 let balanced=shots.length===6&&reconcile(faces,uncertain,tiles);
 // If a different sticker is unreadable, still suggest clear single-color
 // corrections. The review screen blocks sending an impossible arrangement.
 if(shots.length===6&&!balanced){
  const counts=Object.fromEntries(shots.map(({face})=>[face,0]));
  for(const row of Object.values(faces))for(const f of row)counts[f]++;
  const suggestions=tiles.filter(t=>t.fallback);
  const margin=t=>t.fallback.d-t.choices[0].d;
  suggestions.sort((a,b)=>margin(a)-margin(b));
  for(const {face,i,fallback} of suggestions){
   const from=faces[face][i],to=fallback.f;
   if(counts[from]<=9||counts[to]>=9)continue;
   counts[from]--;counts[to]++;
   faces[face][i]=to;uncertain[face][i]=true;balanced=true;
  }
 }
 return {faces,uncertain,balanced};
}
