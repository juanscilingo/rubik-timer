import { puzzles } from 'cubing/puzzles';
import { deepStrictEqual } from 'node:assert/strict';
import { patternFromFacelets, faceletsFromPattern, setupFromFacelets, solvedFacelets } from '../src/cube-state.js';
const kpuzzle=await puzzles['3x3x3'].kpuzzle();
for(const moves of ['', "R U R' U'", "F2 R U2 B' L D2 R2 F"]){const expected=kpuzzle.defaultPattern().applyAlg(moves);const painted=await faceletsFromPattern(expected);const actual=await patternFromFacelets(painted);if(!actual.isIdentical(expected))throw Error('Roundtrip failed '+moves);const setup=await setupFromFacelets(painted);if(!kpuzzle.defaultPattern().applyAlg(setup).isIdentical(expected))throw Error('Setup failed '+moves);console.log('Verified:',moves||'solved');}
const bad=solvedFacelets(); [bad.U[0],bad.F[0]]=[bad.F[0],bad.U[0]];try{await patternFromFacelets(bad);throw Error('Invalid state accepted')}catch(e){if(e.message==='Invalid state accepted')throw e;console.log('Rejected invalid state:',e.message)}


// A physical R turn places green on the right of U and yellow on the right of F.
const rightTurn = await faceletsFromPattern(kpuzzle.defaultPattern().applyAlg('R'));
deepStrictEqual(rightTurn.U, ['U','U','F','U','U','F','U','U','F']);
deepStrictEqual(rightTurn.F, ['F','F','D','F','F','D','F','F','D']);
deepStrictEqual(rightTurn.B, ['U','B','B','U','B','B','U','B','B']);
console.log('Verified R-turn face orientation');
