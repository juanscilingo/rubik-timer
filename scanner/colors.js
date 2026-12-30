import { paleGreen } from './live.js';
// Compare center-calibrated colors while reducing sensitivity to brightness.
function lab(rgb){let [r,g,b]=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});let x=(.4124564*r+.3575761*g+.1804375*b)/.95047,y=(.2126729*r+.7151522*g+.072175*b),z=(.0193339*r+.119192*g+.9503041*b)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);return [116*y-16,500*(x-y),200*(y-z)]}
function hue(rgb){const [r,g,b]=rgb,max=Math.max(...rgb),min=Math.min(...rgb),d=max-min;if(!max||d/max<.3)return null;let h=max===r?60*((g-b)/d%6):max===g?60*((b-r)/d+2):60*((r-g)/d+4);return (h+360)%360}
const hueDistance=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
export function classifyShots(shots){
 const reference=Object.fromEntries(shots.map(s=>[s.face,{lab:lab(s.samples[4]),hue:hue(s.samples[4])}]));const faces={},uncertain={},warmCandidates=[],greenCandidates=[];
 for(const shot of shots){uncertain[shot.face]=[];faces[shot.face]=shot.samples.map((rgb,i)=>{
  const v=lab(rgb),h=hue(rgb);let ranking=Object.keys(reference).map(f=>({f,d:Math.sqrt(v.reduce((sum,n,j)=>sum+((n-reference[f].lab[j])*(j===0?.35:1))**2,0))})).sort((a,b)=>a.d-b.d);
  // Hue is more stable than brightness for red/orange under changing exposure.
  if(h!==null&&['R','L'].includes(ranking[0].f)&&reference.R?.hue!==null&&reference.L?.hue!==null&&reference.R&&reference.L&&hueDistance(reference.R.hue,reference.L.hue)>=8){
   ranking=ranking.map(item=>['R','L'].includes(item.f)?{...item,d:item.d*.5+hueDistance(h,reference[item.f].hue)}:item).sort((a,b)=>a.d-b.d);
  }
  uncertain[shot.face][i]=i!==4&&(ranking[1].d-ranking[0].d<8||ranking[0].d>28);
  if(i!==4&&ranking[0].f==='U'&&paleGreen(rgb)){
   greenCandidates.push({face:shot.face,index:i,margin:ranking.find(x=>x.f==='F').d-ranking[0].d});
  }
  if(i!==4&&['R','L'].includes(ranking[0].f))warmCandidates.push({face:shot.face,index:i,red:ranking.find(x=>x.f==='R').d,orange:ranking.find(x=>x.f==='L').d});
  return ranking[0].f;
 });faces[shot.face][4]=shot.face}
 // Only use the known counts when all other colors already add up. Keep forced
 // assignments marked for review: counts alone cannot identify a sticker's true color.
 const counts=Object.fromEntries(Object.keys(reference).map(f=>[f,Object.values(faces).flat().filter(c=>c===f).length]));
 // Only recover washed-out greens when the missing greens match the excess whites.
 if(counts.U>9&&counts.U+counts.F===18){
  greenCandidates.sort((a,b)=>a.margin-b.margin);
  for(const {face,index} of greenCandidates.slice(0,counts.U-9)){
   faces[face][index]='F';uncertain[face][index]=true;
   counts.U--;counts.F++;
  }
 }
 let balanced=false;
 if(reference.R&&reference.L&&warmCandidates.length===16&&['U','F','D','B'].every(f=>counts[f]===9)&&(counts.R!==9||counts.L!==9)){
  warmCandidates.sort((a,b)=>(a.red-a.orange)-(b.red-b.orange));
  warmCandidates.forEach((entry,i)=>{const color=i<8?'R':'L';if(faces[entry.face][entry.index]!==color){faces[entry.face][entry.index]=color;uncertain[entry.face][entry.index]=true;balanced=true}});
 }
 return {faces,uncertain,balanced};
}
