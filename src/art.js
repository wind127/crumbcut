'use strict';
const Art=(()=>{
const tau=Math.PI*2,ink='#4b2e27',paper='#fff9e7',red='#ed5543',gold='#ffcc52',teal='#197d7a';
function rng(seed){let v=seed>>>0;return()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}}
function shape(c,fill,stroke,w=2){
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
function rect(c,x,y,w,h,r,col,border,lw=2){c.beginPath();c.roundRect(x,y,w,h,r);shape(c,col,border,lw)}
function dot(c,x,y,r,col,border,lw){c.beginPath();c.arc(x,y,r,0,tau);shape(c,col,border,lw)}
function line(c,x,y,u,v,col,w){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);shape(c,null,col,w)}
function label(c,text,x,y,size,col=ink,weight=900,w=null,halo=null,haloW=5){
 c.save();c.textBaseline='middle';c.textAlign='center';c.lineJoin='round';c.font=weight+' '+size+'px "SF Pro Rounded","Trebuchet MS","Arial Rounded MT Bold","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei",Arial,sans-serif';
 if(halo){c.strokeStyle=halo;c.lineWidth=haloW;if(w)c.strokeText(text,x,y,w);else c.strokeText(text,x,y)}
 c.fillStyle=col;if(w)c.fillText(text,x,y,w);else c.fillText(text,x,y);c.restore()
}
function spark(c,x,y,r,color='#ffda66',edge=ink){
 c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r);for(let i=0;i<4;i++){c.quadraticCurveTo(.24*r,-.16*r,r,0);c.rotate(Math.PI/2)}shape(c,color,edge,r*.12);c.restore()
}
function heart(c,x,y,s,color=red,angle=.24){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s/23,s/23);c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-22,-4,-7,-17,0,-7);c.bezierCurveTo(7,-17,22,-4,0,10);shape(c,color,ink,2);dot(c,-6,-5,2,'#fff5');c.restore()
}
function paw(c,x,y,s,color,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-16,13,-10,-1,-3,-4);c.bezierCurveTo(3,-7,15,8,7,8);c.closePath();shape(c,color);
 for(const [u,v] of [[-11,-6],[-4,-12],[5,-12],[12,-5]]){c.beginPath();c.ellipse(u,v,3.1,4.1,u*.04,0,tau);shape(c,color)}c.restore()
}
function title(c,x,y,size,english){
 c.save();c.translate(x,y);c.scale(size,size);c.lineJoin='round';c.lineCap='round';
 const word=english?'Crumb Cut':'分你一半',n=word.length,space=english?39:71;
 c.font='1000 '+(english?60:72)+'px "Arial Rounded MT Bold","SF Pro Rounded","PingFang SC","Microsoft YaHei UI","Arial Black","Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';
 const offsets=english?[-143,-103,-63,-14,31,50,82,121,153]:[-110,-37,37,110];
 for(let layer=0;layer<6;layer++){
  for(let i=0;i<n;i++){
   const u=offsets[i],v=5*(u/130)**2+(i%2?-2:0);c.save();c.translate(u,v);c.rotate(u*.001+(i%2?.04:-.04));
   const a=word[i],color=layer===0?'#3266645c':layer===1?ink:layer===2?paper:layer===3?'#902f23':layer===4?'#8e3021':red;
   if(layer===5){c.fillStyle=color;c.fillText(a,0,-1,space+8)}
   else{c.strokeStyle=color;c.lineWidth=[22,21,15,6,3][layer];c.strokeText(a,0,[9,5,2,3,0][layer],space+8)}
   c.restore()
  }
 }
 const dx=english?202:185;
 paw(c,-dx,-1,1.04,ink,-.42);paw(c,dx,-1,1.04,ink,.42);
 spark(c,-dx+15,-27,9);spark(c,dx-15,-27,9);
 c.restore()
}
function gingham(c,w,h,sz){
 const col='#d9f3e7';c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#2bb3a832';
 for(let x=w*.5% (2*sz)-2*sz;x<w;x+=2*sz)c.fillRect(x,0,sz,h);
 for(let y=h*.5%(2*sz)-2*sz;y<h;y+=2*sz)c.fillRect(0,y,w,sz);
 c.fillStyle='#faffef45';
 for(let x=0;x<w;x+=sz*.16)c.fillRect(x,0,sz*.020,h);
 for(let y=0;y<h;y+=sz*.16)c.fillRect(0,y,w,sz*.020);
 const grad=c.createRadialGradient(w*.5,h*.42,h*.13,w*.5,h*.5,Math.max(h,w)*.73);
 grad.addColorStop(0,'#fffbe859');grad.addColorStop(.83,'#5b9f930a');grad.addColorStop(1,'#35655b25');c.fillStyle=grad;c.fillRect(0,0,w,h)
}
function blossom(c,x,y,r,a){
 c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);
 c.fillStyle='#4e857c40';c.beginPath();c.ellipse(1,6,19,16,.4,0,tau);c.fill();
 for(let i=0;i<6;i++){c.rotate(tau/6);c.beginPath();c.ellipse(0,-10,6.4,10,0,0,tau);shape(c,'#fffef1','#c09257',.9)}
 dot(c,0,0,7,'#ffc343','#996139',1.3);dot(c,-1.7,-2,2.8,'#ffe488');c.restore()
}
function linen(c,x,y,s,a){
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);rect(c,-130,-260,260,520,14,'#28555123');
 c.translate(0,-9);rect(c,-130,-260,260,520,14,'#fff1ce','#a56347',2);
 c.save();c.clip();for(let i=-105;i<=120;i+=36){rect(c,i,-260,14,520,0,'#ed7564');rect(c,i+17,-260,2,520,0,'#e98971')}
 c.restore();c.setLineDash([6,5]);rect(c,-122,-252,244,504,9,null,'#aa7254',1.7);c.setLineDash([]);c.restore()
}
function table(c,w,h,r,x,y,portrait){
 gingham(c,w,h,r*.166);
 if(!portrait){
  linen(c,-r*.27,h+r*.27,r/258,-.62);linen(c,w+r*.32,-r*.22,r/258,-.63);
  for(const [sx,sy,k,a] of [[.09,.26,.95,.3],[.13,.29,.5,0],[.89,.77,1.15,-.26],[.92,.73,.56,.24],[.73,.13,.75,.38],[.22,.87,.65,.33]])blossom(c,w*sx,h*sy,k*r/258,a);
 } else {
  linen(c,w+r*.43,h+r*.64,r/354,-.56);blossom(c,w*.045,h*.4,r/275,.06);blossom(c,w*.94,h*.86,r/240,.24);blossom(c,w*.06,h*.88,r/320,.2);
 }
 const rd=rng(8177);
 for(let i=0;i<32;i++){
 const a=rd()*tau,u=x+Math.sin(a)*r*(1.02+rd()*.45),v=y+Math.cos(a)*r*(1+rd()*.25);
 if(u<8||u>w-8||v<h*.22||v>h*.86) continue;
 if(i%9===0)spark(c,u,v,r*.038,'#fffdf2','#80603f');else if(i%3===0)dot(c,u,v,r*(.006+rd()*.009),'#f1ae50','#ae6b36',.9);
 }
}
function plate(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r/260,r/260);
 c.shadowColor='#214b4f55';c.shadowBlur=r*.07;c.shadowOffsetY=r*.065;
 dot(c,0,8,257,'#beb59e',ink,4);c.shadowColor='transparent';c.shadowOffsetY=0;
 dot(c,0,6,257,'#d0c8ad');dot(c,0,0,257,'#fffde9',ink,3.6);dot(c,0,-2,249,'#fff9e4','#f1debc',2.8);
 dot(c,0,-1,242,'#fffbec','#ce5b46',3);dot(c,0,-1,236,null,'#efa18a',1.7);
 let g=c.createLinearGradient(-50,-209,30,200);g.addColorStop(0,'#d7bfa0');g.addColorStop(.11,'#f0e2c9');g.addColorStop(.58,'#fff9e8');g.addColorStop(1,'#fffefa');dot(c,0,0,211,g);
 g=c.createLinearGradient(0,-190,0,156);g.addColorStop(0,'#fbf0d4');g.addColorStop(1,'#fffcee');dot(c,0,5,203,g);
 for(let i=0;i<20;i++){c.save();c.rotate(tau*i/20);if(i%5===0)paw(c,0,-223,.62,'#db7059');else dot(c,0,-223,2.7,'#e9947b');c.restore()}
 c.lineCap='round';c.beginPath();c.arc(0,0,250,3.78,4.28);shape(c,null,'#ffffff',7);c.restore()
}
function cat(c,x,y,r,side,mood,t){
 c.save();c.translate(x,y);c.scale(r/100,r/100);paintCat(c,side,mood,t);c.restore()
}
function food(c,id,x,y,r,a,seed){
 c.save();c.translate(x,y);c.rotate(a);c.scale(r/200,r/200);Bakery[id].draw(c,seed);c.restore()
}
return {tau,ink,paper,red,gold,teal,rng,shape,rect,dot,line,label,spark,heart,paw,title,gingham,blossom,table,plate,cat,food}
})();
