import { strict as assert } from 'node:assert';
import { calibrate, classifyShots } from '../scanner/colors.js';
import { centerColor } from '../scanner/live.js';
const rgb={U:[245,245,245],R:[230,20,40],F:[20,190,55],D:[235,225,25],L:[235,120,25],B:[30,80,225]};
const shots=Object.keys(rgb).map(face=>({face,samples:Array.from({length:9},()=>[...rgb[face]])}));
shots.find(s=>s.face==='F').samples[0]=[229,22,41];
shots.find(s=>s.face==='U').samples[8]=[20,188,55];
const scan=classifyShots(shots);assert.equal(scan.faces.F[0],'R');assert.equal(scan.faces.U[8],'F');assert.equal(scan.faces.F[4],'F');assert.equal(scan.uncertain.F[0],false);
const ambiguous=shots.map(s=>({face:s.face,samples:s.samples.map(v=>[...v])}));ambiguous.find(s=>s.face==='R').samples[4]=[...rgb.L];
assert.equal(classifyShots(ambiguous).uncertain.L[0],true);
const shadow=shots.map(s=>({face:s.face,samples:s.samples.map(v=>[...v])}));shadow.find(s=>s.face==='R').samples[4]=[140,20,25];shadow.find(s=>s.face==='F').samples[0]=[240,55,40];assert.equal(classifyShots(shadow).faces.F[0],'R');
const mixed=Object.entries(rgb).map(([face,c])=>({face,samples:Array.from({length:9},()=>[...c])}));mixed.find(s=>s.face==='R').samples[0]=[245,90,40];const adjusted=classifyShots(mixed);assert.equal(adjusted.faces.R[0],'R');assert.equal(adjusted.uncertain.R[0],true);assert.equal(adjusted.balanced,true);
const glare=[165,235,170],tintedWhite=[190,209,188];
assert.equal(centerColor(glare),'F');
assert.equal(centerColor(tintedWhite),'U');
const bright=Object.entries(rgb).map(([face,c])=>({face,samples:Array(9).fill(c)}));
const green=bright.find(s=>s.face==='F'),white=bright.find(s=>s.face==='U');
green.samples[0]=tintedWhite;
white.samples[2]=glare;
const recovered=classifyShots(bright);
assert.equal(recovered.faces.U[2],'F');
assert.equal(recovered.faces.F[0],'U');
assert.equal(recovered.uncertain.U[2],true);
white.samples[2]=[235,235,235];
assert.equal(classifyShots(bright).faces.U[2],'U','Never force neutral white to green');
green.samples[0]=rgb.F;
white.samples[2]=glare;
assert.equal(classifyShots(bright).faces.U[2],'U','Leave balanced scans alone');
// A reflected highlight can look almost white while retaining the original hue.
const reflected=Object.entries(rgb).map(([face,c])=>({face,samples:Array(9).fill(c)}));
for(const shot of reflected){
 if(shot.face==='U')continue;
 shot.samples[1]=rgb[shot.face].map(v=>Math.round(.3*v+.7*255));
}
const repaired=classifyShots(reflected);
for(const {face} of reflected){
 assert.equal(repaired.faces[face][1],face);
 if(face!=='U')assert.equal(repaired.uncertain[face][1],true);
}
reflected.find(s=>s.face==='R').samples[1]=[255,255,255];
assert.equal(classifyShots(reflected).faces.R[1],'U','Do not invent red from a fully clipped sample');
assert.equal(calibrate([])(rgb.F).match,null);
const first={face:'F',samples:Array(9).fill([60,182,96])};
const partial=calibrate([first]);
assert.equal(partial([62,184,94]).match,'F');
assert.equal(partial(rgb.R).match,null);
const next={face:'R',samples:Array(9).fill(rgb.R)};
assert.equal(calibrate([first,next])(rgb.R).match,'R');
assert.equal(partial(rgb.R).match,null,'Sessions must not share references');
for(const gains of [[1,.91,.78],[.79,.92,1]]){
 const tint=c=>c.map((v,j)=>Math.round(v*gains[j]));
 const order=['F','R','B','L','U','D'];
 const lit=order.map((face,i)=>({face,samples:Array.from({length:9},(_,j)=>tint(rgb[j===4?face:order[(i+1)%6]]))}));
 const before=structuredClone(lit);
 const result=classifyShots(lit);
 for(const [i,f] of order.entries())assert.equal(result.faces[f][0],order[(i+1)%6]);
 assert.deepEqual(lit,before,'Keep raw colors for recalibration');
 const neutral=calibrate(lit)(tint(rgb.U)).ranking[0];
 assert.equal(neutral.f,'U');
 assert.ok(neutral.d<1);
}
console.log('Color calibration, lighting, balancing and uncertainty checks passed.');
