import logo from '../scanner/logo.svg';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { randomScrambleForEvent } from 'cubing/scramble';
import { FACES, solvedFacelets, setupFromFacelets, faceletsFromPattern, patternFromFacelets } from './cube-state';
import QRCode from 'qrcode';
import { planSolution } from './cube-solver';
import {useCubePlayback,PlaybackBar,CubeHistory} from './cube-playback';
import '../style.css';

const key = 'tempo-data-v1';
// randomUUID is unavailable on plain HTTP LAN origins; IDs are local storage keys.
const id = () => globalThis.crypto?.randomUUID?.() ?? `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
const fresh = () => { const session = { id: id(), name: 'My first session', created: Date.now(), solves: [] }; return { sessions: [session], active: session.id }; };
function load() { try { const d = JSON.parse(localStorage.getItem(key)); if (d?.sessions?.length) { if (!d.sessions.some(s => s.id === d.active)) d.active = d.sessions[0].id; return d; } } catch {} return fresh(); }
function format(ms) { if (!Number.isFinite(ms)) return '—'; const cs = Math.floor(ms / 10), m = Math.floor(cs / 6000), s = Math.floor(cs / 100) % 60; return (m ? `${m}:${String(s).padStart(2, '0')}` : s) + '.' + String(cs % 100).padStart(2, '0'); }
const value = s => s.penalty === 'DNF' ? Infinity : s.ms + (s.penalty === '+2' ? 2000 : 0);
const display = s => s.penalty === 'DNF' ? `DNF (${format(s.ms)})` : format(value(s)) + (s.penalty === '+2' ? '+' : '');
function average(s, n) { if (s.length < n) return '—'; const a = s.slice(-n).map(value).sort((x,y) => x-y).slice(1,-1); return a.some(x => !Number.isFinite(x)) ? 'DNF' : format(a.reduce((x,y) => x+y,0)/a.length); }
const algorithms = [
 { name: 'Sexy Move', group: 'Fundamentals', moves: "R U R' U'" },
 { name: 'Inverse Sexy Move', group: 'Fundamentals', moves: "U R U' R'" },
 { name: 'Sledgehammer', group: 'Fundamentals', moves: "R' F R F'" },
 { name: 'Sune', group: 'OLL', moves: "R U R' U R U2 R'" },
 { name: 'Anti-Sune', group: 'OLL', moves: "R U2 R' U' R U' R'" },
 { name: 'T Perm', group: 'PLL', moves: "R U R' U' R' F R2 U' R' U' R U R' F'" },
 { name: 'Ua Perm', group: 'PLL', moves: "R U' R U R U R U' R' U' R2" },
 { name: 'Ub Perm', group: 'PLL', moves: "R2 U R U R' U' R' U' R' U R'" },
 { name: 'H Perm', group: 'PLL', moves: "M2 U M2 U2 M2 U M2" },
];
const faceNames = {U:'White', R:'Red', F:'Green', D:'Yellow', L:'Orange', B:'Blue'};
const faceColors = {U:'#ffffff', R:'#ff0000', F:'#44ee00', D:'#f4f400', L:'#ff8000', B:'#2266ff'};
function PaintableCube({ faces, onPaint }) {
 const host=useRef(null), tiles=useRef([]), paintRef=useRef(onPaint), redraw=useRef(null);
 paintRef.current=onPaint;
 useEffect(()=>{
   const container=host.current;
   const scene=new THREE.Scene();
   const camera=new THREE.PerspectiveCamera(35,1,0.1,100); camera.position.set(5,4,6);
   const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true}); renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); renderer.outputColorSpace=THREE.SRGBColorSpace; container.appendChild(renderer.domElement);
   const controls=new OrbitControls(camera,renderer.domElement); controls.enablePan=false; controls.enableZoom=false; controls.target.set(0,0,0); controls.update();
   const pieces=new THREE.Group(); scene.add(pieces);
   const box=new THREE.BoxGeometry(0.99,0.99,0.99), body=new THREE.MeshBasicMaterial({color:0x090c11});
   for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){const piece=new THREE.Mesh(box,body);piece.position.set(x,y,z);pieces.add(piece)}
   const plane=new THREE.PlaneGeometry(0.97,0.97); const allTiles=[];
   for(const face of FACES)for(let i=0;i<9;i++){
     const col=i%3,row=Math.floor(i/3), mat=new THREE.MeshBasicMaterial({color:faceColors[face]});const mesh=new THREE.Mesh(plane,mat);
     if(face==='U'){mesh.position.set(col-1,1.496,row-1);mesh.rotation.x=-Math.PI/2}
     if(face==='D'){mesh.position.set(col-1,-1.496,1-row);mesh.rotation.x=Math.PI/2}
     if(face==='F')mesh.position.set(col-1,1-row,1.496);
     if(face==='B'){mesh.position.set(1-col,1-row,-1.496);mesh.rotation.y=Math.PI}
     if(face==='R'){mesh.position.set(1.496,1-row,1-col);mesh.rotation.y=Math.PI/2}
     if(face==='L'){mesh.position.set(-1.496,1-row,col-1);mesh.rotation.y=-Math.PI/2}
     mesh.userData={face,index:i};pieces.add(mesh);allTiles.push(mesh);
   }
   tiles.current=allTiles;
   const render=()=>renderer.render(scene,camera);redraw.current=render;controls.addEventListener('change',render);
   const resize=()=>{const width=container.clientWidth,height=container.clientHeight;if(!width||!height)return;camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);render()};
   const observer=new ResizeObserver(resize);observer.observe(container);resize();
   const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();let start=null;
   const down=e=>{if(e.button===0)start={x:e.clientX,y:e.clientY}};
   const up=e=>{if(!start||e.button!==0)return;const moved=Math.hypot(e.clientX-start.x,e.clientY-start.y);start=null;if(moved>5)return;const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(allTiles)[0];if(hit&&hit.object.userData.index!==4)paintRef.current(hit.object.userData.face,hit.object.userData.index)};
   renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointerup',up);
   return ()=>{observer.disconnect();controls.removeEventListener('change',render);controls.dispose();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',up);for(const tile of allTiles)tile.material.dispose();box.dispose();body.dispose();plane.dispose();renderer.dispose();renderer.domElement.remove();tiles.current=[];redraw.current=null};
 },[]);
 useEffect(()=>{for(const tile of tiles.current){const {face,index}=tile.userData;tile.material.color.set(faceColors[faces[face][index]])}redraw.current?.()},[faces]);
 return <div ref={host} className="paint-cube" role="img" aria-label="Paintable 3D cube. Drag to rotate and click a sticker to paint it. The flat view below offers keyboard-accessible controls."/>;
}
const relay=import.meta.env.MODE==='tunnel'?'':(import.meta.env.VITE_SCANNER_RELAY_URL||'').replace(/\/$/,'');
const pairingKey='rubik-phone:'+ (relay||'tunnel');
const sessionBase=relay?relay+'/session/':'http://127.0.0.1:18444/api/session/';
function PhoneScanner({ onResult }) {
 const [state,setState]=useState('starting'), [qr,setQr]=useState(''), [url,setUrl]=useState(''), [message,setMessage]=useState(''), [attempt,setAttempt]=useState(0);
 const resultRef=useRef(onResult); resultRef.current=onResult;
 const active=useRef(null);
 async function disconnect(){
  const current=active.current;
  if(!current)return;
  current.cancelled=true;
  setState('starting');
  try{
   const r=await fetch(current.url,{method:'DELETE'});
   if(!r.ok&&r.status!==404)throw Error();
   localStorage.removeItem(pairingKey);
   setState('disconnected');
  }catch{setMessage('Could not disconnect. Reconnect and try again.');setState('error')}
 }
 useEffect(()=>{
  const current={cancelled:false};
  active.current=current;
  let timer;
  const fail=err=>{if(!current.cancelled){setMessage(err.message);setState('error')}};
  async function poll(){
   try{
    const r=await fetch(current.url);
    if(current.cancelled)return;
    if(r.status===404){localStorage.removeItem(pairingKey);setState('disconnected');return}
    if(!r.ok)throw Error('Could not check the pairing.');
    const data=await r.json();
    if(current.cancelled)return;
    if(data.result){
     if(data.id){
      const ack=await fetch(current.url+'?op=ack&id='+encodeURIComponent(data.id),{method:'POST'});
      if(!ack.ok)throw Error('Could not confirm delivery. Try again.');
     }else localStorage.removeItem(pairingKey);
     if(!current.cancelled)resultRef.current(data.result);
     return;
    }
    if(data.paired)setState('paired');
    timer=setTimeout(poll,1500);
   }catch(err){fail(err)}
  }
  async function start(){
   setState('starting');
   let session=JSON.parse(localStorage.getItem(pairingKey)||'null');
   if(session&&/^[a-f0-9]{64}$/.test(session.token)){
    try{
     const r=await fetch(sessionBase+session.token+'?op=request',{method:'POST'});
     if(current.cancelled)return;
     if(r.status===404){localStorage.removeItem(pairingKey);session=null}
     else if(!r.ok)throw Error('Could not reconnect to your phone.');
    }catch(err){if(relay)throw err;session=null}
   }else session=null;
   if(!session&&relay){
    const scanner=new URL(import.meta.env.VITE_SCANNER_PAGE_URL||'scanner/',location.href);
    if(scanner.protocol!=='https:'||!relay.startsWith('https://'))throw Error('Phone pairing requires HTTPS.');
    const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
    const r=await fetch(sessionBase+token,{method:'POST'});
    if(!r.ok)throw Error('Could not create a phone pairing session.');
    scanner.searchParams.set('relay',relay);scanner.hash=token;
    session={token,setupUrl:scanner.href};
   }else if(!session){
    if(!['localhost','127.0.0.1'].includes(location.hostname))throw Error('Phone pairing needs a configured hosted relay.');
    const launch=await fetch('/__tempo/scan/start',{method:'POST'});
    if(!launch.ok)throw Error('Could not start the local scanner.');
    if(current.cancelled)return;
    const r=await fetch('http://127.0.0.1:18444/api/session',{method:'POST'});
    if(!r.ok)throw Error('Could not create a phone pairing session.');
    session=await r.json();
   }
   if(current.cancelled)return;
   current.url=sessionBase+session.token;
   localStorage.setItem(pairingKey,JSON.stringify(session));
   const image=await QRCode.toDataURL(session.setupUrl,{width:240,margin:2,errorCorrectionLevel:'M'});
   if(current.cancelled)return;
   setUrl(session.setupUrl);setQr(image);setState('waiting');
   poll();
  }
  start().catch(fail);
  return ()=>{current.cancelled=true;clearTimeout(timer)};
 },[attempt]);
 const code=<><img className="pair-qr" src={qr} alt="QR code to connect your phone"/><details><summary>Can't scan the code?</summary><p className="pair-url">{url}</p></details></>;
 return <div className="phone-pair"><span className="section-label">SCAN WITH YOUR PHONE</span>
  <h2>{state==='paired'?'Phone paired.':'Connect your phone.'}</h2>
  {state==='starting'?<p>Connecting…</p>:state==='disconnected'||state==='error'?<>
   <p role="status">{state==='error'?message:'Pairing ended.'}</p>
   <button className="secondary" onClick={()=>setAttempt(x=>x+1)}>{state==='error'?'Try again':'Pair a phone'}</button>
  </>:<>
   {state==='paired'?<><p>Return to the scanner tab on your phone to scan again.</p><details><summary>Show pairing code</summary>{code}</details></>:<><p>Scan once, then reuse the same phone tab.</p>{code}</>}
   <p className="pair-wait"><span className="online-dot"/>Waiting for your scan…</p>
   <p className="cube-note">Pairing expires after 30 minutes of inactivity.</p>
   <button className="secondary" onClick={disconnect}>Disconnect phone</button>
  </>}
 </div>;
}
function TurnControls({disabled,onMove}){
 return <div className="cube-move-grid" role="group" aria-label="Cube controls">
  {['U','D','L','R','F','B'].map(face=><div className="cube-move-group" key={face}>
   <button aria-label={'Turn '+face+' clockwise'} disabled={disabled} onClick={()=>onMove(face)}>{face}</button>
   <button aria-label={'Turn '+face+' counterclockwise'} disabled={disabled} onClick={()=>onMove(face+"'")}>{face}′</button>
  </div>)}
 </div>;
}

function CubeTabs({panels}){
 const names=Object.keys(panels);
 const [selected,select]=useState('Solver');
 function navigate(event){
  const i=names.indexOf(selected);
  const next={ArrowLeft:(i+names.length-1)%names.length,ArrowRight:(i+1)%names.length,Home:0,End:names.length-1}[event.key];
  if(next===undefined)return;
  event.preventDefault();
  select(names[next]);
  event.currentTarget.children[next].focus();
 }
 return <>
  <div role="tablist" aria-label="Cube tools" onKeyDown={navigate}>
   {names.map(name=><button role="tab" key={name} id={'tab-'+name} aria-controls={'panel-'+name}
    aria-selected={selected===name} tabIndex={selected===name?0:-1} onClick={()=>select(name)}>{name}</button>)}
  </div>
  {names.map(name=><div role="tabpanel" key={name} id={'panel-'+name} aria-labelledby={'tab-'+name}
   hidden={selected!==name}>{panels[name]}</div>)}
 </>;
}

function CubeExplorer({ scramble }) {
 const host=useRef(null), player=useRef(null), solveAbort=useRef(null), solveSerial=useRef(0);
 const controls=useCubePlayback(player),playing=!!controls.playback;
 const [fromScan,setFromScan]=useState(false), [error,setError]=useState(false), [algorithmIndex,setAlgorithmIndex]=useState(0), [cubeReady,setCubeReady]=useState(false);
 const [editing,setEditing]=useState(false), [faces,setFaces]=useState(solvedFacelets), [selected,setSelected]=useState('U'), [history,setHistory]=useState([]), [working,setWorking]=useState(false), [editError,setEditError]=useState(''), [scanning,setScanning]=useState(false);
 const [solveMethod,setSolveMethod]=useState('cfop'), [solveStage,setSolveStage]=useState('all'), [solveResult,setSolveResult]=useState('');
 const selectedAlgorithm=algorithms[algorithmIndex];
 const latestScan=controls.log.find(entry=>entry.scan);
 useEffect(()=>{
   let cancelled=false,cube,detach;
   setError(false);setCubeReady(false);
   import('cubing/twisty').then(({TwistyPlayer})=>{
     if(cancelled)return;
     cube=new TwistyPlayer({puzzle:'3x3x3',background:'none',controlPanel:'none',viewerLink:'none',hintFacelets:'none',experimentalDragInput:'auto',experimentalMovePressInput:'basic',visualization:'PG3D',experimentalFaceletScale:0.97,indexer:'simple',experimentalMovePressCancelOptions:false});
     player.current=cube;detach=controls.attach(cube);host.current?.appendChild(cube);
     cube.experimentalCurrentThreeJSPuzzleObject().catch(err=>console.error('Could not initialize cube:',err)).finally(()=>{if(cancelled)return;cube.jumpToStart();setCubeReady(true)});
   }).catch(err=>{console.error('Could not load cube:',err);if(!cancelled)setError(true)});
   return ()=>{cancelled=true;detach?.();if(player.current===cube)player.current=null;cube?.remove()};
 },[]);
 const reset=base=>{setSolveResult('');setEditError('');controls.restore(base)};
 const playAlgorithm=async()=>{
  const model=player.current.experimentalModel;
  const [base,turns]=await Promise.all([model.setupAlg.get(),model.alg.get()]);
  setSolveResult('');
  controls.start([base.alg,turns.alg].join(' ').trim(),selectedAlgorithm.moves,selectedAlgorithm.name);
 };
 const solveCube=async()=>{
  const cube=player.current;if(!cube||working)return;const serial=++solveSerial.current,controller=new AbortController();solveAbort.current=controller;setWorking(true);setEditError('');setSolveResult('');
  try{cube.pause();const pattern=await cube.experimentalModel.currentPattern.get();const plan=await planSolution(pattern,{method:solveMethod,stage:solveStage,signal:controller.signal});if(controller.signal.aborted||serial!==solveSerial.current||player.current!==cube)return;
   if(!plan.alg.trim()){setSolveResult(plan.label+' is already complete.');return}
   await controls.start(plan.setup,plan.alg,plan.label);setSolveResult(plan.label+': '+plan.alg);
  }catch(e){if(e.name!=='AbortError'&&serial===solveSerial.current)setEditError(e.message||'Could not solve this cube.');}
  finally{if(serial===solveSerial.current){solveAbort.current=null;setWorking(false)}}
 };
 useEffect(()=>()=>{solveAbort.current?.abort()},[]);
 const startEditing=async()=>{if(!player.current)return;setWorking(true);setEditError('');try{player.current.pause();const pattern=await player.current.experimentalModel.currentPattern.get();setFromScan(false);setFaces(await faceletsFromPattern(pattern));setHistory([]);setSelected('U');setEditing(true)}catch(err){console.error('Could not read cube state:',err);setEditError('Could not read the current cube. Try resetting it first.')}finally{setWorking(false)}};
 const receiveScan=async scanned=>{setScanning(false);setFromScan(true);setFaces(scanned);setHistory([]);setSelected('U');setEditing(true);setEditError('');try{await patternFromFacelets(scanned)}catch(e){setEditError('Check your scan: '+e.message)}};
 const paint=(face,index)=>{if(index===4||faces[face][index]===selected||working)return;setHistory(h=>[...h,faces]);setFaces(current=>({...current,[face]:current[face].map((v,i)=>i===index?selected:v)}));setEditError('')};
 const applyColors=async()=>{setWorking(true);setEditError('');try{const alg=await setupFromFacelets(faces);setEditing(false);controls.checkpoint(alg,fromScan?'Scanned cube':'Painted cube',fromScan);reset(alg)}catch(e){setEditError(e.message||'Could not apply this cube state. Check the colors and try again.')}finally{setWorking(false)}};
 const counts=Object.fromEntries(FACES.map(c=>[c,FACES.reduce((sum,f)=>sum+faces[f].filter(v=>v===c).length,0)]));
 return <section id="cube-view" className="view cube-view"><div className="page-heading"><div><div className="eyebrow"><span/> VIRTUAL CUBE</div><h1>{editing?'Match your cube':scanning?'Scan your cube':'Explore the cube'}<span>.</span></h1><p>{editing?'Choose a color, then click a sticker. Drag to rotate.':scanning?'Use your phone to capture each face.':'Drag to rotate the view. Click a face to turn a layer.'}</p></div><div className="cube-actions">{scanning?<button className="secondary" onClick={()=>setScanning(false)}>Cancel scan</button>:editing?<><button className="secondary" disabled={working} onClick={()=>{setEditing(false);setEditError('')}}>Cancel</button><button className="primary" disabled={working} onClick={applyColors}>{working?'Checking cube…':'Apply colors'}</button></>:<><button className="secondary" disabled={!cubeReady||working||playing} onClick={()=>setScanning(true)}>Scan with phone</button><button className="secondary" disabled={!cubeReady||working||playing} onClick={startEditing}>Set cube colors</button><button className="secondary" disabled={!cubeReady||working} onClick={()=>{reset('');controls.checkpoint('','Solved cube')}}>Reset cube</button><button className="primary" disabled={!cubeReady||!scramble||working||playing} onClick={()=>{setSolveResult('');controls.start('',scramble,'Scramble')}}>Apply current scramble</button></>}</div></div><div className="cube-workspace"><div className="cube-stage"><div className="cube-stage-heading"><span className="section-label">{editing||scanning?"3 × 3 × 3":"CURRENT SCRAMBLE"}</span>{editing?<span>CLICK A STICKER TO PAINT</span>:!scanning&&latestScan&&<button className="latest-scan" disabled={working||!cubeReady} onClick={()=>reset(latestScan.base)}>⛶ Last scan</button>}</div>
 {!editing&&!scanning&&<div className="cube-scramble"><strong>{scramble||'No scramble available'}</strong></div>}
 <div ref={host} className={'cube-canvas'+(working?' cube-busy':'')} hidden={editing} aria-label="Interactive three-dimensional cube"/>
 {!editing&&!scanning&&(playing?<PlaybackBar controls={controls}/>:<TurnControls disabled={!cubeReady||working} onMove={move=>{
  setSolveResult('');
  player.current?.experimentalAddMove(move);
 }}/>)}
 {editing&&<PaintableCube faces={faces} onPaint={paint}/>}{error&&<p className="cube-error" role="alert">Could not load the 3D cube. Refresh the page to try again.</p>}</div>
 <div className={editing||scanning?"cube-controls":"cube-controls cube-tools"}>{scanning?<PhoneScanner onResult={receiveScan}/>:editing?<><span className="section-label">CUBE COLORS</span><h2>Paint your cube.</h2><p>Choose a color and click stickers on the cube. Drag to rotate it. Centers stay fixed.</p><div className="color-palette" aria-label="Sticker colors">{FACES.map(face=><button key={face} type="button" className={'color-choice '+(selected===face?'selected':'')} onClick={()=>setSelected(face)} disabled={working} aria-pressed={selected===face}><span style={{background:faceColors[face]}}/><span>{faceNames[face]} <small>{counts[face]}/9</small></span></button>)}</div><div className="editor-actions"><button className="secondary" disabled={working||!history.length} onClick={()=>{setFaces(history.at(-1));setHistory(h=>h.slice(0,-1));setEditError('')}}>Undo</button><button className="secondary" disabled={working} onClick={()=>{setHistory(h=>[...h,faces]);setFaces(solvedFacelets());setEditError('')}}>Reset colors</button></div><details className="flat-editor"><summary>Use keyboard-accessible flat view</summary><p className="cube-note">Hold white on top and green in front. The faces are unfolded below.</p><div className="cube-net">{['U','L','F','R','B','D'].map(face=><div className={'net-face net-'+face} key={face}><span>{faceNames[face]} · {face}</span><div className="net-grid">{faces[face].map((color,i)=><button type="button" key={i} className="net-sticker" style={{background:faceColors[color]}} onClick={()=>paint(face,i)} disabled={working||i===4} aria-label={`${faceNames[face]} face, row ${Math.floor(i/3)+1}, column ${i%3+1}: ${faceNames[color]}${i===4?', fixed center':''}`}/>)}</div></div>)}</div></details><p className="cube-note">Hold your physical cube with white on top and green in front. Keep white on top when checking the back.</p>{editError&&<p className="editor-error" role="alert">{editError}</p>}</>:<CubeTabs panels={{
  Solver:<div className="solve-panel algorithm-panel"><h2>Solve the cube.</h2><label className="field-label" htmlFor="solve-method">METHOD</label><select id="solve-method" value={solveMethod} disabled={working} onChange={e=>{setSolveMethod(e.target.value);setSolveResult('');setEditError('')}}><option value="cfop">CFOP · staged</option><option value="quick">Quick solve · two-phase</option></select>{solveMethod==='cfop'&&<><label className="field-label" htmlFor="solve-stage">SOLVE THROUGH</label><select id="solve-stage" value={solveStage} disabled={working} onChange={e=>{setSolveStage(e.target.value);setSolveResult('');setEditError('')}}><option value="all">Full cube</option><option value="cross">White cross</option><option value="first">White layer</option><option value="f2l">First two layers</option><option value="oll">Orient last layer</option></select></>}<button className="primary algorithm-play" disabled={!cubeReady||working||playing} onClick={solveCube}>{working?'Planning solve…':'Solve cube'}</button><p className="cube-note">Solves from the current cube. CFOP stages include earlier steps and may solve additional pieces.</p>{solveResult&&<p className="solve-result" role="status">{solveResult}</p>}{editError&&<p className="editor-error" role="alert">{editError}</p>}</div>,
  Algorithms:<div className="algorithm-panel"><h2>Practice an algorithm.</h2><label className="field-label" htmlFor="algorithm-select">CHOOSE AN ALGORITHM</label><select id="algorithm-select" value={algorithmIndex} onChange={e=>setAlgorithmIndex(Number(e.target.value))}>{algorithms.map((alg,i)=><option key={alg.name} value={i}>{alg.group} · {alg.name}</option>)}</select><div className="algorithm-moves" aria-label="Algorithm notation">{selectedAlgorithm.moves}</div><button className="primary algorithm-play" disabled={!cubeReady||working||playing} onClick={playAlgorithm}>▶ &nbsp; Play algorithm</button><p className="cube-note">Plays from the current cube position.</p></div>,
  History:<CubeHistory controls={controls} disabled={working||!cubeReady} onRestore={reset}/>
 }}/>}</div></div></section>;
}
function BackupMenu({onImport,onExport}){
 const [open,setOpen]=useState(false);
 const root=useRef(null),trigger=useRef(null),file=useRef(null);
 useEffect(()=>{
  if(!open)return;
  const dismiss=e=>{if(!root.current?.contains(e.target))setOpen(false)};
  document.addEventListener('pointerdown',dismiss);
  return ()=>document.removeEventListener('pointerdown',dismiss);
 },[open]);
 function close(){setOpen(false);trigger.current.focus()}
 return <div className="backup-menu" ref={root}
  onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}
  onKeyDown={e=>{if(e.key==='Escape'&&open)close()}}>
  <button ref={trigger} aria-expanded={open} aria-controls="backup-actions" onClick={()=>setOpen(!open)}>
   Backups <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
  </button>
  <div id="backup-actions" hidden={!open}>
   <button onClick={()=>{close();file.current.click()}}>Import backup</button>
   <button onClick={()=>{close();onExport()}}>Export backup</button>
  </div>
  <input ref={file} type="file" accept="application/json,.json" hidden onChange={onImport}/>
 </div>;
}

function App() {
 const [data,setData] = useState(load), [view,setView] = useState('timer'), [search,setSearch] = useState(''), [modal,setModal] = useState(null), [input,setInput] = useState(''), [scramble,setScramble] = useState(''), [scrambleStatus,setScrambleStatus] = useState('loading'), [timerState,setTimerState] = useState('idle'), [elapsed,setElapsed] = useState(0), [message,setMessage] = useState('');
 const stateRef=useRef('idle'), timer=useRef(), start=useRef(0), frame=useRef(), generation=useRef(0), toastTimer=useRef(), dialog=useRef(), timerPointer=useRef(null);
 const session=data.sessions.find(s=>s.id===data.active) || data.sessions[0]; const solves=session.solves; const valid=solves.map(value).filter(Number.isFinite);
 useEffect(()=>{localStorage.setItem(key,JSON.stringify(data));},[data]);
 useEffect(()=>{if(modal) dialog.current?.showModal(); else if(dialog.current?.open) dialog.current.close();},[modal]);
 const toast=useCallback((text)=>{setMessage(text);clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setMessage(''),2500)},[]);
 const nextScramble=useCallback(async()=>{const request=++generation.current;setScramble('');setScrambleStatus('loading');try { const alg=await randomScrambleForEvent('333'); if(request===generation.current){setScramble(alg.toString());setScrambleStatus('ready');} } catch(e){console.error('Scramble generation failed:',e);if(request===generation.current)setScrambleStatus('error');}},[]);
 useEffect(()=>{nextScramble();return()=>{generation.current++;clearTimeout(timer.current);cancelAnimationFrame(frame.current);clearTimeout(toastTimer.current)}},[nextScramble]);
 const updateSession=useCallback((fn)=>setData(d=>({...d,sessions:d.sessions.map(s=>s.id===d.active?fn(s):s)})),[]);
 const addSolve=useCallback((ms)=>{updateSession(s=>({...s,solves:[...s.solves,{id:id(),ms,penalty:'OK',scramble,created:Date.now()}]}));nextScramble()},[updateSession,scramble,nextScramble]);
 const changeState=s=>{stateRef.current=s;setTimerState(s)};
 const reset=()=>{clearTimeout(timer.current);changeState('idle')};
 const begin=()=>{if(stateRef.current!=='idle'||view!=='timer'||modal)return;if(scrambleStatus!=='ready'){toast('Wait for a scramble before starting');return}changeState('holding');timer.current=setTimeout(()=>changeState('ready'),400)};
 const release=()=>{if(stateRef.current==='holding'){reset();return}if(stateRef.current!=='ready')return;changeState('running');start.current=performance.now();const tick=()=>{setElapsed(performance.now()-start.current);frame.current=requestAnimationFrame(tick)};tick()};
 const stop=()=>{if(stateRef.current!=='running')return;const ms=Math.round(performance.now()-start.current);cancelAnimationFrame(frame.current);setElapsed(ms);changeState('idle');addSolve(ms)};
 useEffect(()=>{
  const down=e=>{if(e.repeat)return;if(stateRef.current==='running'){e.preventDefault();stop();return}if(modal||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.code==='Space'&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();begin()}};
  const up=e=>{if(e.code==='Space'&&['holding','ready'].includes(stateRef.current)&&!timerPointer.current){e.preventDefault();release()}};
  const pointerDown=e=>{if(!e.isPrimary||e.button!==0)return;const target=e.target instanceof Element?e.target:null;if(stateRef.current==='running'){if(target?.closest('.timer-fullscreen')){e.preventDefault();stop()}return}if(stateRef.current!=='idle'||!target?.closest('#timer-view')||target.closest('button,a,input,select,textarea,label,summary,dialog,[role="button"],[contenteditable]:not([contenteditable="false"]),.solves-panel'))return;begin();if(stateRef.current==='holding')timerPointer.current={id:e.pointerId,x:e.clientX,y:e.clientY}};
  const pointerMove=e=>{const p=timerPointer.current;if(p&&p.id===e.pointerId&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>12){timerPointer.current=null;reset()}};
  const pointerUp=e=>{if(timerPointer.current?.id!==e.pointerId)return;timerPointer.current=null;release()};
  const pointerCancel=e=>{if(timerPointer.current?.id!==e.pointerId)return;timerPointer.current=null;reset()};
  const blur=()=>{timerPointer.current=null;if(['holding','ready'].includes(stateRef.current))reset()};
  window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('pointerdown',pointerDown);window.addEventListener('pointermove',pointerMove);window.addEventListener('pointerup',pointerUp);window.addEventListener('pointercancel',pointerCancel);window.addEventListener('blur',blur);
  return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('pointerdown',pointerDown);window.removeEventListener('pointermove',pointerMove);window.removeEventListener('pointerup',pointerUp);window.removeEventListener('pointercancel',pointerCancel);window.removeEventListener('blur',blur)}
 },[modal,view,scrambleStatus,addSolve]);
 useEffect(()=>{if(timerState!=='running')return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[timerState]);
 const openSession=s=>{setInput(s?.name||'');setModal({type:'session',session:s})};
 const saveSession=e=>{e.preventDefault();const name=input.trim();if(!name)return;if(modal.session)setData(d=>({...d,sessions:d.sessions.map(s=>s.id===modal.session.id?{...s,name}:s)}));else {const s={id:id(),name,created:Date.now(),solves:[]};setData(d=>({...d,sessions:[...d.sessions,s],active:s.id}))}setModal(null)};
 const selectedSolve=modal?.type==='solve'?solves.find(s=>s.id===modal.id):null;
 const penalty=p=>updateSession(s=>({...s,solves:s.solves.map(x=>x.id===modal.id?{...x,penalty:p}:x)}));
 const exportData=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='rubik-timer-backup.json';a.click();URL.revokeObjectURL(a.href)};
 const importData=async e=>{const file=e.target.files[0];if(!file)return;try{const d=JSON.parse(await file.text());if(!Array.isArray(d.sessions)||!d.sessions.length||!d.sessions.every(s=>typeof s.id==='string'&&typeof s.name==='string'&&Array.isArray(s.solves)&&s.solves.every(x=>typeof x.id==='string'&&Number.isFinite(x.ms)&&x.ms>=0&&['OK','+2','DNF'].includes(x.penalty))))throw Error();if(confirm('Replace all current sessions with this backup?')){if(!d.sessions.some(s=>s.id===d.active))d.active=d.sessions[0].id;setData(d);toast('Backup imported')}}catch{toast('Invalid Rubik Timer backup')}e.target.value=''};
 return <><div className="app"><aside className="sidebar"><div className="brand"><img className="brand-logo" src={logo} alt=""/><span>Rubik <span className="brand-dot">Timer</span></span></div><div className="nav-label">WORKSPACE</div><button className={'nav '+(view==='timer'?'active':'')} onClick={e=>{setView('timer');if(e.detail>0)e.currentTarget.blur()}}><span>◷</span> Timer <b>⌘</b></button><button className={'nav '+(view==='sessions'?'active':'')} onClick={()=>setView('sessions')}><span>▤</span> Sessions <b>{data.sessions.length}</b></button><button className={'nav '+(view==='cube'?'active':'')} onClick={()=>setView('cube')}><span>⬡</span> 3D Cube</button><div className="side-bottom"><div className="side-card"><span className="side-card-icon">✳</span><strong>Find your rhythm.</strong><p>Every solve is a step forward.</p></div><div className="local-note"><span className="online-dot"/> Saved on this device</div></div></aside><main><header><div className="breadcrumb">WORKSPACE <span>/</span> <strong>{view.toUpperCase()}</strong></div><BackupMenu onImport={importData} onExport={exportData}/></header>
 {view==='cube'?<CubeExplorer scramble={scramble}/>:view==='timer'?<section id="timer-view" className="view"><div className="page-heading"><div><div className="eyebrow"><span/> READY TO PRACTICE</div><h1>Let's get solving<span>.</span></h1><p>One solve at a time, you're getting better.</p></div><button className="secondary" onClick={()=>setView('sessions')}>▤ &nbsp; Manage sessions</button></div><div className="workspace"><div className="main-column"><div className="scramble-card"><div className="card-top"><div><span className="section-label">SCRAMBLE</span><span className="event-pill">3 × 3 × 3</span></div><button className="text-button" onClick={()=>stateRef.current==='idle'?nextScramble():toast('Finish the current solve first')}>↻ <span>New scramble</span></button></div><div className="scramble">{scrambleStatus==='ready'?scramble:scrambleStatus==='loading'?'Generating random-state scramble…':'Could not generate a scramble. Select New scramble to retry.'}</div><div className="scramble-footer"><span>3×3 RANDOM-STATE SCRAMBLE</span><button className="copy-button" onClick={async()=>{try{if(!scramble)throw Error();await navigator.clipboard.writeText(scramble);toast('Scramble copied')}catch{toast('Could not copy scramble')}}}>⧉ &nbsp; Copy</button></div></div><div className="timer-card"><div className="timer-top"><span><i/> READY WHEN YOU ARE</span><button className="text-button" onClick={()=>{setInput('');setModal({type:'manual'})}}>＋ Add time</button></div><div className="timer-center"><div className={'timer '+timerState}>{format(elapsed)}</div><div className="timer-hint">{timerState==='holding'?'Keep holding…':timerState==='ready'?'Release to start':timerState==='running'?'Tap anywhere or press any key to stop':<><span className="timer-hint-keyboard"><kbd>SPACE</kbd> hold, then release to start</span><span className="timer-hint-touch">Hold anywhere, then release to start</span></>}</div></div><div className="timer-bottom"><span>FOCUS ON THE FLOW</span><span>✳</span></div></div><div className="stats">{[['SESSION BEST',valid.length?format(Math.min(...valid)):'—','Your fastest solve'],['AVERAGE OF 5',average(solves,5),'Last 5 solves'],['AVERAGE OF 12',average(solves,12),'Last 12 solves']].map(([label,v,sub])=><div className="stat" key={label}><span>{label}<i>↗</i></span><strong>{v}</strong><small>{sub}</small></div>)}</div></div><div className="solves-panel"><div className="solves-header"><div><span className="section-label">CURRENT SESSION</span><select aria-label="Current session" value={data.active} onChange={e=>setData(d=>({...d,active:e.target.value}))}>{data.sessions.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div><button className="add-square" title="New session" onClick={()=>openSession()}>＋</button></div><div className="solves-summary"><div><strong>{solves.length}</strong><span>SOLVES</span></div><div><strong>{valid.length?format(valid.reduce((a,b)=>a+b,0)/valid.length):'—'}</strong><span>MEAN</span></div><div><strong>{solves.length?display(solves.at(-1)):'—'}</strong><span>LATEST</span></div></div><div className="list-heading"><span>RECENT SOLVES</span><span>TIME</span></div><div className="solve-list">{solves.length?[...solves].map((s,i)=><div className="solve-row" key={s.id}><span className="index">{String(i+1).padStart(2,'0')}</span><button onClick={()=>setModal({type:'solve',id:s.id})}>{display(s)} &nbsp; ›</button></div>).reverse():<div className="empty"><span className="empty-icon">◷</span>No solves yet.<br/>Your first one is waiting for you.</div>}</div><div className="panel-footer">Your progress, all in one place <span>↗</span></div></div></div><footer><span>MADE FOR THE LOVE OF THE SOLVE</span></footer></section>:<section id="sessions-view" className="view"><div className="page-heading"><div><div className="eyebrow"><span/> YOUR PROGRESS, ORGANIZED</div><h1>My sessions<span>.</span></h1><p>Give your practice a place to live.</p></div><button className="primary" onClick={()=>openSession()}>＋ &nbsp; New session</button></div><div className="session-toolbar"><div><strong>All sessions</strong><span>{data.sessions.length} total</span></div><input placeholder="Search sessions..." aria-label="Search sessions" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="sessions-list">{data.sessions.filter(s=>s.name.toLowerCase().includes(search.toLowerCase())).map(s=>{const v=s.solves.map(value).filter(Number.isFinite);return <div className="session-row" key={s.id}><div className="session-symbol">◈</div><div className="session-info"><strong>{s.name} {s.id===data.active&&<span style={{color:'#91b978'}}>· Active</span>}</strong><small>3 × 3 × 3 &nbsp; · &nbsp; Created {new Date(s.created).toLocaleDateString()}</small></div><div className="session-meta"><strong>{s.solves.length}</strong>solves</div><div className="session-meta"><strong>{v.length?format(Math.min(...v)):'—'}</strong>best</div><div className="row-actions"><button onClick={()=>{setData(d=>({...d,active:s.id}));setView('timer')}}>Open</button><button onClick={()=>openSession(s)}>Rename</button><button className="danger" onClick={()=>{if(data.sessions.length===1){toast('Keep at least one session');return}if(confirm(`Delete “${s.name}” and its ${s.solves.length} solves?`))setData(d=>({...d,sessions:d.sessions.filter(x=>x.id!==s.id),active:d.active===s.id?d.sessions.find(x=>x.id!==s.id).id:d.active}))}}>Delete</button></div></div>})}</div></section>}</main></div>
 {['holding','ready'].includes(timerState)&&<div className={'timer-arming '+timerState} role="status">{timerState==='holding'?'Keep holding…':'Release to start'}</div>}
 {timerState==='running'&&<div className="timer-fullscreen" role="timer" aria-live="off"><div className="timer-fullscreen-value">{format(elapsed)}</div><p>Tap anywhere or press any key to stop</p></div>}
 <dialog ref={dialog} onCancel={()=>setModal(null)}><form onSubmit={e=>{if(modal?.type==='session')return saveSession(e);e.preventDefault();if(modal?.type==='manual'){const n=Number(input);if(!Number.isFinite(n)||n<=0)return;addSolve(Math.round(n*1000))}setModal(null)}}><div className="dialog-top"><div><span className="section-label">{modal?.type==='solve'?'SOLVE DETAILS':modal?.type==='manual'?'MANUAL ENTRY':'SESSION'}</span><h2>{modal?.type==='solve'&&selectedSolve?display(selectedSolve):modal?.type==='manual'?'Add a solve':modal?.session?'Rename session':'Create a session'}</h2></div><button type="button" className="close" onClick={()=>setModal(null)} aria-label="Close">×</button></div>{modal?.type==='session'?<><label className="field-label" htmlFor="dialog-input">SESSION NAME</label><input id="dialog-input" className="field" autoFocus maxLength="60" value={input} onChange={e=>setInput(e.target.value)} placeholder="e.g. Morning practice"/></>:modal?.type==='manual'?<><label className="field-label" htmlFor="dialog-input">TIME IN SECONDS</label><input id="dialog-input" className="field" autoFocus type="number" min="0.01" step="0.01" value={input} onChange={e=>setInput(e.target.value)} placeholder="e.g. 18.42"/></>:selectedSolve&&<><div className="detail">{new Date(selectedSolve.created).toLocaleString()}<br/><br/><strong>Scramble</strong><br/>{selectedSolve.scramble||'Not recorded'}</div><div className="penalties">{['OK','+2','DNF'].map(p=><button type="button" key={p} className={selectedSolve.penalty===p?'selected':''} onClick={()=>penalty(p)}>{p}</button>)}<button type="button" className="danger" onClick={()=>{if(confirm('Delete this solve?')){updateSession(s=>({...s,solves:s.solves.filter(x=>x.id!==modal.id)}));setModal(null)}}}>Delete solve</button></div></>}<div className="dialog-actions"><button type="button" className="secondary" onClick={()=>setModal(null)}>Cancel</button><button className="primary">{modal?.type==='solve'?'Done':modal?.type==='manual'?'Add solve':modal?.session?'Save changes':'Create session'}</button></div></form></dialog><div id="toast" role="status" className={message?'show':''}>{message}</div></>;
}

createRoot(document.getElementById('root')).render(<App/>);
