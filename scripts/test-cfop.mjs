import { strict as assert } from 'node:assert';
import {puzzles} from 'cubing/puzzles';
import {faceletsFromPattern} from '../src/cube-state.js';
import {solveCFOP,normalizeSolverMoves} from '../src/cfop-solver.js';
assert.equal(normalizeSolverMoves('MPRIME2 dprime l2'),"M2 Dw' Lw2");
const kp=await puzzles['3x3x3'].kpuzzle(),sides=['F','R','B','L'];let seed=17421;
function random(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
for(let n=0;n<100;n++){
 const scramble=Array.from({length:20},()=>['U','D','L','R','F','B'][random()%6]+['',"'",'2'][random()%3]).join(' ');let pattern=kp.defaultPattern().applyAlg(scramble),faces=await faceletsFromPattern(pattern);const phases=solveCFOP(faces);
 for(let i=0;i<4;i++){pattern=pattern.applyAlg(phases[i]);faces=await faceletsFromPattern(pattern);const cross=[1,3,5,7].every(j=>faces.U[j]==='U')&&sides.every(f=>faces[f][1]===f),first=faces.U.every(v=>v==='U')&&sides.every(f=>faces[f].slice(0,6).every(v=>v===f));assert(cross);if(i>=1)assert(first);if(i>=2)assert(faces.D.every(v=>v==='D'));if(i===3)assert(Object.entries(faces).every(([f,tiles])=>tiles.every(v=>v===f)))}
}
console.log('Validated CFOP stages for 100 scrambled cubes.');
