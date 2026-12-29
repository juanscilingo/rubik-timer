import { experimentalSolve3x3x3IgnoringCenters } from 'cubing/search';
import { faceletsFromPattern, FACES } from './cube-state';

const sides=['F','R','B','L'];
const isCross=f=>[1,3,5,7].every(i=>f.U[i]==='U')&&sides.every(side=>f[side][1]===side);
const isFirstLayer=f=>f.U.every(c=>c==='U')&&sides.every(side=>f[side].slice(0,3).every(c=>c===side));
const isF2L=f=>f.U.every(c=>c==='U')&&sides.every(side=>f[side].slice(0,6).every(c=>c===side));
const isOLL=f=>f.D.every(c=>c==='D');
const isSolved=f=>FACES.every(face=>f[face].every(c=>c===face));
function cfopWorker(faces,signal){return new Promise((resolve,reject)=>{
 const worker=new Worker(new URL('./cfop.worker.js',import.meta.url),{type:'module'});let done=false;
 const timer=setTimeout(()=>finish(new Error('The CFOP solver took too long. Try the quick solver.')),15000);
 function finish(error,value){if(done)return;done=true;clearTimeout(timer);signal?.removeEventListener('abort',cancel);worker.terminate();error?reject(error):resolve(value)}
 function cancel(){finish(new DOMException('Solve cancelled','AbortError'))}
 if(signal?.aborted)return cancel();signal?.addEventListener('abort',cancel,{once:true});
 worker.onmessage=event=>event.data.error?finish(new Error(event.data.error)):finish(null,event.data.phases);
 worker.onerror=()=>finish(new Error('Could not start the CFOP solver.'));worker.postMessage(faces);
})}
export async function planSolution(pattern,{method='cfop',stage='all',signal}={}){
 const currentFaces=await faceletsFromPattern(pattern);if(signal?.aborted)throw new DOMException('Solve cancelled','AbortError');
 let quick;try{quick=await experimentalSolve3x3x3IgnoringCenters(pattern)}catch(error){if(error.message?.includes('non-oriented'))throw Error('Finish the current slice or wide turn before solving, or reset the cube.');throw error}if(signal?.aborted)throw new DOMException('Solve cancelled','AbortError');
 const setup=quick.invert().toString();
 if(method==='quick'){
  const end=pattern.applyAlg(quick);if(!isSolved(await faceletsFromPattern(end)))throw Error('The quick solution could not be verified.');
  return {setup,alg:quick.toString(),label:'Quick solve'};
 }
 const phases=await cfopWorker(currentFaces,signal),tests=[isCross,isF2L,isOLL,isSolved];let result=pattern;
 for(let i=0;i<phases.length;i++){if(phases[i])result=result.applyAlg(phases[i]);const f=await faceletsFromPattern(result);if(!tests.slice(0,i+1).every(test=>test(f)))throw Error('The CFOP solution could not be verified. Try the quick solver.');}
 if(stage==='first'){
  const tokens=phases.slice(0,2).join(' ').split(/\s+/).filter(Boolean);let part=pattern,used=[];
  if(!isFirstLayer(await faceletsFromPattern(part)))for(const move of tokens){used.push(move);part=part.applyAlg(move);if(isFirstLayer(await faceletsFromPattern(part)))break}
  if(!isFirstLayer(await faceletsFromPattern(part)))throw Error('The first layer solution could not be verified.');
  return {setup,alg:used.join(' '),label:'White layer'};
 }
 const ends={cross:1,f2l:2,oll:3,all:4};if(!(stage in ends))throw Error('Unknown solve stage.');
 return {setup,alg:phases.slice(0,ends[stage]).filter(Boolean).join(' '),label:{cross:'White cross',f2l:'First two layers',oll:'Last-layer orientation',all:'CFOP solve'}[stage]};
}
