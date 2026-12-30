// Facelet coordinates use the same U/R/F/D/L/B orientation as the cube editor.
const cornerSlots=[['U8','R0','F2'],['U6','F0','L2'],['U0','L0','B2'],['U2','B0','R2'],['D2','F8','R6'],['D0','L8','F6'],['D6','B8','L6'],['D8','R8','B6']];
const edgeSlots=[['U5','R1'],['U7','F1'],['U3','L1'],['U1','B1'],['D5','R7'],['D1','F7'],['D3','L7'],['D7','B7'],['F5','R3'],['F3','L5'],['B5','L3'],['B3','R5']];
const cornerColors=cornerSlots.map(s=>s.map(v=>v[0])),edgeColors=edgeSlots.map(s=>s.map(v=>v[0]));
const parity=a=>{let p=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])p^=1;return p};
const sticker=(faces,slot)=>faces[slot[0]][Number(slot[1])];
export function validCube(faces){
 if(!['U','R','F','D','L','B'].every(f=>Array.isArray(faces[f])&&faces[f].length===9&&faces[f][4]===f))return false;
 const cp=[],ep=[];let twist=0,flip=0;
 for(const slots of cornerSlots){const c=slots.map(s=>sticker(faces,s)),ori=c.findIndex(v=>v==='U'||v==='D');if(ori<0)return false;const piece=cornerColors.findIndex(x=>x[1]===c[(ori+1)%3]&&x[2]===c[(ori+2)%3]&&x[0]===c[ori]);if(piece<0||cp.includes(piece))return false;cp.push(piece);twist+=ori}
 for(const slots of edgeSlots){const c=slots.map(s=>sticker(faces,s));let piece=edgeColors.findIndex(x=>x[0]===c[0]&&x[1]===c[1]);let o=0;if(piece<0){piece=edgeColors.findIndex(x=>x[0]===c[1]&&x[1]===c[0]);o=1}if(piece<0||ep.includes(piece))return false;ep.push(piece);flip+=o}
 return twist%3===0&&flip%2===0&&parity(cp)===parity(ep);
}
export function rotateFace(a){return [a[6],a[3],a[0],a[7],a[4],a[1],a[8],a[5],a[2]]}
export function findOrientations(faces,limit=Infinity){
 const keys=['U','R','F','D','L','B'],variants=Object.fromEntries(keys.map(f=>{const v=[faces[f]];for(let i=1;i<4;i++)v.push(rotateFace(v[i-1]));return [f,v]}));
 const result=[],seen=new Set(),current={};
 // Reject rotations as soon as a completed corner has impossible colors.
 const checks=keys.map((_,i)=>cornerSlots.filter(slots=>Math.max(...slots.map(s=>keys.indexOf(s[0])))===i));
 const triples=new Set(cornerColors.flatMap(([a,b,c])=>[a+b+c,b+c+a,c+a+b]));
 function visit(i){
  if(i===keys.length){
   if(!validCube(current))return;
   const key=keys.map(f=>current[f].join('')).join('');
   if(!seen.has(key)){seen.add(key);result.push(Object.fromEntries(keys.map(f=>[f,current[f].slice()])))}
   return;
  }
  const f=keys[i];
  for(const a of variants[f]){
   current[f]=a;
   if(checks[i].every(([x,y,z])=>triples.has(sticker(current,x)+sticker(current,y)+sticker(current,z))))visit(i+1);
   if(result.length>=limit)return;
  }
 }
 visit(0);return result;
}
