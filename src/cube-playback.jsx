import React,{useEffect,useRef,useState} from 'react';

const storageKey='rubik-timer-cube-history-v1';
function loadLog(){
 try{
  const entries=JSON.parse(localStorage.getItem(storageKey));
  if(Array.isArray(entries))return entries.filter(e=>typeof e?.base==='string'&&Array.isArray(e.moves));
 }catch{}
 return [];
}
const position=(entry,count=entry.moves.length)=>[entry.base,...entry.moves.slice(0,count)].join(' ').trim();

export function useCubePlayback(player){
 const [log,setLog]=useState(loadLog),[playback,setPlayback]=useState(null);
 const [speed,setSpeed]=useState(1);
 const active=useRef(null),manual=useRef(null);
 useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify(log))}catch{}},[log]);
 function save(entry){
  setLog(previous=>{
   const next=[entry,...previous.filter(item=>item.id!==entry.id)];
   // Keep scans available even after a long practice session.
   const scans=next.filter(item=>item.scan).slice(0,5);
   return next.filter((item,i)=>i<30||scans.includes(item));
  });
 }
 function checkpoint(base,label,scan=false){
  save({base,label,scan,moves:[],id:cryptoId(),time:Date.now()});
 }
 function attach(cube){
  const model=cube.experimentalModel;
  const onAlg=async({alg})=>{
   if(active.current||!alg.toString())return;
   const base=(await model.setupAlg.get()).alg.toString();
   if(active.current||cube!==player.current)return;
   const moves=alg.toString().split(/\s+/);
   const last=manual.current;
   if(!last||last.base!==base||moves.length<=last.moves.length){
    manual.current={base,label:'Manual turns',id:cryptoId(),time:Date.now()};
   }
   manual.current={...manual.current,moves};
   save(manual.current);
  };
  model.alg.addFreshListener(onAlg);
  return ()=>{
   model.alg.removeFreshListener(onAlg);
   active.current?.detach?.();
   active.current=null;
   cube.pause();
  };
 }
 function restore(base){
  const cube=player.current;
  if(!cube)return;
  active.current?.detach?.();
  active.current=null;
  manual.current=null;
  cube.pause();
  cube.experimentalMovePressInput='basic';
  cube.experimentalSetupAlg=base;
  cube.alg='';
  cube.jumpToStart();
  setPlayback(null);
 }
 async function start(base,alg,label){
  const cube=player.current;
  if(!cube)return;
  restore(base);
  const run={id:cryptoId(),label,base,moves:alg.trim().split(/\s+/),time:Date.now(),index:0,recorded:0};
  active.current=run;
  cube.experimentalMovePressInput='none';
  cube.tempoScale=speed;
  cube.alg=alg;
  cube.jumpToStart();
  const model=cube.experimentalModel;
  const indexer=await model.indexer.get();
  if(active.current!==run)return;
  const times=run.moves.map((_,i)=>indexer.indexToMoveStartTimestamp(i));
  times.push(indexer.algDuration());
  run.times=times;
  function update({timestamp,atEnd}){
   if(active.current!==run)return;
   let index=0;
   while(index<run.moves.length && times[index+1]<=timestamp)index++;
   if(index>run.recorded){
    run.recorded=index;
    save({id:run.id,time:run.time,label,base,moves:run.moves.slice(0,index)});
   }
   if(atEnd){restore(position(run));return}
   if(index!==run.index){
    run.index=index;
    setPlayback({...run});
   }
  }
  run.detach=()=>model.detailedTimelineInfo.removeFreshListener(update);
  model.detailedTimelineInfo.addFreshListener(update);
  setPlayback({...run});
  const stage=cube.closest('.cube-stage');
  if(stage && stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'nearest'});
  cube.play();
 }
 function pause(paused){
  const run=active.current;
  if(!run)return;
  if(paused)player.current.pause();else player.current.play();
  run.paused=paused;
  setPlayback({...run});
 }
 function seek(index){
  const run=active.current;
  if(!run)return;
  pause(true);
  player.current.timestamp=run.times[index];
 }
 function stop(){
  const run=active.current;
  if(run)restore(position(run,run.index));
 }
 function changeSpeed(value){
  setSpeed(value);
  player.current.tempoScale=value;
 }
 return {log,playback,speed,attach,restore,checkpoint,start,pause,stop,seek,changeSpeed};
}

function cryptoId(){return globalThis.crypto?.randomUUID?.()??String(Math.random())}

export function PlaybackBar({controls}){
 const {playback:run,speed,changeSpeed,pause,stop,seek}=controls;
 if(!run)return null;
 const {index,moves,paused}=run;
 return <div className="playback-bar" role="group" aria-label="Animation controls">
  <div className="playback-status"><strong>{run.label}</strong><span>{index+1} / {moves.length} · <b>{moves[index]}</b></span></div>
  <input aria-label="Completed moves" type="range" min="0" max={moves.length} value={index} onChange={e=>seek(Number(e.target.value))}/>
  <div className="transport">
   <button title="Rewind to the start" aria-label="Rewind" onClick={()=>seek(0)}>↤</button>
   <button title="Previous move" aria-label="Previous move" disabled={!index} onClick={()=>seek(index-1)}>◀</button>
   <button className="play-toggle" onClick={()=>pause(!paused)}>{paused?'Resume':'Pause'}</button>
   <button title="Next move" aria-label="Next move" onClick={()=>seek(index+1)}>▶</button>
   <button className="stop-playback" aria-label="Stop animation" title="Stop at the last completed move" onClick={stop}>■ Stop</button>
   <select aria-label="Animation speed" value={speed} onChange={e=>changeSpeed(Number(e.target.value))}>{[0.25,0.5,1,1.5,2,3].map(n=><option key={n} value={n}>{n}×</option>)}</select>
  </div>
 </div>;
}

export function CubeHistory({controls,disabled,onRestore}){
 const {log}=controls;
 const list=useRef(null);
 const [selected,setSelected]=useState('');
 const newest=log[0];
 useEffect(()=>{
  if(list.current)list.current.scrollTop=0;
  setSelected('');
 },[newest]);
 function go(entry,count){
  setSelected(entry.id+'-'+count);
  onRestore(position(entry,count));
 }
 return <aside className="cube-history" aria-label="Cube history">
  <h2>Move history</h2>
  <div className="history-list" ref={list}>
   {!log.length&&<p>Turns and scans will appear here.</p>}
   {log.map(entry=><section key={entry.id}>
    <button className={'history-entry'+(entry.scan?' scan-entry':'')} disabled={disabled}
     aria-current={selected===entry.id+'-0'} onClick={()=>go(entry,0)}
     title={entry.moves.length?'Restore starting position':entry.label}>
     <strong>{entry.scan?'⛶ ':''}{entry.label}</strong>
     <small>{new Date(entry.time).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</small>
    </button>
    {entry.moves.length>0&&<ol reversed>
     {entry.moves.map((move,i)=><li key={i}>
      <button disabled={disabled} aria-current={selected===entry.id+'-'+(i+1)}
       aria-label={'Restore move '+(i+1)+' '+move} onClick={()=>go(entry,i+1)}>
       <span>{i+1}</span><b>{move}</b><span aria-hidden="true">↶</span>
      </button>
     </li>).reverse()}
    </ol>}
   </section>)}
  </div>
 </aside>
}
