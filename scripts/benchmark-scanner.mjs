// Run with node scripts/benchmark-scanner.mjs. Keep the seed and draw order
// fixed to compare scanner revisions. These simulate RGB samples, not optics.
import {classifyShots,calibrate} from '../scanner/colors.js';
import {centerColor,StableFace} from '../scanner/live.js';
import {puzzles} from 'cubing/puzzles';
import {faceletsFromPattern} from '../src/cube-state.js';
let seed=27471;
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const pick=a=>a[Math.floor(rnd()*a.length)],u=(a,b)=>a+(b-a)*rnd(),clip=n=>Math.max(0,Math.min(255,Math.round(n)));
const keys=[...'FRBLUD'],palettes=[
[[20,190,55],[230,20,40],[30,80,225],[235,120,25],[245,245,245],[235,225,25]],
[[85,228,65],[210,37,42],[32,108,226],[250,112,22],[228,230,225],[251,237,57]],
[[18,165,85],[189,24,45],[31,73,175],[233,101,20],[220,222,223],[224,207,38]],
[[32,214,91],[248,47,64],[53,120,244],[254,142,39],[250,249,242],[249,240,26]],
[[73,208,42],[215,50,23],[29,99,212],[245,126,13],[237,235,222],[243,224,53]]];
const palette=i=>Object.fromEntries(keys.map((f,j)=>[f,palettes[i%5][j].map(v=>clip(v+u(-5,5)))]));
const kp=await puzzles['3x3x3'].kpuzzle(),cubes=[];
for(let i=0;i<60;i++)cubes.push(await faceletsFromPattern(kp.defaultPattern().applyAlg(Array.from({length:22},()=>pick(keys)+pick(["","'","2"])).join(" "))));
const pct=(a,b)=>+(100*a/b).toFixed(2);
function mix(c,target,t){return c.map((v,i)=>clip(v*(1-t)+target[i]*t))}
const white=[255,255,255],transform=(c,gain,light,noise)=>c.map((v,j)=>clip(v*gain*light[j]+u(-noise,noise)));
const neutral=[1,1,1],warm=[1.1,.92,.72],cool=[.76,.94,1.12];

const resetSeed=seed;
// Score all non-centers, and report center acceptance separately.
const modes=['even','warm','cool','shadow','exposure','light shift','noise','edge bleed','glare','combined'];
for(const mode of modes){
 let n=0,wrong=0,unflag=0,allgood=0,badCenter=0,pass=0,passGood=0,fixed=0,harm=0,countOKwrong=0;
 const confusion={},errors=Object.fromEntries(keys.map(k=>[k,0]));
 for(let i=0;i<600;i++){
 const cube=cubes[i%60],p=palette(i),light=mode==='warm'?warm:mode==='cool'?cool:neutral;
 let centerOK=true;
 const shots=keys.map(face=>{
 const shift=mode==='light shift'?pick([warm,cool,neutral]):mode==='combined'?[u(.88,1.1),1,u(.88,1.1)]:light;
 const exp=mode==='exposure'?u(.6,1.42):mode==='combined'?u(.78,1.2):1;
 const samples=cube[face].map((f,j)=>{
 let c=transform(p[f],exp*u(.93,1.07),shift,mode==='noise'?22:4);
 if(j!==4){
 if(mode==='shadow'&&rnd()<.25)c=transform(c,u(.3,.7),neutral,0);
 if(mode==='edge bleed'&&rnd()<.2)c=mix(c,p[pick(keys.filter(k=>k!==f))],u(.12,.4));
 if(mode==='glare'&&rnd()<.2)c=mix(c,white,u(.2,.85));
 if(mode==='combined'){if(rnd()<.1)c=transform(c,u(.5,.8),neutral,0);if(rnd()<.1)c=mix(c,white,u(.2,.75))}
 }
 return c;
 });
 if(centerColor(samples[4])!==face){badCenter++;centerOK=false}
 return {face,samples};
 });
 const result=classifyShots(shots),rec=calibrate(shots);
 let good=true;
 for(const {face,samples} of shots)for(let j=0;j<9;j++)if(j!==4){
 n++;const f=cube[face][j],v=result.faces[face][j],raw=rec(samples[j]).ranking[0].f;
 if(raw!==f&&v===f)fixed++;if(raw===f&&v!==f)harm++;
 if(f!==v){good=false;wrong++;errors[f]++;if(!result.uncertain[face][j])unflag++;confusion[f+v]=(confusion[f+v]||0)+1}
 }
 if(good)allgood++;else if(keys.every(f=>Object.values(result.faces).flat().filter(x=>x===f).length===9))countOKwrong++;
 if(centerOK){pass++;if(good)passGood++}
 }
 console.log(mode,JSON.stringify({n,wrong,unflag,acc:pct(n-wrong,n),allgood,badCenter,pass,passGood,fixed,harm,countOKwrong,errors,confusion}))
}
seed=resetSeed;
// One affected sticker per cube, with 200 trials per color and intensity.
console.log('Glare level, errors by color (green, red, blue, orange, white, yellow)');
for(const level of [0,.1,.2,.3,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95]){
const stats=[];
for(const f of keys){
let wrong=0;
for(let i=0;i<200;i++){
 const p=palette(i),cube=cubes[i%60],light=pick([neutral,[1,.95,.9],[.9,.95,1]]),shots=keys.map(face=>({face,samples:cube[face].map(c=>transform(p[c],u(.94,1.06),light,3))}));
 const [face,j]=pick(keys.flatMap(face=>cube[face].flatMap((c,j)=>c===f&&j!==4?[[face,j]]:[])));
 const row=shots.find(s=>s.face===face),c=row.samples[j]=mix(row.samples[j],white,level);

 const res=classifyShots(shots),v=res.faces[face][j];
 if(v!==f)wrong++;
}
stats.push(wrong);
}
console.log(level,JSON.stringify(stats))
}
seed=resetSeed;
// A moving or fixed highlight on one red sticker during a 3-second capture.
for(const name of ['steady','flash','pulse','persistent','jitter','warm','cool']){
 const failed={},wrong={},unmarked={};let captured=0,full=0,correct=0;
 for(let i=0;i<200;i++){
  const p=palette(i),cube=cubes[i%60],shots=[];
  const affected=pick(keys.flatMap(face=>cube[face].flatMap((c,j)=>c==='R'&&j!==4?[[face,j]]:[])));
  for(const f of keys){
   const stable=new StableFace();let frame;
   for(let t=0;t<24;t++){
    const samples=cube[f].map((c,j)=>{
     const rgb=transform(p[c],1,name==='warm'?warm:name==='cool'?cool:neutral,name==='jitter'?9:3);
     const glare=(name==='flash'&&[5,6].includes(t))||(name==='pulse'&&t%5<3)||name==='persistent';
     return f===affected[0]&&j===affected[1]&&glare?mix(rgb,white,.7):rgb;
    });
    frame=stable.push(samples,f,t*125);if(frame.samples)break;
   }
   if(frame.samples){shots.push({face:f,samples:frame.samples});captured++}else failed[f]=(failed[f]||0)+1;
  }
  if(shots.length===6){
   full++;const scan=classifyShots(shots);const [f,j]=affected;
   const v=scan.faces[f][j];if(v!=='R'){wrong[v]=(wrong[v]||0)+1;if(!scan.uncertain[f][j])unmarked[v]=(unmarked[v]||0)+1}
   if(keys.every(f=>cube[f].every((v,j)=>scan.faces[f][j]===v)))correct++;
  }
 }
 console.log(name,JSON.stringify({captured,failed,full,correct,wrong,unmarked}))
}
