import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const tempRoot=resolve('.tmp');mkdirSync(tempRoot,{recursive:true});const tempDir=mkdtempSync(join(tempRoot,'phone-test-'));process.env.TEMP=tempDir;process.env.TMP=tempDir;
const {chromium}=await import('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
try {
 const desktop=await browser.newContext({viewport:{width:1600,height:900}}),page=await desktop.newPage();const errors=[];
 page.on('pageerror',e=>errors.push('Desktop: '+e.message));
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'networkidle'});await page.getByRole('button',{name:'3D Cube'}).click();await page.waitForFunction(()=>!document.querySelector('.algorithm-play')?.disabled);await page.getByRole('button',{name:'Scan with phone'}).click();
 await page.getByRole('img',{name:'QR code to connect your phone'}).waitFor({timeout:100000});await page.locator('.phone-pair summary').click();
 const setupUrl=await page.locator('.pair-url').innerText();
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,permissions:['camera']}),phone=await mobile.newPage();phone.on('pageerror',e=>errors.push('Phone: '+e.message));
 for(let attempt=0;;attempt++){try{await phone.goto(setupUrl,{waitUntil:'networkidle'});break}catch(e){if(attempt===7)throw e;await new Promise(resolve=>setTimeout(resolve,3000))}}
 await phone.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=360;canvas.height=360;const ctx=canvas.getContext('2d');window.__setCameraColor=color=>{ctx.fillStyle=color;ctx.fillRect(0,0,360,360)};window.__setCameraColor('rgb(20,190,55)');const stream=canvas.captureStream(30);navigator.mediaDevices.getUserMedia=async()=>stream});
 await phone.getByRole('button',{name:'Start camera'}).click();
 const sequence=[['red face','rgb(230,20,40)'],['blue face','rgb(30,80,225)'],['orange face','rgb(235,120,25)'],['white face','rgb(245,245,245)'],['yellow face','rgb(235,225,25)']];
 for(const [name,color] of sequence){await phone.locator('#step').getByText(name,{exact:false}).waitFor({timeout:12000});await phone.evaluate(c=>window.__setCameraColor(c),color)}
 await phone.getByRole('heading',{name:'Check your cube.'}).waitFor({timeout:12000});
 await phone.getByRole('button',{name:'Send to computer'}).click();await phone.getByRole('heading',{name:'Sent to Rubik Timer.'}).waitFor();await page.getByRole('heading',{name:'Paint your cube.'}).waitFor({timeout:15000});await page.getByRole('button',{name:'Apply colors'}).click();await page.getByRole('heading',{name:'Make a move.'}).waitFor({timeout:30000});
 if(errors.length)throw Error(errors.join('\n'));
 console.log('Cloudflare pairing, trusted TLS, simulated live camera scan, review, transfer and apply passed.');
} finally {await browser.close();if(dirname(tempDir)===tempRoot)try{rmSync(tempDir,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}}
