import { puzzles } from 'cubing/puzzles';
import { KPattern } from 'cubing/kpuzzle';
import { experimentalSolve3x3x3IgnoringCenters } from 'cubing/search';

export const FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
const colorFace = { '#ffffff': 'U', '#ff0000': 'R', '#44ee00': 'F', '#f4f400': 'D', '#ff8000': 'L', '#2266ff': 'B' };
export const solvedFacelets = () => Object.fromEntries(FACES.map(face => [face, Array(9).fill(face)]));
let puzzleData;
async function geometry() {
  if (!puzzleData) puzzleData = (async () => {
    const loader = puzzles['3x3x3'];
    const [kpuzzle, pg] = await Promise.all([loader.kpuzzle(), loader.pg()]);
    const stickers = pg.get3d().stickers.filter(s => !s.isDup).map(s => {
      const face = colorFace[s.color.toLowerCase()];
      if (!face) throw new Error('Unrecognized cube face color.');
      const c = [0, 0, 0];
      for (let i = 0; i < s.coords.length; i += 3) for (let j = 0; j < 3; j++) c[j] += s.coords[i+j] / (s.coords.length / 3);
      const [x,y,z] = c;
      const axes = { U:[x,z], R:[-z,-y], F:[x,-y], D:[x,-z], L:[z,-y], B:[-x,-y] };
      const [col, row] = axes[face];
      const index = (row < -0.1 ? 0 : row > 0.1 ? 2 : 1) * 3 + (col < -0.1 ? 0 : col > 0.1 ? 2 : 1);
      return { face, index, orbit:s.orbit, ord:s.ord, ori:s.ori };
    });
    return { kpuzzle, stickers };
  })();
  return puzzleData;
}
const parity = p => { let n=0; for(let i=0;i<p.length;i++) for(let j=i+1;j<p.length;j++) if(p[i]>p[j]) n++; return n%2; };
export async function patternFromFacelets(faces) {
  const {kpuzzle, stickers} = await geometry();
  const counts = Object.fromEntries(FACES.map(face=>[face,0]));
  for (const face of FACES) {
    if (!Array.isArray(faces[face]) || faces[face].length !== 9 || faces[face][4] !== face) throw new Error('The center of each face must remain fixed.');
    for (const color of faces[face]) { if (!(color in counts)) throw new Error('Fill in all stickers.'); counts[color]++; }
  }
  if (FACES.some(face => counts[face] !== 9)) throw new Error('Each color must appear exactly nine times.');
  const data = structuredClone(kpuzzle.defaultPattern().patternData);
  for (const [orbit, size, orientations] of [['EDGES',12,2],['CORNERS',8,3]]) {
    const slots = stickers.filter(s => s.orbit === orbit);
    const pieces=[], twists=[];
    for(let pos=0; pos<size; pos++) {
      const dest = slots.filter(s => s.ord===pos); let found;
      for(let piece=0;piece<size;piece++) for(let twist=0;twist<orientations;twist++) {
        const matches=dest.every(d=>{const from=slots.find(s=>s.ord===piece && s.ori===(d.ori+orientations-twist)%orientations);return from && faces[d.face][d.index]===from.face});
        if(matches) { if(found) throw new Error('Some pieces have repeated or ambiguous colors.'); found={piece,twist}; }
      }
      if(!found) throw new Error('Some stickers form an impossible edge or corner.');
      pieces.push(found.piece);twists.push(found.twist);
    }
    if(new Set(pieces).size!==size) throw new Error('The same edge or corner appears more than once.');
    if(twists.reduce((a,b)=>a+b,0)%orientations!==0) throw new Error('A piece appears to be twisted or flipped incorrectly.');
    data[orbit]={pieces,orientation:twists};
  }
  if(parity(data.EDGES.pieces)!==parity(data.CORNERS.pieces)) throw new Error('The arrangement has an impossible piece swap.');
  return new KPattern(kpuzzle,data);
}
export async function setupFromFacelets(faces) {
  const pattern=await patternFromFacelets(faces);
  const solution=await experimentalSolve3x3x3IgnoringCenters(pattern);
  return solution.invert().toString();
}
// Reverse conversion supports testing and loading the currently displayed setup.
export async function faceletsFromPattern(pattern) {
  const {stickers} = await geometry(); const faces=solvedFacelets();
  for (const dest of stickers) {
    if(dest.orbit==='CENTERS') continue;
    const orbit=pattern.patternData[dest.orbit]; const orientations=dest.orbit==='EDGES'?2:3;
    const piece=orbit.pieces[dest.ord], twist=orbit.orientation[dest.ord];
    const source=stickers.find(s=>s.orbit===dest.orbit && s.ord===piece && s.ori===(dest.ori+orientations-twist)%orientations);
    faces[dest.face][dest.index]=source.face;
  }
  return faces;
}
