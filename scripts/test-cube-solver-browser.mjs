import {mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createServer,preview} from 'vite';
import {puzzles} from 'cubing/puzzles';
import {KPattern} from 'cubing/kpuzzle';
import {faceletsFromPattern} from '../src/cube-state.js';
const tmpRoot=resolve('.tmp');mkdirSync(tmpRoot,{recursive:true});const tmp=mkdtempSync(join(tmpRoot,'solver-test-'));process.env.TEMP=tmp;process.env.TMP=tmp;const {chromium}=await import('playwright');
const production=process.env.TEMPO_TEST_PREVIEW==='1';const server=production?await preview({preview:{host:'127.0.0.1',port:0}}):await createServer({server:{host:'127.0.0.1',port:0}});let browser;
try{if(!production)await server.listen();const port=server.httpServer.address().port;browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});const page=await browser.newPage({viewport:{width:1600,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(`http://127.0.0.1:${port}/`,{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'3D Cube'}).click();await page.getByRole('button',{name:'Solve cube',exact:true}).waitFor({state:'visible'});await page.waitForFunction(()=>!Array.from(document.querySelectorAll('button')).find(x=>x.textContent==='Solve cube')?.disabled,{timeout:30000});
const kp=await puzzles['3x3x3'].kpuzzle(),sides=['F','R','B','L'];
for(const [method,stage] of [['cfop','cross'],['cfop','first'],['cfop','f2l'],['cfop','oll'],['cfop','all'],['quick','all']]){
 await page.evaluate(async()=>{const p=document.querySelector('twisty-player');p.pause();p.experimentalSetupAlg="F2 R U2 B' L D2 R2 F";p.alg='';p.jumpToStart();await p.experimentalModel.currentPattern.get()});
 await page.locator('#solve-method').selectOption(method);if(method==='cfop')await page.locator('#solve-stage').selectOption(stage);
 await page.getByRole('button',{name:'Solve cube',exact:true}).click();try{await page.locator('.solve-result').waitFor({timeout:25000})}catch(e){console.log('Solve diagnostics:',await page.locator('.editor-error').allInnerTexts(),errors);throw e}
 const text=await page.locator('.solve-result').innerText();if(!text.includes(':'))throw Error('Unexpected solve result: '+text);
 const data=await page.evaluate(async()=>{const p=document.querySelector('twisty-player');p.pause();p.jumpToEnd();return (await p.experimentalModel.currentPattern.get()).patternData});const pattern=new KPattern(kp,data),faces=await faceletsFromPattern(pattern);
 const cross=[1,3,5,7].every(i=>faces.U[i]==='U')&&sides.every(f=>faces[f][1]===f),first=faces.U.every(v=>v==='U')&&sides.every(f=>faces[f].slice(0,3).every(v=>v===f)),f2l=faces.U.every(v=>v==='U')&&sides.every(f=>faces[f].slice(0,6).every(v=>v===f)),oll=faces.D.every(v=>v==='D'),solved=Object.entries(faces).every(([f,v])=>v.every(x=>x===f));
 if(!cross||(stage==='first'&&!first)||(!['cross','first'].includes(stage)&&!f2l)||(['oll','all'].includes(stage)&&!oll)||(stage==='all'&&!solved))throw Error(`Incorrect ${method} ${stage} outcome`);console.log('Verified in browser:',method,stage);
}
if(errors.length)throw Error(errors.join('\n'));
}finally{await browser?.close();if(production)await new Promise(resolve=>server.httpServer.close(resolve));else await server.close();try{rmSync(tmp,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}}
