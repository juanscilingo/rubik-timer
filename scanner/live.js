// Glare can dilute green enough to pass the general white saturation check.
// Require green to stand out from BOTH other channels to exclude cream and cyan.
export function paleGreen([r,g,b]){
 return g>80 && Math.min(r,b)>g*.65 && g-Math.max(r,b)>=g*.18;
}
export function centerColor([r,g,b]) {
 const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
 if(max<55)return null;
 // White plastic often appears cream or bluish under indoor lighting.
 if(paleGreen([r,g,b]))return 'F';
 if(delta<max*.35 && min>80)return 'U';
 if(delta<45)return null;
 let h=max===r?60*((g-b)/delta%6):max===g?60*((b-r)/delta+2):60*((r-g)/delta+4);if(h<0)h+=360;
 if(h<12||h>=345)return 'R';
 if(h>=17&&h<43)return 'L';
 if(h>=47&&h<75)return 'D';
 if(h>=85&&h<165)return 'F';
 if(h>=190&&h<255)return 'B';
 return null;
}
export class StableFace {
 constructor({duration=1400,threshold=24,minFrames=8,maxUnstableFrames=2}={}){Object.assign(this,{duration,threshold,minFrames,maxUnstableFrames});this.reset()}
 reset(){this.frames=[];this.start=0;this.unstableFrames=0;this.progress=0}
 push(samples,expected,now){
  if(samples.length!==9||centerColor(samples[4])!==expected){this.reset();return {progress:0,reason:'center'}}
  const previous=this.frames.at(-1),first=this.frames[0];
  if(previous&&samples.some((rgb,i)=>rgb.some((value,j)=>Math.abs(value-previous[i][j])>this.threshold||Math.abs(value-first[i][j])>this.threshold))){
   if(++this.unstableFrames<=this.maxUnstableFrames)return {progress:this.progress,reason:'movement'};
   this.reset();return {progress:0,reason:'movement'}
  }
  this.unstableFrames=0;
  if(!this.frames.length)this.start=now;
  this.frames.push(samples.map(rgb=>[...rgb]));
  const progress=this.progress=Math.min(1,(now-this.start)/this.duration);
  if(progress<1||this.frames.length<this.minFrames)return {progress};
  const result=samples.map((_,i)=>samples[i].map((__,j)=>{const values=this.frames.map(f=>f[i][j]).sort((a,b)=>a-b);return values[Math.floor(values.length/2)]}));
  this.reset();return {progress:1,samples:result};
 }
}
