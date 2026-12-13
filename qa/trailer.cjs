// Generate a portrait gameplay recording from real pointer gestures on the local build.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const file=path.join(__dirname,'../src/index.html'), dest=path.join(__dirname,'results/分你一半-竖屏实机.mp4');
const ff=process.env.FFMPEG_PATH||'ffmpeg';
const out=path.join(__dirname,'results/trailer-frames');fs.mkdirSync(out,{recursive:true});
const fps=30, intro=36, length=72, hold=114,total=intro+length*5+hold;
const preview=process.argv.includes('--preview'),encode=process.argv.includes('--encode');
const gestures=[[.38,-.02],[-.83,.166],[1.11,-.09],[-.14,.015],[-1.38,-.022]];
const frame = n=>path.join(out,'f'+String(n).padStart(4,'0')+'.jpg');
const write=(filename,url)=>fs.writeFileSync(filename,Buffer.from(url.split(',')[1],'base64'));
const src=pathToFileURL(file).href+'?lang=zh#CC2601';
const results=[];
async function record(){
 const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking','--disable-extensions','--disable-features=Translate']});
 try {
  const page=await browser.newPage({viewport:{width:432,height:768},deviceScaleFactor:2.5,locale:'zh-CN'});
  page.on('pageerror',e=>console.error(e.message));
  const epoch=new Date('2026-12-13T12:01:00+08:00');
  await page.clock.install({time:new Date(epoch.getTime()-2000)});
  await page.clock.pauseAt(epoch);
  await page.goto(src);
  await page.clock.runFor(50);
  await page.evaluate(()=>{
   const base=document.querySelector('#table');
   if(base.width!==1080||base.height!==1920)throw Error('Recording failed to initialize at full HD');
   const screen=document.createElement('canvas');screen.width=1080;screen.height=1920;
   const c=screen.getContext('2d',{alpha:false});
   window.capture=(ptr,hook=false)=>{
    c.drawImage(base,0,0);
    c.save();c.scale(2.5,2.5);
    if(ptr){
     const [x,y,opacity,r]=ptr;
     c.globalAlpha=opacity;
     c.beginPath();c.arc(x,y,r,0,2*Math.PI);
     c.fillStyle='#ffffff80';c.fill();
     c.strokeStyle='#53251794';c.lineWidth=5;c.stroke();
     c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
    }
    if(hook){
     c.globalAlpha=1;
     c.translate(216,208);c.rotate(-.08);
     c.font='900 28px "Microsoft YaHei"'; c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
     for (const [i,str] of ['一刀','平分？'].entries()) {
      const y=-17+i*34;
      c.lineWidth=8;c.strokeStyle='#fff9e6';c.strokeText(str,0,y);
      c.fillStyle=i?'#d43d2c':'#472921';c.fillText(str,0,y);
     }
    }
    c.restore();
    return screen.toDataURL('image/jpeg',.975);
   }
  });
  const take=(ptr,hook=false)=>page.evaluate(([ptr,hook])=>window.capture(ptr,hook),[ptr,hook]);
  const start=Date.now();
  for (let j=0;j<5;j++){
   const [a,k]=gestures[j],co=Math.cos(a),si=Math.sin(a);
   const point=(v,drift=0)=>[216+188*si*v+148*co*(k+drift),471-188*co*v+148*si*(k+drift)];
   let old=0;
   for(let i=0;i<length;i++){
    if(preview&&![10,15,35,38,55,71].includes(i))continue;
    const ms=Math.round((i+1)*1000/fps);
    await page.clock.runFor(ms-old);old=ms;
    let ptr=null;
    if(i>=11&&i<=43){
     const u=Math.max(0,Math.min(1,(i-15)/20)), f=(1-Math.cos(u*Math.PI))*.5;
     const [x,y]=point((.86-1.72*f)*(j%2?1:-1),Math.sin(u*Math.PI)*.085);
     await page.mouse.move(x,y);
     if(i===15)await page.mouse.down();
     if(i===38)await page.mouse.up();
     ptr=[x,y,Math.min(1,(i-10)/5,(44-i)/6),i>37?14+(i-37)*2:14];
    }
    if(i===55){
     const info=await page.locator('#read').textContent();
     results.push(info);
     console.log(j,info,((Date.now()-start)/1000).toFixed(1)+'s');
    }
    const n=intro+j*length+i;
    if(preview){
     if([10,35,55].includes(i))write(path.join(out,'sample'+j+'-'+i+'.jpg'),await take(ptr));
    }else{
     write(frame(n),await take(ptr));
     if(j===4&&i<intro)write(frame(i),await take(ptr,true));
    }
   }
   if(!await page.locator('#next').count())throw Error('No next plate after '+j);
   const box=await page.locator('#next').boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
  }
  await page.clock.runFor(250);
  console.log(await page.locator('#panel').innerText());
  if(await page.locator('.poster').count()){
   await page.evaluate(()=>document.querySelector('.poster').decode());
   const poster=await page.locator('.poster').getAttribute('src');
   if(poster.startsWith('data:'))write(path.join(out,'poster.png'),poster);
   await ending(page);
  } else throw Error('No poster found');
  fs.writeFileSync(path.join(out,'scores.json'),JSON.stringify(results));
 }finally{await browser.close()}
 if(!preview)compile();
}
async function ending(page){
 const png=await page.evaluate(()=>{
  const can=document.createElement('canvas');can.width=1080;can.height=1920;
  const c=can.getContext('2d');Art.gingham(c,1080,1920,84);
  const img=document.querySelector('.poster');
  const scale=Math.min(990/img.naturalWidth,1600/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale,x=(1080-w)*.5,y=(1790-h)*.5;
  c.save();c.shadowColor='#2d4d4640';c.shadowBlur=30;c.shadowOffsetY=14;
  Art.rect(c,x,y,w,h,45,'#fff9e7');c.restore();
  c.save();c.clip();c.drawImage(img,x,y,w,h);c.restore();
  Art.label(c,'轮到你了，能超过我吗？',540,y+h+118,65,'#4b2e27',900,960);
  return can.toDataURL('image/jpeg',.98);
 });
 write(path.join(out,'end.jpg'),png);
 if(!preview)for (let i=total-hold;i<total;i++)write(frame(i),png);
}
function compile(){
 const rate=48000, dur=total/fps, mix=new Float32Array(Math.ceil(dur*rate));
 const score=JSON.parse(fs.readFileSync(path.join(out,'scores.json'),'utf8'));
 const sin=Math.sin, tau=Math.PI*2, freq=n=>440*Math.pow(2,(n-69)/12);
 let seed=2350;
 function noise(){seed=(seed*1664525+1013904223)>>>0;return seed/2147483648-1}
 function synth(time,duration,amp,f){
   const start=Math.round(time*rate), n=Math.min(Math.round(duration*rate),mix.length-start);
   for(let i=0;i<n;i++)mix[i+start]+=amp*f(i/rate)*Math.min(1,i/80,(n-i)/320);
 }
 function chime(at,hz,amp=.16,d=.48){
  const w=tau*hz;
  synth(at,d,amp,t=>(sin(w*t)+.32*sin(2.001*w*t)*Math.exp(-17*t)+.1*sin(3.96*w*t))*Math.exp(-6.7*t));
 }
 function mallet(at,note,amp,d=.42){
  const f=tau*freq(note);
  synth(at,d,amp,t=>(sin(f*t)+.23*sin(f*t*2+.1)*Math.exp(-4*t)+.15*sin(3.988*f*t)*Math.exp(-30*t))*Math.exp(-4.1*t/d));
 }
 function pop(at,f0,drop,amp=.14){synth(at,.18,amp,t=>sin(tau*f0*(t+drop*(1-Math.exp(-30*t))/30))*Math.exp(-23*t))}
 function tick(at){let prev=0;synth(at,.138,.032,t=>{const z=noise(),v=z-prev;prev=z;return v*Math.exp(-37*t)})}
 const chords=[
  [41,48,60,65,69,72],[40,47,59,64,67,71],[38,45,60,65,69,74],
  [43,50,59,62,65,69],[41,48,60,65,69,72],[36,43,60,64,67,74],[36,43,60,64,67,72]
 ];
 const lick=[[77,81,79,77,72],[76,79,83,79,74],[77,74,72,69,76],[74,71,67,71,74],[72,77,81,84,83],[84,79,76,79,84]];
 chime(.02,523,.17);chime(.21,659,.17);chime(.41,784,.17);chime(.69,1046,.17);
 pop(.6,250,.7,.1);
 for(let bar=0;bar<7;bar++){
  const start=intro/fps+bar*2.4, [root,fifth,...chord]=chords[bar];
  if(bar===6){
    mallet(start,root,.19,1.2);chord.forEach((n,k)=>chime(start+.068*k,freq(n+12),.1,.92));
    chime(start+.32,1568,.068,.95);break;
  }
  for(let beat=0;beat<8;beat++){
    const at=start+.3*beat;
    if(beat%2===0) synth(at,.21,.128,t=>sin(tau*(52*t+1.38*(1-Math.exp(-46*t))))*Math.exp(-20*t));
    if(beat===2||beat===6){
      synth(at,.13,.038,t=>(noise()+.52*sin(tau*257*t))*Math.exp(-29*t));pop(at,515,.7,.055);
    }
    if(beat%2||beat===0)tick(at);
    if(beat===0||beat===4||beat===7)mallet(at,beat===0?root:fifth,.215,beat===7?.32:.65);
    if(beat===1||beat===3||beat===6)chord.forEach((n,k)=>mallet(at+k*.011,n,.058,.34));
  }
  [0,.31,.77,1.8,2.095].forEach((beat,k)=>mallet(start+beat,lick[bar][k],.124,.53));
  if(bar<5){
    const cut=start+38/fps;
    pop(start+.5,420,.15,.105);
    synth(cut-.089,.20,.044,t=>noise()*sin(Math.PI*t/.20)**3);
    pop(cut,105,2.6,.25);
    const won=/完美|神仙|对半/.test(score[bar]);
    if(/差一点/.test(score[bar])||won){
      [523,659,784,1046].slice(0,won?4:2).forEach((hz,k)=>chime(cut+.13+k*.078,hz,.118));
    }else pop(cut+.13,303,.42,.125);
    pop(start+2.39,660,-.3,.094);
  }
 }
 const pcm=Buffer.alloc(mix.length*2);let power=0,peak=0;
 for(let i=0;i<mix.length;i++){
   const v=.91*Math.tanh(1.88*mix[i])*Math.min(1,(mix.length-i)/(.25*rate));power+=v*v;peak=Math.max(peak,Math.abs(v));
   pcm.writeInt16LE(Math.round(v*32767),i*2);
 }
 console.log('audio RMS',Math.sqrt(power/mix.length),'peak',peak);
 fs.writeFileSync(path.join(out,'sound.pcm'),pcm);
 execFileSync(ff,['-hide_banner','-loglevel','error','-y','-framerate',String(fps),'-i','f%04d.jpg','-f','s16le','-ar',String(rate),'-ac','1','-i','sound.pcm','-t',String(dur),'-c:v','libx264','-threads','5','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-vf','scale=in_range=full:out_range=limited:out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','160k','-movflags','+faststart',dest],{cwd:out,stdio:'inherit'});
}
if(encode) compile();else record().catch(e=>{console.error(e);process.exitCode=1});
