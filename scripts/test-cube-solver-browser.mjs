import {mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createServer,preview,loadEnv} from 'vite';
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
page.setDefaultTimeout(5000);
const button=name=>page.getByRole('button',{name});
const checkPosition=async alg=>{
 const actual=await page.locator('twisty-player').evaluate(async p=>(await p.experimentalModel.currentPattern.get()).patternData);
 const expected=kp.defaultPattern().applyAlg(alg);
 if(JSON.stringify(await faceletsFromPattern(new KPattern(kp,actual)))!==JSON.stringify(await faceletsFromPattern(expected)))throw Error('Unexpected cube after '+alg);
};
await button('Reset cube').click();
await button('Apply current scramble').click();
await button('Pause').click();
await page.getByLabel('Animation speed').selectOption('0.5');
await button('Rewind').click();
await button('Next move').click();
await page.waitForFunction(()=>document.querySelector('.playback-bar input').value==='1');
await button('Previous move').click();
await page.waitForFunction(()=>document.querySelector('.playback-bar input').value==='0');
await button('Next move').click();
await button('Stop animation').click();
await checkPosition((await page.locator('.cube-scramble strong').innerText()).split(' ')[0]);
await page.getByRole('tab',{name:'Algorithms'}).click();
await page.getByRole('tab',{name:'Algorithms'}).press('ArrowLeft');
await page.getByRole('tabpanel',{name:'Solver'}).waitFor();
await page.getByRole('tab',{name:'Solver'}).press('ArrowRight');
await button('Play algorithm').click();
await button('Pause').click();
await page.getByLabel('Animation speed').selectOption('3');
await button('Resume').click();
await button('Stop animation').waitFor({state:'detached'});
await checkPosition((await page.locator('.cube-scramble strong').innerText()).split(' ')[0]+" R U R' U'");
const result=await faceletsFromPattern(kp.defaultPattern().applyAlg('F R2'));
await page.route('**/__tempo/scan/start',r=>r.fulfill({json:{}}));
await page.route('**/session**',r=>r.fulfill({json:{token:'a'.repeat(64),setupUrl:'https://example.org/',result}}));
// A local HTTP preview cannot start a new HTTPS phone pairing.
const relay=loadEnv(production?'production':'development',process.cwd()).VITE_SCANNER_RELAY_URL;
if(relay)await page.evaluate(url=>localStorage.setItem('rubik-phone:'+url,JSON.stringify({
 token:'a'.repeat(64),setupUrl:'https://example.org/'
})),relay.replace(/\/$/,''));
await button('Scan with phone').click();
await button('Apply colors').click();
await button('Last scan').waitFor();
await checkPosition('F R2');
await button('Turn U clockwise').click();
await button('Turn D clockwise').click();
await page.getByRole('tab',{name:'History'}).click();
await page.getByRole('heading',{name:'Move history'}).waitFor();
await page.locator('.history-list').getByRole('button',{name:'Restore move 1 U',exact:true}).first().click();
await checkPosition('F R2 U');
await button('Last scan').click();
await checkPosition('F R2');
for(const width of [1600,1366,1200,375]){
 await page.setViewportSize({width,height:width===1366?768:812});
 const cube=await page.locator('.cube-stage').boundingBox();
 const history=await page.locator('.cube-history').boundingBox();
 const turns=await page.locator('.cube-move-grid').boundingBox();
 const canvas=await page.locator('.cube-canvas').boundingBox();
 if(turns.y<canvas.y+canvas.height-1||turns.x+turns.width>cube.x+cube.width+1)throw Error('Turn controls out of place at '+width);
 if(await page.getByRole('tablist').evaluate(el=>el.scrollWidth>el.clientWidth+1))throw Error('Tabs overflow at '+width);
 if(!history.height||!(history.y>=cube.y+cube.height-1 || history.x+history.width<=cube.x+1 || history.x>=cube.x+cube.width-1))throw Error('Move history overlaps cube at '+width);
}
await button('Apply current scramble').click();
await button('Pause').click();
if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Mobile overflow');
await button('Last scan').click();
await checkPosition('F R2');
await page.reload();
await button('3D Cube').click();
await button('Last scan').click();
await checkPosition('F R2');
console.log('Verified playback, history, mock scan restore and mobile layout.');
if(errors.length)throw Error(errors.join('\n'));
}finally{await browser?.close();if(production)await new Promise(resolve=>server.httpServer.close(resolve));else await server.close();try{rmSync(tmp,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}}
