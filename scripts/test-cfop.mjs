import { strict as assert } from 'node:assert';
import {puzzles} from 'cubing/puzzles';
import {Alg} from 'cubing/alg';
import {experimentalSolve3x3x3IgnoringCenters as quickSolve} from 'cubing/search';
import {selectCFOPMoves} from '../src/cube-solver.js';
import {faceletsFromPattern} from '../src/cube-state.js';
import {cfopCandidates,normalizeSolverMoves} from '../src/cfop-solver.js';
assert.equal(normalizeSolverMoves('MPRIME2 dprime l2'),"M2 Dw' Lw2");
const kp=await puzzles['3x3x3'].kpuzzle(),sides=['F','R','B','L'];let seed=17421;
function random(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
const solved=kp.defaultPattern();
for(const scramble of ['U',"R U","R U R' U'","U2 R' F D R"]){
 const pattern=solved.applyAlg(scramble);
 const alg=await selectCFOPMoves(pattern,cfopCandidates(await faceletsFromPattern(pattern)),'all',await quickSolve(pattern));
 assert(alg.split(' ').length<=scramble.split(' ').length,alg);
 assert.deepEqual(await faceletsFromPattern(pattern.applyAlg(alg)),await faceletsFromPattern(solved));
}
const example=new Alg("L F U2 F U2 U' F' U R' L D L' D' L D L' D' L D L' D L' D2 L D' B D B' D2 R D' R' D R D R' D2 F D2 F' D' F D F' L' F' L R' D' R D L' F L L2 D L D L' D' L' D' L' D L' D2");
const shortened=await selectCFOPMoves(solved.applyAlg(example.invert()),[example.toString().split(/ (?=U' F' U R'|L2 D L D)/)],'all',example);
assert(!shortened.includes("U2 U'")&&!shortened.includes('L L2'));
console.log('Example moves:',example.toString().split(' ').length,'to',shortened.split(' ').length);
const replay=solved.applyAlg(example.invert());
const optimized=await selectCFOPMoves(replay,cfopCandidates(await faceletsFromPattern(replay)),'all',await quickSolve(replay));
assert(optimized.split(' ').length<=shortened.split(' ').length);
console.log('Example with all four starting sides:',optimized.split(' ').length);
let before=0,after=0;
for(let n=0;n<100;n++){
 const scramble=Array.from({length:20},()=>['U','D','L','R','F','B'][random()%6]+['',"'",'2'][random()%3]).join(' ');let pattern=kp.defaultPattern().applyAlg(scramble),faces=await faceletsFromPattern(pattern);const phases=cfopCandidates(faces);
 for(const candidate of phases){
  let step=pattern;
  for(const [index,moves] of candidate.entries()){
   step=step.applyAlg(moves);
   const tiles=await faceletsFromPattern(step);
   assert.deepEqual(step.patternData.CENTERS.pieces,solved.patternData.CENTERS.pieces);
   assert([1,3,5,7].every(j=>tiles.U[j]==='U')&&sides.every(f=>tiles[f][1]===f));
   if(index>=1)assert(tiles.U.every(v=>v==='U')&&sides.every(f=>tiles[f].slice(0,6).every(v=>v===f)));
   if(index>=2)assert(tiles.D.every(v=>v==='D'));
   if(index===3)assert.deepEqual(tiles,await faceletsFromPattern(solved));
  }
 }
 const quick=await quickSolve(pattern);
 for(const stage of ['cross','first','f2l','oll','all']){
  const alg=await selectCFOPMoves(pattern,phases,stage,quick);
  faces=await faceletsFromPattern(pattern.applyAlg(alg));
  assert([1,3,5,7].every(j=>faces.U[j]==='U')&&sides.every(f=>faces[f][1]===f));
  if(stage==='cross')continue;
  assert(faces.U.every(v=>v==='U')&&sides.every(f=>faces[f].slice(0,stage==='first'?3:6).every(v=>v===f)));
  if(stage==='oll'||stage==='all')assert(faces.D.every(v=>v==='D'));
  if(stage==='all'){
   assert(Object.entries(faces).every(([f,tiles])=>tiles.every(v=>v===f)));
   const raw=phases[0].join(' ').split(/\s+/).filter(Boolean).length;
   const count=alg.split(' ').length;
   assert(count<=raw);
   before+=raw;after+=count;
  }
 }
}
console.log('Full solve moves:',before,'to',after);
console.log('Validated CFOP stages for 100 scrambled cubes.');
