import { strict as assert } from 'node:assert';
import { puzzles } from 'cubing/puzzles';
import {faceletsFromPattern,patternFromFacelets,solvedFacelets} from '../src/cube-state.js';
import {validCube,rotateFace,findOrientations} from '../scanner/orientation.js';
const puzzle=await puzzles['3x3x3'].kpuzzle();
for(const alg of ['',"R U R' U'", "F2 R U2 B' L D2 R2 F", "R U F L D B R2 U2 F2 D' B2 L2"]){
 const original=await faceletsFromPattern(puzzle.defaultPattern().applyAlg(alg));assert(validCube(original),`valid cube rejected: ${alg}`);
 const rotated=Object.fromEntries(Object.entries(original).map(([face,v],i)=>{for(let n=0;n<i%4;n++)v=rotateFace(v);return [face,v]}));
 const options=findOrientations(rotated);assert(options.some(x=>JSON.stringify(x)===JSON.stringify(original)),`original missing: ${alg}`);
 for(const candidate of options)await patternFromFacelets(candidate);
 console.log(`Checked face rotation: ${alg||'solved'} (${options.length} distinct possibilities)`);
}
let seed=0x12345678;const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};const moves=['U','R','F','D','L','B'];
for(let test=0;test<25;test++){
 const alg=Array.from({length:20},()=>moves[next()%moves.length]+['',"'",'2'][next()%3]).join(' ');
 const original=await faceletsFromPattern(puzzle.defaultPattern().applyAlg(alg));assert(validCube(original));
 const rotated=Object.fromEntries(Object.entries(original).map(([f,v])=>{for(let n=next()%4;n>0;n--)v=rotateFace(v);return [f,v]}));
 const options=findOrientations(rotated);assert(options.some(candidate=>JSON.stringify(candidate)===JSON.stringify(original)));
 for(const candidate of options)await patternFromFacelets(candidate);
}
console.log('Cross-checked 25 scrambled cubes against the cube model');
const ambiguous=await faceletsFromPattern(puzzle.defaultPattern().applyAlg('R2 U2'));const choices=findOrientations(ambiguous);assert(choices.length>1,'ambiguous rotations must not be silently guessed');for(const candidate of choices)await patternFromFacelets(candidate);
const bad=solvedFacelets();[bad.U[0],bad.F[0]]=[bad.F[0],bad.U[0]];assert.equal(validCube(bad),false);console.log('Rejected invalid cube');
