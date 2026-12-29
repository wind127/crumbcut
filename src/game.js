'use strict';
(()=>{
const $=id=>document.getElementById(id),cv=$('table'),c=cv.getContext('2d'),nav=$('controls'),panel=$('panel'),read=$('read');
const {tau,ink,paper,red,gold,teal,rng,shape,rect,dot,line,label,spark,heart,paw,title,gingham,blossom,table,plate,cat,food}=Art;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)), ease=a=>1-(1-clamp(a,0,1))**3;
const store=(k,v)=>{try{if(v!==undefined)localStorage.setItem('cc1.'+k,JSON.stringify(v));return JSON.parse(localStorage.getItem('cc1.'+k))}catch{return null}};
const params=new URLSearchParams(location.search);
let en=params.has('lang')?params.get('lang')==='en':store('english')??!/^zh/i.test(navigator.language);
const t=(zh,eng)=>en?eng:zh;
let audio,on=store('sound')??true;
function ping(freq,dt=0,dur=.13,amp=.075,ratio=1.2){
 if(!on||!window.AudioContext)return;
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
 const a=audio.currentTime+dt,o=audio.createOscillator(),g=audio.createGain();
 o.type='sine';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*ratio,a+dur);g.gain.setValueAtTime(.00001,a);g.gain.exponentialRampToValueAtTime(amp,a+.012);g.gain.exponentialRampToValueAtTime(.00001,a+dur);o.connect(g);g.connect(audio.destination);o.start(a);o.stop(a+dur+.01);
 }catch{}
}
function chime(win){[523,659,784,1046].slice(0,win?4:2).forEach((f,i)=>ping(f,.13+i*.075,.29,.08,1.01))}
const now=()=>performance.now()/1000, motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const today=()=>{const d=new Date();return [d.getFullYear()%100,d.getMonth()+1,d.getDate()].map(n=>('0'+n).slice(-2)).join('')};
const fresh=()=>Math.floor(Math.random()*36**6).toString(36).toUpperCase().padStart(6,'0');
const hash=s=>{let h=2166136261;for(let x of s)h=Math.imul(h^x.charCodeAt(0),16777619);return h>>>0};
const N=840;
function surface(w,h=w,read=false){let a=document.createElement('canvas');a.width=w;a.height=h;return [a,a.getContext('2d',{willReadFrequently:read})]}
const [pastry,p]=surface(N,N,true),[background,bg]=surface(1);
let W,H,L,dpi,buttons=[],play,round,code,history,stage,aim,pointer,cut,particles=[],ids,entered,life,mode,goal,perfection,seed,noticeId,keyAim,bounds,hoverId=null,activeId=null;
const dirty=()=>{lastFrame=-1};
function toast(msg){$('notice').textContent=msg;$('notice').hidden=false;clearTimeout(noticeId);noticeId=setTimeout(()=>$('notice').hidden=true,2100);read.textContent=msg}
function say(msg){read.textContent=msg}
const display=v=>v.toFixed(2);
function bestScore(mode){
 const n=store(mode);
 if(!Number.isFinite(n)||n<0)return 0;
 return (mode==='five'?n<=100:Number.isSafeInteger(n))?n:0;
}
const score=()=>history.reduce((a,h)=>a+h.points,0)/Math.max(1,history.length);
const desc=()=>mode==='endless'?t('无尽模式','Endless'):code===today()?t('今日挑战','Daily split'):t('同题挑战','Challenge');
const tolerance=()=>Math.max(1.5,10-Math.floor(round/2)*.85);
const norm=(x,y)=>({x:(x-bounds.left-L.x)/L.food,y:(y-bounds.top-L.y)/L.food});
function start(k,m='five',target=null){
 if(panel.open)panel.close();code=k;history=[];life=3;mode=m;round=0;goal=target;perfection=false;
 const random=rng(hash(code));let a=[1,2,3,4,5];for(let i=4;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 ids=[0,...a];prep()
}
function prep(){
 stage='ready';cut=aim=keyAim=pointer=null;particles=[];seed=hash(code+'_'+round);const rd=rng(seed);
 const id=ids[round%6],angle=(rd()-.5)*(round===0?.63:2.6);
 p.setTransform(1,0,0,1,0,0);p.clearRect(0,0,N,N);p.lineJoin='round';p.lineCap='round';
 const group=round>=4 && (round===4||round%3===0);
 if(group){
  const a=rd()*tau;p.save();p.translate(N/2,N/2);p.rotate(a);
  food(p,id,-N*.188,0,N*.295,angle-a,seed);food(p,ids[(round+1)%6],N*.267,N*.02,N*.207,-angle-a,seed+8);p.restore()
 }else food(p,id,N/2,N/2,N/2,angle,seed);
 const raw=p.getImageData(0,0,N,N).data,rows=[];
 let area=0;
 for(let y=0;y<N;y++){
  let spans=[],prev=-1;
  for(let x=0;x<N;x++){
   if(raw[(y*N+x)*4+3]>127){area++;if(prev<0)prev=x}
   else if(prev>=0){spans.push(prev,x);prev=-1}
  }
  if(prev>=0)spans.push(prev,N);rows.push(spans)
 }
 play={rows,area,id,group,angle};entered=now();sync();say(instruction())
}
function direction(a,b){
 let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<.055)return null;
 let nx=dy/d,ny=-dx/d;if(nx<0||(nx===0&&ny<0)){nx=-nx;ny=-ny}
 return {nx,ny,k:nx*a.x+ny*a.y}
}
function measure({nx,ny,k}){
 let left=0;
 for(let y=0;y<N;y++){
 const r=play.rows[y];if(!r.length)continue;
 const val=k*N/2-ny*(y+.5-N/2);
 const x=nx<1e-9?(val>=0?N:0):clamp(Math.ceil(N/2+val/nx-.5),0,N);
 for(let j=0;j<r.length;j+=2)left+=Math.max(0,Math.min(x,r[j+1])-r[j])
 }
 return left/play.area
}
function submit(dir){
 if(stage!=='ready'||!dir)return;const v=measure(dir);aim=pointer=keyAim=null;
 if(v<=0||v>=1){toast(t('要划过点心哦，再试一次','Swipe across the food. Try again.'));return}
 const bp=Math.round(v*10000),err=Math.abs(bp-5000)/100;
 const won=mode==='endless'?err<=tolerance():err<=1;
 if(!won&&mode==='endless')life--;
 cut={...dir,time:now(),bp,err,points:Math.min(bp,10000-bp)/50,won,food:play.id,group:play.group};
 history.push(cut);stage='cut';
 const rd=rng(seed);particles=Array.from({length:won?55:21},(_,i)=>{
  const a=rd()*tau,l=.44+rd()*.95;
  return {dx:Math.sin(a)*l,dy:Math.cos(a)*l-1,l:rd()*.7+.55,r:rd()*.015+.007,col:(won?[red,teal,gold,'#fcc184','#fff']:['#9c4e21','#fbb44a','#ffd286'])[i%(won?5:3)]}
 });
 ping(290,0,.09,.1,.23);if(err<=3)chime(won);else ping(420,.13,.27,.06,.6);
 if(finished()){
  const value=mode==='five'?+display(score()):history.length-3;
  const prev=bestScore(mode);perfection=value>prev;
  if(perfection)store(mode,value)
 }
 say(resultText()+' '+nextText());sync()
}
const finished=()=>mode==='five'?history.length===5:life===0;
const nextText=()=>finished()?t('查看战绩','See results'):t('下一盘','Next plate');
function advance(){
 if(stage!=='cut'||now()-cut.time<.34)return;
 ping(660,0,.09);
 if(finished()){results();return}
 round++;prep()
}
function resultText(){
 const h=cut,e=h.err;
 if(mode==='endless'&&!h.won)return t('偏了 '+display(e)+'%，掉一颗心','Off by '+display(e)+'%. One heart lost!');
 return e===0?t('正好对半！','An exact split!'):e<=.25?t('神仙眼力！','Unbelievable!'):e<=1?t('近乎完美！','Purrfect!'):e<=3?t('差一点点！','So close!'):e<7?t('还挺公平','Pretty fair'):t('有点偏心哦','Playing favourites?')
}
function instruction(){
 if(mode==='endless')return t('每只猫要分到至少 '+(50-tolerance()).toFixed(2)+'%','Give each cat at least '+(50-tolerance()).toFixed(2)+'%');
 if(play.group)return t('两块一起分，总面积各一半','Halve the total area of both snacks');
 return t('划一笔，给两只猫平分点心','Swipe to split the snack equally')
}
function layout(){
 bounds=cv.getBoundingClientRect();W=bounds.width;H=bounds.height;if(!W||!H)return;
 const portrait=W/H<.995;
 const s=portrait?Math.min(W/420,H/750):Math.min(W/1050,H/810);
 const x=W/2,y=portrait?H/2+85*s:H/2+16*s;
 const r=s*(portrait?186:255),sy=portrait?Math.min(H*.5-138*s,H*.5-120*s):y;
 L={x,y,r,food:r*.778,s,portrait,top:portrait?Math.max(39*s,H*.5-339*s):y-363*s,sy,bottom:y+r+(portrait?56:65)*s};
 dpi=Math.min(2.5,devicePixelRatio||1,3000/Math.max(W,H));
 setSize(cv,c);setSize(background,bg);table(bg,W,H,r,x,y,portrait);plate(bg,x,y,r);
 aim=keyAim=pointer=null;sync()
}
function setSize(a,ctx){a.width=Math.round(W*dpi);a.height=Math.round(H*dpi);ctx.setTransform(dpi,0,0,dpi,0,0);ctx.lineJoin='round';ctx.lineCap='round'}
function action(type){
 if(type==='next'){advance();return}
 if(type==='lang'){
  en=!en;store('english',en);
  // An explicit link language takes precedence over local storage on reload.
  if(params.has('lang')){
   try{
    const url=new URL(location.href);
    url.searchParams.set('lang',en?'en':'zh');
    window.history.replaceState(window.history.state,'',url);
   }catch{} // Restricted embeds can still switch for the current game.
  }
  sync()
 }
 if(type==='sound'){on=!on;store('sound',on);sync()}
 if(type==='menu')menu();
 if(type==='help')help();
 ping(510)
}
function sync(){
 if(!L||!play)return;
 document.documentElement.lang=en?'en':'zh-CN';document.title=t('分你一半 · Crumb Cut','Crumb Cut');cv.setAttribute('aria-label',instruction());
 const {s,x,top,bottom,portrait:m}=L;
 const b=(m?41:52)*s,u=m?26*s:Math.max(39*s,Math.min(65*s,W*.04)),v=m?37*s:53*s;
 const list=[['menu',m?u:Math.max(72*s,u+40*s),v,m?b:126*s,b,t('挑战菜单','Play')],['sound',W-u,v,b,b,on?t('静音','Mute'):t('开启声音','Sound on')],['help',W-u-b*1.25,v,b,b,t('玩法','Help')],['lang',m?u+b*1.25:W-u-b*2.5,v,b,b,t('English','中文')]];
 if(stage==='cut')list.push(['next',x,bottom+10*s,(m?192:214)*s,(m?52:57)*s,nextText()]);
 buttons=list;nav.replaceChildren();
 if(!list.some(([k])=>k===hoverId))hoverId=null;
 if(!list.some(([k])=>k===activeId))activeId=null;
 for(const [k,x0,y0,w,h,a]of list){
  const el=document.createElement('button');el.className='hot';el.id=k;el.title=a;el.setAttribute('aria-label',a);
  el.style.cssText='left:'+(x0-w/2)+'px;top:'+(y0-h/2)+'px;width:'+w+'px;height:'+h+'px';
  el.onpointerenter=()=>{hoverId=k;dirty()};
  el.onpointerleave=()=>{if(hoverId===k)hoverId=null;if(activeId===k)activeId=null;dirty()};
  el.onpointerdown=()=>{activeId=k;dirty()};
  el.onpointerup=el.onpointercancel=()=>{if(activeId===k){activeId=null;dirty()}};
  el.onblur=()=>{if(hoverId===k)hoverId=null;if(activeId===k)activeId=null;dirty()};
  el.onclick=()=>{activeId=null;dirty();action(k)};nav.appendChild(el)
 }
 dirty()
}
function button([k,x,y,w,h,title]){
 const s=h/50,isHot=hoverId===k,isDown=activeId===k,dy=isDown?2.8:(isHot&&motion?-1:0);
 c.save();c.translate(x,y);c.scale(s,s);const u=w/s;
 rect(c,-u/2,-21,u,49,25,ink,ink,2.5);
 c.translate(0,dy);
 const fill=k==='next'?(isHot?'#f4614f':red):(isHot?'#fffdf6':paper);
 rect(c,-u/2,-25,u,49,25,fill,ink,2.7);
 c.save();c.beginPath();c.roundRect(-u/2+2,-23,u-4,45,23);c.clip();
 rect(c,-u/2+4,-23,u-8,12,10,k==='next'?'#ffffff38':'#ffffff96');
 c.restore();
 if(k==='menu'){
  const off=u>60?-u/2+26:0;for(let j=-1;j<=1;j++)line(c,off-9,j*6.6,off+9,j*6.6,ink,3.2);if(u>60)label(c,t('挑战','Play'),15,0,19);
 }else if(k==='sound'){
  c.beginPath();c.moveTo(-12,-5);c.lineTo(-6,-5);c.lineTo(1,-11);c.lineTo(1,10);c.lineTo(-6,5);c.lineTo(-12,5);c.closePath();shape(c,ink,ink,2);
  if(on){for(const r of [8,13]){c.beginPath();c.arc(0,0,r,-.74,.74);shape(c,null,ink,2.5)}}
  else {line(c,5,-4,13,4,ink,2.8);line(c,5,4,13,-4,ink,2.8)}
 }else if(k==='next'){
  label(c,title,0,1.4,21,'#9d2d20');label(c,title,0,-0.2,21,'#fffdf6')
 }else label(c,k==='lang'?t('EN','中'):'?',0,0,k==='lang'?18:26);
 c.restore()
}
function progress(ti){
 const {x,y,r,portrait:m,s,top}=L;
 const pos=m?top+60*s:top+73*s;
 c.save();c.translate(x,pos);c.scale(s,s);
 const full=mode==='five',w=full?252:212;
 rect(c,-w/2,-16,w,36,18,'#2c5b5526');rect(c,-w/2,-20,w,36,18,paper,ink,2.3);
 rect(c,-w/2+5,-18,w-10,9,6,'#ffffff8c');
 if(full){
 label(c,en?'Plate '+(round+1)+' / 5':'第 '+(round+1)+' / 5 盘',-66,-1,16.5);
 for(let j=0;j<5;j++){
  const xx=4+j*23.5;
  if(j===round&&motion){const p=.5+.5*Math.sin(ti*3.5);dot(c,xx,-2,10.2+p*1.4,'#ed554328')}
  dot(c,xx,-2,7.6,j<round?teal:j===round?red:'#ede0c7',j<=round?ink:'#bea082',1.8);
  if(j<round){line(c,xx-3,-2,xx,1,paper,1.7);line(c,xx,1,xx+4,-5,paper,1.7)}
  else if(j===round)dot(c,xx-2,-4.2,2.1,'#fff8dc')
 }
 }else{label(c,t('第 '+(round+1)+' 盘','Plate '+(round+1)),-48,-1,16);for(let j=0;j<3;j++)heart(c,24+j*27,-1,20,j<life?red:'#d3c7b4',0)}
 c.restore()
}
function friend(side,time){
 const {x,y,r,portrait:m,s,sy}=L;
 const xx=x+(side?1:-1)*s*(m?115:394),yy=sy-(m?27:9)*s,q=s*(m?.55:1);
 const isCut=stage==='cut',pct=isCut?(side?10000-cut.bp:cut.bp):0;
 const mood=isCut?(cut.err<=1?'perfect':pct>5000?'win':'lose'):(aim||keyAim)?'aim':'idle';
 const jump=motion?(isCut?Math.sin(Math.min(1,(time-cut.time)*2.2)*Math.PI)*(mood==='lose'?-8:19):Math.sin(time*2.2+side)*3):0;
 c.save();c.translate(xx,yy);c.scale(q,q);
 c.beginPath();c.ellipse(0,89,97,16,0,0,tau);shape(c,'#437f7036');
 if(mood==='perfect')rect(c,-89,46,178,99,34,'#ffd85a70');
 rect(c,-83,55,166,87,30,'#7b5544',ink,4);rect(c,-83,52,166,84,29,side?'#dde4ff':'#ffe294',ink,4);
 rect(c,-75,56,150,15,10,'#ffffff66');
 label(c,isCut?(pct/100).toFixed(2)+'%':side?t('芝麻','Sesame'):t('橘子','Ginger'),0,109,isCut?32:27,ink,900,148);
 cat(c,0,-3-jump,111,side,mood,motion?time:1);
 if(!m){
 const word=isCut?(mood==='perfect'?t('刚刚好！','Just right!'):mood==='win'?t('赚到啦！','Yum!'):t('我的呢…','Mine…')):side?t('要公平哦','Be fair!'):t('一猫一半','Half each!');
 const ww=158;const ay=-152+(motion?Math.sin(time*2.3+side)*3:0);
 c.save();c.translate(0,ay);c.rotate(side?.055:-.06);rect(c,-ww/2,-22,ww,50,22,'#2c5b551c');rect(c,-ww/2,-25,ww,50,22,paper,ink,3.3);
 c.beginPath();c.moveTo(-12,23);c.lineTo(2,37);c.lineTo(10,23);shape(c,paper,ink,3.1);line(c,-10,23,8,23,paper,3.5);label(c,word,0,0,22,ink,900,ww-16);c.restore()
 }
 if(mood==='perfect'||mood==='win'||!isCut&&side===0)heart(c,side?95:-97,-89-jump,27,red,side?.25:-.29);
 else spark(c,93,-86,17);
 c.restore()
}
function snack(ti){
 const {x,y,food:r,s}=L;
 const elapsed=motion?ti-entered:2;
 const size=r*(elapsed<.32?(.8+.2*ease(elapsed*4)+.046*Math.sin(Math.PI*elapsed/.32)):1);
 c.save();c.translate(x,y);c.scale(size,size);
 if(!cut){
 c.shadowColor='#73431756';c.shadowBlur=size*.042*dpi;c.shadowOffsetY=size*.044*dpi;c.drawImage(pastry,-1,-1,2,2);
 }else{
 const {nx,ny,k}=cut,a=motion?clamp((ti-cut.time)/.43,0,1):1,f=ease(a);
 const angle=Math.atan2(ny,nx);
 for(const z of [-1,1]){
  c.save();c.translate(z*nx*f*.128,z*ny*f*.128);c.rotate(z*f*.044);c.rotate(angle);
  c.beginPath();c.rect(z===1?k:-2,-2,z===1?2-k:k+2,4);c.clip();c.rotate(-angle);
  c.shadowColor='#82451948';c.shadowBlur=size*.025*dpi;c.shadowOffsetY=size*.04*dpi;c.drawImage(pastry,-1,-1,2,2);c.restore()
 }
 if(motion&&ti-cut.time<.28){
  const g=1-(ti-cut.time)/.28;
  c.save();c.translate(nx*k,ny*k);c.rotate(angle);c.globalAlpha=g*.85;
  line(c,0,-1.05,0,1.05,'#fffdf2',.035*g+.01);c.restore()
 }
 if(motion&&ti-cut.time<1.5){
 for(const it of particles){const k=(ti-cut.time)/it.l;if(k>=1||k<0)continue;c.globalAlpha=1-k*k;dot(c,it.dx*k,it.dy*k+1.29*k*k,it.r,it.col,ink,.003)}
 }
 }
 c.restore()
}
function guideline(dir,alpha=1,hand=null){
 const {x,y,r,food:rr,s}=L,{nx,ny,k}=dir;
 if(Math.abs(k)>1.24)return;
 const l=Math.sqrt(Math.max(0,(r*.96)**2-(k*rr)**2));
 c.save();c.translate(x+nx*k*rr,y+ny*k*rr);c.rotate(Math.atan2(ny,nx));c.globalAlpha=alpha;
 c.setLineDash([r*.048,r*.037]);line(c,0,-l,0,l,'#613829b0',r*.031);line(c,0,-l,0,l,'#fffef6',r*.016);c.setLineDash([]);
 for(const factor of [-1,1])dot(c,0,factor*l,r*.025,red,paper,r*.012);
 if(hand!==null){
 c.translate(0,l*hand);c.rotate(-Math.atan2(ny,nx)-.26);c.scale(s,s);
 c.beginPath();c.moveTo(0,1);c.lineTo(4,37);c.lineTo(12,29);c.lineTo(20,42);c.lineTo(28,37);c.lineTo(20,24);c.lineTo(32,22);c.closePath();shape(c,'#fff',ink,3.5)
 }
 c.restore()
}
function render(ti){
 if(!L)return;const {x,y,r,s,portrait:m,top,bottom}=L;
 c.drawImage(background,0,0,W,H);title(c,x,top,s*(m?(en?.46:.51):1),en);progress(ti);
 friend(0,ti);friend(1,ti);snack(ti);
 if(aim){const d=direction(aim.a,aim.b);if(d)guideline(d);else dot(c,aim.x,aim.y,7*s,red,paper,2*s)}
 else if(keyAim)guideline(keyAim);
 else if(!round&&!cut&&motion){
  const time=(ti-entered)%6.8;if(time>.72&&time<2.65){const f=(time-.72)/1.93;guideline({nx:.878,ny:.479,k:-.046},Math.min(1,Math.sin(f*Math.PI)*2)*.94,ease(f)*1.94-.96)}
 }
 c.save();c.translate(x,bottom);c.scale(s,s);
 if(!cut){
 const msg=instruction(),wide=m?376:504;
 label(c,msg,0,-10,m?22:26.5,ink,900,wide,'#e6f6efdd',6);
 const cap=goal!==null?t('好友的分数 ','Beat ')+display(goal):mode==='endless'?t('偏差超限会失去一颗心','Miss the target and lose a heart'):t('按住拖动，松手切分','Drag to aim, release to cut');
 c.font='800 '+(m?14.5:16)+'px "SF Pro Rounded","Trebuchet MS","PingFang SC","Microsoft YaHei UI",sans-serif';
 const pw=Math.min(wide,c.measureText(cap).width+28),py=m?22:26;
 rect(c,-pw/2,py-14,pw,28,14,'#fffbf0cc','#4b2e2726',1.4);
 label(c,cap,0,py+.5,m?14.5:16,'#24665f',800,pw-16);
 }else{
  const verdict=resultText(),cy=m?-35:-39;
  if(mode==='five'){
   const pts=display(cut.points)+t(' 分',' pts'),fz=m?20:22,pfz=m?16.5:18;
   c.font='900 '+fz+'px "SF Pro Rounded","Trebuchet MS","PingFang SC","Microsoft YaHei UI",sans-serif';
   const vw=Math.min(m?248:320,c.measureText(verdict).width);
   c.font='900 '+pfz+'px "SF Pro Rounded","Trebuchet MS","PingFang SC","Microsoft YaHei UI",sans-serif';
   const bw=c.measureText(pts).width+22,gap=10,tot=vw+gap+bw,sx=-tot/2;
   label(c,verdict,sx+vw/2,cy,fz,ink,900,vw+4,'#e6f6efdd',5.5);
   const bx=sx+vw+gap,pillFill=cut.err<=1?'#ffe58f':paper,pillText=cut.err<=1?ink:red;
   rect(c,bx,cy-13,bw,28,14,'#2c5b5524');
   rect(c,bx,cy-15,bw,28,14,pillFill,ink,2);
   label(c,pts,bx+bw/2,cy-.5,pfz,pillText,900,bw-12);
  }else{
   label(c,verdict,0,cy,m?20:22,cut.won?ink:'#a63024',900,m?398:510,'#e6f6efdd',5.5)
  }
 }
 c.restore();buttons.forEach(button)
}
let lastFrame=-1;
function loop(ms){
 const interval=(aim||keyAim||ms/1000-entered<.5||(cut&&ms/1000-cut.time<1.5))?0:30;
 if(!panel.open&&!document.hidden&&ms-lastFrame>=interval){render(ms/1000);lastFrame=ms}
 requestAnimationFrame(loop)
}
function down(e){
 if(stage!=='ready'||panel.open||!e.isPrimary||e.button!==0||pointer!==null)return;
 const n=norm(e.clientX,e.clientY);if(Math.hypot(n.x,n.y)>1.84)return;
 cv.focus({preventScroll:true});cv.setPointerCapture(e.pointerId);pointer=e.pointerId;keyAim=null;
 aim={a:n,b:n,x:e.clientX-bounds.left,y:e.clientY-bounds.top};ping(420,0,.055,.026)
}
cv.onpointerdown=down;
cv.onpointermove=e=>{if(aim&&pointer===e.pointerId)aim.b=norm(e.clientX,e.clientY)};
cv.onpointerup=e=>{
 if(!aim||e.pointerId!==pointer)return;
 const d=direction(aim.a,norm(e.clientX,e.clientY));pointer=aim=null;
 if(d)submit(d);else toast(t('按住拖出一条线，再松手','Drag a line, then release'))
};
cv.onlostpointercapture=cv.onpointercancel=e=>{if(e.pointerId===pointer)pointer=aim=null};
window.addEventListener('keydown',e=>{
 if(panel.open||e.target.tagName==='BUTTON')return;
 const k=e.key;if(k==='Escape'){aim=pointer=keyAim=null;return}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' '].includes(k))return;
 e.preventDefault();if(e.repeat&&['Enter',' '].includes(k))return;
 if(stage==='cut'){if(k==='Enter'||k===' ')advance();return}
 if(aim)return;
 if((k==='Enter'||k===' ')&&keyAim){submit(keyAim);return}
 const a=(keyAim?.a||0)+(k==='ArrowUp'?.025:k==='ArrowDown'?-.025:0);
 keyAim={a,nx:Math.cos(a),ny:Math.sin(a),k:clamp((keyAim?keyAim.k:-.2)+(k==='ArrowRight'?.008:k==='ArrowLeft'?-.008:0),-.94,.94)}
});

