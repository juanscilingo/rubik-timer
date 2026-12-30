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

// Try each side as the front without changing the white cross or asking
// the user to rotate the cube. The solver tackles pairs in a fixed order.
function rotateView(faces){
 const rename={F:'L',L:'B',B:'R',R:'F',U:'U',D:'D'};
 const rotated={};
 for(const [face,tiles] of Object.entries(faces)){
  const order=face==='U'?[6,3,0,7,4,1,8,5,2]:face==='D'?[2,5,8,1,4,7,0,3,6]:null;
  rotated[rename[face]]=tiles.map((_,i)=>rename[tiles[order?order[i]:i]]);
 }
 return rotated;
}

function undoView(phase){
 const back={F:'R',R:'B',B:'L',L:'F',M:'S',S:'M'};
 return phase.replace(/([FRBLMS])(w?)(2|')?/g,(_,face,wide,amount='')=>{
  // S turns like F, which becomes R, opposite the direction of M.
  if(face==='S' && amount!=='2')amount=amount?'':"'";
  return back[face]+wide+amount;
 });
}

export function cfopCandidates(faces){
 const candidates=[solveCFOP(faces)];
 for(let turns=1;turns<4;turns++){
  faces=rotateView(faces);
  let phases=solveCFOP(faces);
  for(let i=0;i<turns;i++)phases=phases.map(undoView);
  candidates.push(phases);
 }
 return candidates;
}
