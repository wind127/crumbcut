'use strict';
const {chromium}=require('playwright');
const path=require('node:path');
const fs=require('node:fs/promises');
const root=path.resolve(__dirname,'..');
const out=path.resolve(root,'qa/results/covers');
const frames=[['zh',1920,1080],['zh',1440,1440],['en',630,500],['en',1920,1080],['en',800,1200],['en',800,800]];
async function main(){
 const browser=await chromium.launch({headless:true,channel:'msedge'});
 try{
  const page=await browser.newPage();
  await fs.mkdir(out,{recursive:true});
  for(const file of ['art.js','cats.js','foods.js'])await page.addScriptTag({path:path.join(root,'src',file)});
  const results=await page.evaluate(frames=>{
   const preview=document.createElement('canvas');preview.width=1400;preview.height=930;
   const pc=preview.getContext('2d');
   pc.fillStyle='#222';pc.fillRect(0,0,1400,930);
   const tiles=[[0,0,720],[730,0,405],[730,415,407],[0,415,720],[1147,0,250],[1147,385,250]];
   const urls=frames.map(([lang,width,height],index)=>{
    const en=lang==='en', ratio=width/height,wide=ratio>1.5,tall=ratio<.85,mini=ratio>1.2&&ratio<1.5;
    const W=1000*Math.max(1,ratio),H=W/ratio;
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const c=canvas.getContext('2d',{willReadFrequently:true});
    c.scale(width/W,height/H);c.lineCap=c.lineJoin='round';
    const {rng,dot,shape,spark,heart,cat,title}=Art;
    const rnd=rng(5026);
    const mid=W/2, cy=H*(wide?.64:tall?.699:mini?.674:.684),r=wide?336:tall?390:mini?315:293;
    const bg=c.createRadialGradient(mid,cy,r*.9,mid,H*.5,W*.7);
    bg.addColorStop(0,'#86e6c4');bg.addColorStop(.65,'#47c6bc');bg.addColorStop(1,'#249c9a');c.fillStyle=bg;c.fillRect(0,0,W,H);
    c.save();c.translate(mid,cy);c.rotate(-.11);
    for(let i=-16;i<16;i+=2){c.fillStyle='#fffbe538';c.fillRect(i*84,-1800,84,3600);c.fillRect(-1800,i*84,3600,84)}
    for(let i=0;i<40;i++){
      c.rotate(Math.PI/20);c.beginPath();c.moveTo(0,0);c.lineTo(1350,-26);c.lineTo(1350,26);c.closePath();
      shape(c,'#ffffbb42');
    }
    c.restore();
    const shine=(x,y,size)=>{spark(c,x,y,size,'#fff6a6','#874625');spark(c,x-2,y-3,size*.57,'#fffde0',null)};
    for(let i=0;i<32;i++){
      const u=rnd()*W,v=rnd()*H;
      dot(c,u,v,rnd()*5+2,'#fffbcf98');
    }
    const dx=wide?W*.315:W*(mini?.29:.26),catY=H*(wide?.62:tall?.333:mini?.432:.361),cr=wide?295:mini?240:tall?228:217;
    for(const sign of [-1,1]){
      const left=sign<0, x=mid+sign*dx;
      const angle=sign*-.21;
      c.save();c.translate(x,catY);c.rotate(angle);
      c.shadowColor='#0f5f586f';c.shadowOffsetY=height*.009;
      dot(c,0,0,cr*.56,'#fff2d8');c.shadowColor='transparent';
      cat(c,0,0,cr,left?0:1,left?'perfect':'lose',.41);
      c.restore();
      if(wide){
       heart(c,x+sign*25,catY-cr*1.06,76, left?'#ff6554':'#a9e9ff',-sign*.35);
       shine(x-sign*200,catY-cr*.94,42);
       shine(x+sign*150,catY+cr*.96,33);
      }
    }
    c.save();c.translate(mid,cy);c.scale(r/200,r/200);
    const tex=document.createElement('canvas');tex.width=tex.height=1100;
    const tc=tex.getContext('2d',{willReadFrequently:true});tc.translate(550,550);tc.scale(2.75,2.75);Bakery[0].draw(tc,321);
    const angle=wide?.53:.256;
    tc.save();tc.globalCompositeOperation='source-atop';tc.rotate(angle);
    Art.line(tc,0,-200,0,200,'#ffdf83',15);
    Art.line(tc,0,-200,0,200,'#732e18',8);
    tc.restore();
    for(const sign of [-1,1]){
      c.save();
      c.rotate(angle);c.translate(22*sign,3*sign);c.rotate(sign*.065);
      c.beginPath();c.rect(0,-250,sign*260,500);c.clip();c.rotate(-angle);
      c.shadowColor='#1558447c';c.shadowOffsetY=height*.012;c.shadowBlur=height*.014;
      c.drawImage(tex,-200,-200,400,400);c.restore();
    }
    c.save();c.rotate(angle);
    const tip=wide?201:180;
    c.setLineDash([12,12]);Art.line(c,0,-tip,0,203,'#4f2e24',10);Art.line(c,0,-tip,0,203,'white',6);
    c.restore();
    function chip(x,y,k){
      c.save();c.translate(x,y);c.rotate(rnd()*6);c.scale(k,k);
      c.beginPath();c.moveTo(-8,-1);c.lineTo(-4,-8);c.quadraticCurveTo(5,-9,8,-4);c.lineTo(5,7);c.lineTo(-3,8);c.closePath();
      shape(c,rnd()>.32?'#ffbe50':'#995130','#682d1a',2.5);Art.line(c,-4,-2,-1,-5,'#ffe291',2);c.restore();
    }
    for(const [x,y,k] of [[-203,104,.9],[-232,121,.56],[-210,132,1.42],[-164,153,.46],[-194,173,.82],[196,95,.7],[222,wide?97:74,1.3],[243,wide?102:80,.5],[179,151,1.35], [200,164,.6],[-103,150,.64],[13,-3,.52],[-61,86,.59]])chip(x,y,k);
    shine(212,127,25);shine(-144,168,16);
    if(!wide){
     shine(-231,22,18);shine(-223,146,21);shine(226,20,18);heart(c,-226,68,38,'#ef6556',-.42);
     if(!mini){shine(194,-46,16);chip(165,-59,.62);chip(150,-69,1.13);chip(122,-85,.52)}
     else {chip(123,-75,.76);chip(159,-59,.42);shine(235,-11,11)}
     if(tall){shine(122,-134,20);heart(c,-159,-154,34,'#ef6556',.34);chip(159,-123,.63)}
    }
    else {shine(170,-151,13);chip(145,-138,.83);chip(141,-119,.53);chip(123,-101,1.1)}
    c.restore();
    const scale=wide?(en?2.79:2.62):mini?(en?2.13:2.3):tall?(en?2.11:2.12):(en?1.95:1.76);
    title(c,mid,H*(wide?.154:mini?.12:tall?.10:.116),scale,en);
    const [x,y,w]=tiles[index];pc.drawImage(canvas,x,y,w,w/ratio);
    return canvas.toDataURL('image/jpeg',.975);
   });
   return [...urls,preview.toDataURL('image/png')];
  },frames);
  for(const [i,url] of results.entries()){
    const data=Buffer.from(url.split(',')[1],'base64');
    const dest=i===frames.length?path.join(__dirname,'results/art-covers.png'):path.join(out,'CrumbCut-'+frames[i][0]+'-'+frames[i].slice(1).join('x')+'.jpg');
    if(i<frames.length&&data.length>2e6)throw Error('Image too large: '+dest);
    await fs.writeFile(dest,data);console.log(path.basename(dest),data.length);
  }
 }finally{await browser.close()}
}
main().catch(err=>{console.error(err);process.exitCode=1});