function openPanel(html,kind){
 pointer=aim=keyAim=null;
 panel.innerHTML='<button class="x" id="close" aria-label="'+t('关闭','Close')+'">×</button>'+html;
 panel.dataset.kind=kind;$('close').onclick=()=>panel.close();
 if(!panel.open)panel.showModal();
}
const btn=(id,word,variant='')=>'<button class="btn'+(variant?' '+variant:'')+'" id="'+id+'">'+word+'</button>';
function help(){
 openPanel('<h2>'+t('一猫一半','How to play')+'</h2><ol class="rules"><li><span class="step-num">1</span><span>'+
 t('按住屏幕或鼠标，拖出一条直线。松手后，沿虚线把整盘点心分给两只猫。空白不算面积，最后一盘的两块点心一起算。','Drag to aim a line. Release to split the plate. Only the food counts, even when two snacks share a plate.')+'</span></li><li><span class="step-num">2</span><span>'+
 t('小份的面积百分比乘 2 就是本盘得分。分成 48% 和 52% 能得 96 分。五盘取平均，满分 100。','The smaller percentage counts twice. A 48 / 52 split earns 96 points. Average five plates for a score out of 100.')+'</span></li><li><span class="step-num">3</span><span>'+
 t('在左上角「挑战」里输入朋友的挑战码，或试试只有三颗心的无尽模式。','Open the menu to enter a friend’s six-character code or try Endless with three lives.')+'</span></li></ol><div class="kbd-bar"><kbd>←</kbd><kbd>→</kbd><span>'+
 t('平移','Move')+'</span><kbd>↑</kbd><kbd>↓</kbd><span>'+t('旋转','Rotate')+'</span><kbd>'+t('空格','Space')+'</kbd><span>'+t('切分 / 继续','Split / Next')+'</span></div>'+btn('back',t('知道啦','Got it'),'primary'),'help');
 $('back').onclick=()=>panel.close()
}
function menu(){
 openPanel('<h2>'+t('点心挑战','Play a challenge')+'</h2><div class="ticket"><div class="stat ticket-head"><span class="mode-tag">'+desc()+'</span><b class="code-chip">#'+code+'</b></div><div class="metrics"><div class="metric"><span>'+t('五盘最高分','Best score')+'</span><b>'+display(bestScore('five'))+'</b></div><div class="metric"><span>'+t('无尽过关','Endless wins')+'</span><b>'+bestScore('endless')+'</b></div></div></div>'+
 btn('resume',t('继续本局','Resume'),'primary')+'<div class="line">'+btn('daily',t('今日五盘','Daily five'))+btn('random',t('换一组','Shuffle'))+'</div><div class="line">'+btn('endless',t('无尽模式 · 三颗心','Endless · 3 lives'))+'</div><div class="sep"></div><form id="join"><label class="join-label" for="code">'+t('和朋友比同一组题','Match a friend’s challenge')+'</label><div class="line"><input id="code" required maxlength="6" placeholder="'+t('6 位挑战码','Code')+'" autocomplete="off" autocapitalize="characters">'+btn('start',t('开始','Join'),'teal')+'</div><span class="hint" id="error"></span></form><div class="note">'+t('选择其他挑战会重新开局。最高分仅保存在本机。','Starting a challenge resets this run. Records stay on this device.')+'</div>','menu');
 $('resume').onclick=()=>panel.close();$('daily').onclick=()=>start(today());$('random').onclick=()=>start(fresh());$('endless').onclick=()=>start(fresh(),'endless');
 $('join').onsubmit=e=>{e.preventDefault();let k=$('code').value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(k)){$('error').textContent=t('请输入 6 位数字或英文字母','Enter six letters or digits');return}start(k)}
}
function poster(){
 const [a,q]=surface(900,1120,true);q.lineJoin='round';q.lineCap='round';gingham(q,900,1120,68);
 rect(q,55,63,790,1009,44,'#4a3525',ink,6);rect(q,55,50,790,1009,44,paper,ink,6);
 title(q,450,135,1.41,en);const endless=mode==='endless';
 const best=history.reduce((a,b)=>a.err<=b.err?a:b);
 const value=endless?history.length-3:score();
 cat(q,200,322,110,0,'perfect',1);cat(q,700,322,110,1,'perfect',1);
 label(q,endless?t('无尽过关','Endless wins'):t('五盘平均分','Average score'),450,262,28,'#7a5444',800);
 label(q,endless?String(value):display(value),450,345,84,red,900,256);
 const tier=endless?t('今天也喂饱了猫','Happy cats'):value>=99?t('人形天平','Perfect balance'):value>=96?t('端水大师','Master of halves'):value>=90?t('公平饲养员','Fair feeder'):t('偏心也很可爱','A little lopsided');
 const compare=+display(value);
 const banner=goal===null?tier:t('好友 ','Friend ')+display(goal)+(compare>goal?t('  ·  赢了！','  ·  You win!'):compare===goal?t('  ·  平手','  ·  Tied'):t('  ·  再来！','  ·  Try again!'));
 rect(q,190,432,520,58,29,'#f7edd6','#dfc9a6',2.5);
 label(q,banner,450,462,34,ink,900,490);
 q.setLineDash([10,12]);line(q,107,518,793,518,'#ceb191',3);q.setLineDash([]);
 const recent=history.slice(-5);
 recent.forEach((h,i)=>{
  const yy=570+i*74;
  food(q,h.food,156,yy,30,0,seed);if(h.group)label(q,'+',193,yy,24);
  const left=h.bp/100,splitX=235+385*left/100;
  q.save();q.beginPath();q.roundRect(235,yy-11,385,22,11);q.clip();
  q.fillStyle='#9195cf';q.fillRect(235,yy-11,385,22);
  if(left>0){q.fillStyle='#f69a38';q.fillRect(235,yy-11,385*left/100,22)}
  q.fillStyle='#ffffff42';q.fillRect(235,yy-11,385,7);
  if(left>0&&left<100){q.fillStyle='#fffaf0';q.fillRect(splitX-1.2,yy-11,2.4,22)}
  q.restore();
  rect(q,235,yy-11,385,22,11,null,'#4b2e2736',2);
  line(q,427.5,yy-17,427.5,yy+17,paper,6);
  line(q,427.5,yy-16,427.5,yy+16,ink,3);
  q.save();q.textBaseline='middle';q.textAlign='right';q.fillStyle=ink;
  q.font='800 29px "SF Pro Rounded","Trebuchet MS","PingFang SC","Microsoft YaHei UI",sans-serif';
  q.fillText(display(left)+'%',756,yy);q.restore();
 });
 if(endless&&recent.length<5)label(q,t('三颗心用完啦','Out of lives'),450,842,27,teal);
 label(q,t('橘子分到的面积  ·  最接近一半的一盘 ','Ginger’s share  ·  Closest split ')+display(best.bp/100)+'%',450,923,24,'#6d493c',700,695);
 rect(q,109,961,682,68,29,'#ffe69d',ink,3);
 label(q,endless?t('你能坚持几盘？','Can you last longer?'):t('同题挑战码  ','Play this set  #')+code,450,996,36,ink);
 return a.toDataURL('image/png')
}
function shareText(){
 let msg=mode==='five'?t('《分你一半》五盘平均 '+display(score())+' 分。挑战码 '+code+'，你能分得更公平吗？','Crumb Cut • I scored '+display(score())+'! Can you beat me on set '+code+'?'):t('《分你一半》无尽模式过了 '+(history.length-3)+' 盘！','Crumb Cut • '+(history.length-3)+' wins in Endless!');
 if(/^https?:$/.test(location.protocol)&&window.self===window.top&&!/^(127\.|localhost|0\.0\.0\.0|\[::1\])/.test(location.hostname))
 msg+=' '+location.origin+location.pathname+(mode==='five'?'#'+code+'-'+Math.round(score()*100):'');
 return msg
}
function results(){
 const src=poster();openPanel('<img class="poster" id="card" alt="'+t('挑战战绩卡','Challenge card')+'"><div class="line">'+btn('save',t('保存战绩图','Save card'))+btn('share',t('邀请朋友','Challenge'),'primary')+'</div><div class="line">'+btn('retry',t('同题再来','Replay'),'subtle')+btn('again',t('换一组','Shuffle'),'subtle')+'</div><div id="status" class="note" role="status" style="margin-top:11px">'+(perfection?t('刷新本机纪录！','New personal best!'):t('也可以长按图片保存','You can also hold the image to save it.'))+'</div>','results');
 $('card').src=src;
 if(mode==='five'){
  const local=document.createElement('div');local.className='line';
  local.innerHTML=btn('pass',t('把手机递给朋友 · 挑战 '+display(score())+' 分','Pass & play · Beat '+display(score())),'warm');
  $('status').before(local);$('pass').onclick=()=>start(code,'five',+display(score()))
 }
 $('retry').onclick=()=>start(code,mode,goal);$('again').onclick=()=>start(fresh(),mode);
 $('save').onclick=()=>{const a=document.createElement('a');a.download='CrumbCut-'+code+'.png';a.href=src;a.click();$('status').textContent=t('若未开始下载，可长按或右键保存图片','If needed, hold or right-click to save.')};
 $('share').onclick=async()=>{
 const text=shareText(),el=$('status');
 try{
  if(navigator.share){
   const v={text,title:document.title},bin=atob(src.split(',')[1]),file=new File([Uint8Array.from(bin,a=>a.charCodeAt(0))],'CrumbCut.png',{type:'image/png'});
   if(navigator.canShare?.({files:[file]}))v.files=[file];await navigator.share(v);return
  }
  await navigator.clipboard.writeText(text);el.textContent=t('挑战文案已复制。可另附战绩图。','Challenge copied. Add your scorecard too!')
 }catch(err){if(err.name==='AbortError')return;el.style.userSelect='text';el.textContent=text}
 }
}
panel.addEventListener('close',()=>{cv.focus({preventScroll:true})});
panel.addEventListener('click',e=>{if(e.target===panel){const a=panel.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)panel.close()}});
addEventListener('resize',layout);addEventListener('blur',()=>aim=keyAim=pointer=null);
function init(){const m=location.hash.match(/^#([A-Za-z0-9]{6})(?:-(\d{1,5}))?$/);start(m?m[1].toUpperCase():today(),'five',m?.[2]&&+m[2]<=10000?+m[2]/100:null)}
addEventListener('hashchange',init);layout();init();requestAnimationFrame(loop);
})();

