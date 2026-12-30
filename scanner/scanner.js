import { calibrate, classifyShots } from './colors.js';
import { StableFace } from './live.js';
import { findOrientations, rotateFace } from './orientation.js';
const steps=[{face:'F',name:'green'},{face:'R',name:'red'},{face:'B',name:'blue'},{face:'L',name:'orange'},{face:'U',name:'white'},{face:'D',name:'yellow'}];
const names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},colors={U:'#ffffff',R:'#ff0000',F:'#44ee00',D:'#f4f400',L:'#ff8000',B:'#2266ff'};
const token=location.hash.slice(1),relay=new URLSearchParams(location.search).get('relay'),$=s=>document.querySelector(s),canvas=$('#camera'),ctx=canvas.getContext('2d',{willReadFrequently:true}),stable=new StableFace();
let video,stream,frame,shots=[],result={},busy=false,lastSample=0,holdUntil=0,retakeFace=null,reviewScan,orientationOptions=[],orientationIndex=0,orientationConfirmed=false,colorMismatch=[],overrides={},selectedColor='R',reviewRotations={};
function status(text){$('#status').textContent=text}
function currentStep(){return retakeFace?steps.find(s=>s.face===retakeFace):steps[shots.length]}
function update(){const s=currentStep();if(!s)return;$('#step').textContent=`${retakeFace?'Rescan':`${shots.length+1} of 6 · Show`} the ${s.name} face.`;$('#progress').value=0}
function stop(){cancelAnimationFrame(frame);stream?.getTracks().forEach(t=>t.stop());stream=null;if(video)video.srcObject=null;stable.reset()}
function sample(){
 const out=[];
 const pixels=ctx.getImageData(0,0,360,360).data;
 for(let row=0;row<3;row++)for(let col=0;col<3;col++){
  const x=Math.round(360*(.08+.84*(col+.5)/3)),y=Math.round(360*(.08+.84*(row+.5)/3));
  // Center caps often have a printed logo; sample around it, inside the center tile.
  const offsets=row===1&&col===1?[[-24,-24],[0,-24],[24,-24],[-24,0],[24,0],[-24,24],[0,24],[24,24]]
    :[[0,0],[-18,-18],[18,-18],[-18,18],[18,18]];
  // Give each patch one vote so a small highlight cannot dominate a tile.
  const median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];
  const patches=offsets.map(([dx,dy])=>{
   const channels=[[],[],[]];
   for(let v=y+dy-4;v<y+dy+4;v++)for(let u=x+dx-4;u<x+dx+4;u++){
    const index=4*(360*v+u);
    for(let j=0;j<3;j++)channels[j].push(pixels[index+j]);
   }
   return channels.map(median);
  });
  out.push([0,1,2].map(j=>median(patches.map(p=>p[j]))));
 }
 return out;
}
function finish(){
 stop();retakeFace=null;
 updateClassification();
 $('#capture').hidden=true;$('#review').hidden=false;status('');renderReview();
}
function updateClassification(){
 reviewScan=classifyShots(shots);
 for(const [face,stickers] of Object.entries(overrides))for(const [index,color] of Object.entries(stickers)){reviewScan.faces[face][index]=color;reviewScan.uncertain[face][index]=false;}
 const counts=Object.fromEntries(Object.keys(names).map(f=>[f,Object.values(reviewScan.faces).flat().filter(c=>c===f).length]));
 colorMismatch=Object.entries(counts).filter(([,n])=>n!==9);
 orientationOptions=colorMismatch.length?[]:findOrientations(reviewScan.faces);
 orientationIndex=0;orientationConfirmed=orientationOptions.length===1;
}
function rotated(values,turns=0){for(let i=0;i<turns;i++)values=rotateFace(values);return values}
function renderReview(){
 const hasUncertain=Object.values(reviewScan.uncertain).flat().some(Boolean);
 result=orientationOptions[orientationIndex]||Object.fromEntries(Object.entries(reviewScan.faces).map(([face,values])=>[face,rotated(values,reviewRotations[face]||0)]));
 if(orientationOptions.length)for(const face of Object.keys(result)){for(let turn=0;turn<4;turn++){if(rotated(reviewScan.faces[face],turn).every((value,i)=>value===result[face][i])){reviewRotations[face]=turn;break}}}
 const ambiguous=orientationOptions.length>1;
 $('#review-message').textContent=colorMismatch.length
  ? `Some colors don't add up (${colorMismatch.map(([f,n])=>`${names[f]} ${n}/9`).join(', ')}). Compare the faces below and correct or rescan any that don't match your cube.${hasUncertain?' Faces marked “Check first” had less reliable readings.':''}`
  : !orientationOptions.length?'These colors do not form a valid cube in any orientation. Compare the faces and correct or rescan any that look wrong.'
  : ambiguous&&!orientationConfirmed?'More than one cube arrangement fits these scans. Compare the options with your cube, then choose the matching arrangement.'
  : reviewScan.balanced?'Color counts helped identify some stickers. Check the marked faces and correct any mistakes.'
  : hasUncertain?'Some colors were hard to distinguish. Check the marked faces first and correct or rescan any that look wrong.':'Make sure these colors match your cube before sending. You can rescan any face.';
 $('#orientation-panel').hidden=!ambiguous;
 $('#orientation-message').textContent=`Possible arrangement ${orientationIndex+1} of ${orientationOptions.length}${orientationConfirmed?' · Selected':''}`;
 $('#orientation-confirm').disabled=orientationConfirmed;
 $('#send').disabled=colorMismatch.length>0||!orientationOptions.length||!orientationConfirmed;
 const palette=$('#palette');palette.replaceChildren();
 for(const face of Object.keys(names)){const b=document.createElement('button');b.type='button';b.className='swatch'+(face===selectedColor?' selected':'');b.style.background=colors[face];b.setAttribute('aria-label',names[face]);b.setAttribute('aria-pressed',face===selectedColor);b.onclick=()=>{selectedColor=face;renderReview()};palette.append(b)}
 const container=$('#faces');container.replaceChildren();
 for(const {face} of steps){
  const wrap=document.createElement('div'),label=document.createElement('h2'),grid=document.createElement('div'),button=document.createElement('button');
  wrap.className='face';label.textContent=names[face]+' center'+(reviewScan.uncertain[face].some(Boolean)?' · Check first':'');grid.className='grid';
  result[face].forEach((value,index)=>{const tile=document.createElement('button');tile.type='button';tile.className='sticker';tile.style.background=colors[value];tile.disabled=index===4;tile.setAttribute('aria-label',`${names[face]} face row ${Math.floor(index/3)+1} column ${index%3+1}: ${names[value]}${index===4?', fixed center':''}`);tile.onclick=()=>correctSticker(face,index);grid.append(tile)});
  button.className='button secondary retake-face';button.textContent='Rescan '+names[face];button.onclick=()=>start(face);
  wrap.append(label,grid,button);container.append(wrap);
 }
}
function correctSticker(face,index){
 let values=reviewScan.faces[face],indices=[0,1,2,3,4,5,6,7,8];
 // Review faces may be rotated into a candidate orientation; retain edits in the original scan coordinates.
 for(let turn=0;turn<4;turn++){
  if(values.every((value,i)=>value===result[face][i]))break;
  values=rotateFace(values);indices=rotateFace(indices);
 }
 (overrides[face]??={})[indices[index]]=selectedColor;
 updateClassification();renderReview();
}
$('#orientation-prev').onclick=()=>{orientationIndex=(orientationIndex+orientationOptions.length-1)%orientationOptions.length;orientationConfirmed=false;renderReview()};
$('#orientation-next').onclick=()=>{orientationIndex=(orientationIndex+1)%orientationOptions.length;orientationConfirmed=false;renderReview()};
$('#orientation-confirm').onclick=()=>{orientationConfirmed=true;renderReview()};
const guide=[...document.querySelectorAll('.guide i')];
let recognize=calibrate([]);
function preview(samples){
 guide.forEach((tile,i)=>{
  const match=samples&&recognize(samples[i]).match;
  if(match)tile.style.setProperty('--match',colors[match]);
  else tile.style.removeProperty('--match');
 });
}
function draw(now){if(!stream)return;if(video.readyState>=2){const size=Math.min(video.videoWidth,video.videoHeight),x=(video.videoWidth-size)/2,y=(video.videoHeight-size)/2;ctx.drawImage(video,x,y,size,size,0,0,360,360);if(now-lastSample>=125&&now>=holdUntil){lastSample=now;const samples=sample(),reading=stable.push(samples,currentStep().face,now);preview(reading.reason||reading.samples?null:samples);$('#progress').value=reading.progress;$('#guidance').textContent=reading.progress?'Hold steady…':reading.reason==='center'?'Center the requested face in the grid and use even light.':reading.reason==='movement'?'Keep the cube steady and avoid glare.':'Fill the grid with the requested face and hold steady.';if(reading.samples){if(retakeFace){const index=shots.findIndex(s=>s.face===retakeFace);shots[index]={face:retakeFace,samples:reading.samples};delete overrides[retakeFace];delete reviewRotations[retakeFace];finish();return}shots.push({face:currentStep().face,samples:reading.samples});if(shots.length===6){finish();return}recognize=calibrate(shots);holdUntil=now+900;$('#guidance').textContent='Face recorded. Turn the cube as shown.';update()}}}frame=requestAnimationFrame(draw)}
async function start(face=null){
 try{
  stop();retakeFace=face;if(!face){shots=[];overrides={};reviewRotations={}}status('');holdUntil=0;lastSample=0;
  recognize=calibrate(shots.filter(s=>s.face!==face));preview(null);
  $('#review').hidden=true;$('#capture').hidden=false;$('#start').hidden=true;$('#restart').hidden=!!face;$('#cancel-retake').hidden=!face;update();
  if(!/^[a-f0-9]{64}$/.test(token))throw Error('This pairing link is invalid. Scan the QR code again.');
  if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera access requires HTTPS. Reopen the pairing link and allow camera access.');
  stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});video=document.createElement('video');video.playsInline=true;video.muted=true;video.srcObject=stream;await video.play();frame=requestAnimationFrame(draw);
 }catch(e){stop();if(!face)$('#start').hidden=false;status(e.name==='NotAllowedError'?'Camera permission was denied. Allow camera access in your browser settings.':e.message||'Could not open the camera.')}
}
$('#start').onclick=()=>start();$('#restart').onclick=()=>start();$('#rescan').onclick=()=>start();$('#cancel-retake').onclick=()=>finish();
const endpoint=relay?relay+'/scan/'+token:'/api/scan/'+token;
let checkTimer,ended=false;
function endPairing(){
 ended=true;clearTimeout(checkTimer);stop();
 for(const id of ['capture','review','done'])$('#'+id).hidden=true;
 status('Pairing ended. Scan a new QR code on your computer.');
}
function readyAgain(){
 shots=[];retakeFace=null;overrides={};reviewRotations={};
 $('#done').hidden=true;$('#capture').hidden=false;
 $('#restart').hidden=true;$('#start').hidden=false;
 $('#guidance').textContent='Ready for another cube. Tap Start camera when you’re ready.';
 status('');update();
}
async function checkPairing(op='status'){
 clearTimeout(checkTimer);
 if(ended||document.hidden)return;
 try{
  const response=await fetch(endpoint+'?op='+op,{method:'POST'});
  if(response.status===404){endPairing();return}
  if(!response.ok)throw Error();
  const data=await response.json();
  if(ended)return;
  if(data.pending){
   stop();$('#capture').hidden=true;$('#review').hidden=true;$('#done').hidden=false;
   $('#again').hidden=true;status('Waiting for the computer to receive your scan…');
  }else if(!$('#done').hidden){
   status('');$('#again').hidden=false;
   if(data.requested)readyAgain();
  }
 }catch{
  if(!$('#done').hidden)status('Reconnecting to the computer…');
 }
 if(!ended&&!document.hidden)checkTimer=setTimeout(checkPairing,$('#done').hidden?15000:3500);
}
$('#again').onclick=()=>{readyAgain();start()};
$('#send').onclick=async()=>{
 if(busy)return;
 busy=true;$('#send').disabled=true;
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({faces:result})});
  if(response.status===404){endPairing();return}
  if(!response.ok){const payload=await response.json();throw Error(payload.error||'Could not send scan')}
  $('#review').hidden=true;$('#done').hidden=false;$('#again').hidden=true;status('');
  checkPairing();
 }catch(e){status(e.message||'Could not send scan. Check the connection.');$('#send').disabled=false}
 finally{busy=false}
};
window.addEventListener('pagehide',()=>{stop();clearTimeout(checkTimer)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkPairing()});
update();
if(/^[a-f0-9]{64}$/.test(token))checkPairing('join');
