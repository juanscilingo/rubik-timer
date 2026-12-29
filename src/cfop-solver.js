import solver from 'rubiks-cube-solver';
export function normalizeSolverMoves(value){return value.split(/\s+/).filter(Boolean).map(token=>{
 token=token.replace(/prime/gi,"'").replace(/'2$/,'2');
 return /^[urfdlb]/.test(token)?token[0].toUpperCase()+'w'+token.slice(1):token;
}).join(' ')}
export function solveCFOP(faces){
 const state=['F','R','U','D','L','B'].map(face=>faces[face].join('').toLowerCase()).join('');
 const raw=solver(state,{partitioned:true});
 return [normalizeSolverMoves(raw.cross.join(' ')),normalizeSolverMoves(raw.f2l.join(' ')),normalizeSolverMoves(raw.oll),normalizeSolverMoves(raw.pll)];
}
