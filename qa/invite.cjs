const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({headless:true,channel:'msedge'});
 try{
  const p=await b.newPage({locale:'zh-CN',viewport:{width:1080,height:1440}});
  await p.goto(pathToFileURL(path.resolve('dist/index.html')).href+'#CC2601-9619');
  const png=await p.evaluate(qr=>{
   const board=document.createElement('canvas');board.width=1080;board.height=1440;const c=board.getContext('2d');
   const {tau,ink,paper,red,gold,teal,rng,shape,rect,dot,line,label,spark,heart,paw,title,gingham,blossom,table,plate,cat,food}=Art;
   c.lineJoin=c.lineCap='round';
   gingham(c,1080,1440,82);
   blossom(c,91,291,1.6,.2);blossom(c,957,996,1.6,.5);blossom(c,1009,954,.94,-.3);blossom(c,133,339,.85,-.2);
   title(c,540,138,1.99,false);
   rect(c,217,265,646,95,48,ink);rect(c,217,258,646,95,48,paper,ink,5);
   label(c,'这一笔，你会从哪儿划？',540,304,49);
   const x=540,y=712,r=318;
   plate(c,x,y,r);
   const hash=s=>{let h=2166136261;for(let x of s)h=Math.imul(h^x.charCodeAt(0),16777619);return h>>>0};
   const sd=hash('CC2601_4'),rd=rng(sd),aa=(rd()-.5)*2.6,rot=rd()*tau,k=r*.778*2;
   c.save();c.translate(x,y);c.rotate(rot);c.shadowColor='#60382544';c.shadowBlur=8;c.shadowOffsetY=9;
   food(c,4,-k*.188,0,k*.295,aa-rot,sd);food(c,1,k*.267,k*.02,k*.207,-aa-rot,sd+8);c.restore();
   for(let j=0;j<2;j++){
    c.save();c.translate(j?905:175,557);c.rotate(j?.25:-.25);cat(c,0,0,167,j,j?'aim':'idle',1);c.restore();
    heart(c,j?957:106,380,50,red,j?.2:-.25);
    spark(c,j?951:129,787,35);spark(c,j?889:191,833,15,paper);
   }
   rect(c,53,1092,974,311,47,ink);rect(c,53,1081,974,310,47,paper,ink,6);
   label(c,'五盘挑战',244,1150,45,ink,900);label(c,'#CC2601',517,1150,45,teal);
   label(c,'能超过 96.19 分吗？',386,1240,63,red,900,620);
   label(c,'扫码挑战同一组点心',383,1330,38,ink);
   const u=6,w=u*qr.length,cx=861,cy=1235;
   rect(c,cx-w/2-20,cy-w/2-20,w+40,w+40,20,'#fff',ink,4);
   c.fillStyle='#261c19';qr.forEach((row,i)=>row.forEach((v,j)=>{if(!v)c.fillRect(cx-w/2+j*u,cy-w/2+i*u,u,u)}));
   return board.toDataURL('image/png');
  },JSON.parse(fs.readFileSync('qa/qr.json')));
  fs.mkdirSync('qa/results',{recursive:true});
  fs.writeFileSync('qa/results/扫码挑战-CC2601.png',Buffer.from(png.split(',')[1],'base64'));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
