import { Alg } from 'cubing/alg';
import { puzzles } from 'cubing/puzzles';
import { experimentalSolve3x3x3IgnoringCenters } from 'cubing/search';
import { faceletsFromPattern, FACES } from './cube-state.js';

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
 worker.onmessage=event=>event.data.error?finish(new Error(event.data.error)):finish(null,event.data.candidates);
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
 const target=targets[stage];
 if(!target)throw Error('Unknown solve stage.');
 if(target.done(currentFaces))return {setup,alg:'',label:target.label};
 const candidates=await cfopWorker(currentFaces,signal);
 const alg=await selectCFOPMoves(pattern,candidates,stage,quick);
 return {setup,alg,label:target.label};
}

const targets={
 cross:{label:'White cross',done:isCross,count:1},
 first:{label:'White layer',done:isFirstLayer,count:2},
 f2l:{label:'First two layers',done:isF2L,count:2},
 oll:{label:'Last-layer orientation',done:f=>isF2L(f)&&isOLL(f),count:3},
 all:{label:'CFOP solve',done:isSolved,count:4}
};

async function prefixToGoal(pattern,moves,done){
 const used=[];
 if(done(await faceletsFromPattern(pattern)))return used;
 for(const move of moves){
  used.push(move);
  pattern=pattern.applyMove(move);
  if(done(await faceletsFromPattern(pattern)))return used;
 }
 return null;
}

export async function selectCFOPMoves(pattern,candidates,stage,quick){
 const {done,count}=targets[stage];
 let best=null;
 for(const phases of candidates){
  // Stop before simplifying so we don't cancel across the requested endpoint.
  const moves=phases.slice(0,count).join(' ').split(/\s+/).filter(Boolean);
  const prefix=await prefixToGoal(pattern,moves,done);
  if(!prefix)continue;
  const simplified=await new Alg(prefix.join(' ')).experimentalSimplify({
   cancel:true,puzzleLoader:puzzles['3x3x3']
  });
  const turns=Array.from(simplified.childAlgNodes());
  if(!best || turns.length<best.length)best=turns;
 }
 // Use the already computed setup solution for short finishes only.
 const finish=Array.from(quick.childAlgNodes());
 if(finish.length<=6){
  const shortcut=await prefixToGoal(pattern,finish,done);
  if(shortcut && (!best || shortcut.length<best.length))best=shortcut;
 }
 if(!best)throw Error('The CFOP solution could not be verified. Try the quick solver.');
 const alg=best.join(' ');
 if(!done(await faceletsFromPattern(pattern.applyAlg(alg))))throw Error('The shortened solution could not be verified.');
 return alg;
}
