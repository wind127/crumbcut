const {chromium}=require('playwright'),assert=require('node:assert/strict');
// Optional check of a deployed site. Not part of the offline test suite.
const target=new URL(process.env.CRUMBCUT_URL||'https://crumb-cut-cats.savory-toad-2430.chatgpt.site/');
target.searchParams.set('lang','zh');
target.hash='CC2601-9619';
(async()=>{
const b=await chromium.launch({headless:true,channel:'msedge'});
try{
const p=await b.newPage({viewport:{width:375,height:667},locale:'zh-CN',hasTouch:true,isMobile:true});
p.setDefaultTimeout(6500);
await p.addInitScript(()=>{Object.defineProperty(navigator,'share',{value:async x=>{window.txt=x.text}})});
const r=await p.goto(target.href,{waitUntil:'domcontentloaded',timeout:24000});assert.equal(r.status(),200);
await p.waitForSelector('#menu');
const loaded=new URL(p.url());
assert.equal(loaded.hash,target.hash,'Redirect lost the challenge code');
let first;
for(let j=0;j<2;j++){
 for(let i=0;i<5;i++){
  await p.mouse.move(187,279);await p.mouse.down();await p.mouse.move(187,540,{steps:3});await p.mouse.up();await p.waitForTimeout(440);
  await p.locator('#next').click();
 }
 await p.evaluate(()=>{window.txt=null});
 await p.locator('#share').click();const text=await p.evaluate(()=>window.txt);
 const link=new URL(text.split(/\s+/).pop());
 assert.equal(link.origin+link.pathname,loaded.origin+loaded.pathname);
 assert.match(link.hash,/^#CC2601-\d{1,5}$/);
 if(j===0)first=link.href;
 else assert.equal(link.href,first,'Pass-and-play replay changed the score');
 console.log('Challenge link OK:',link.href);
 const fit=await p.locator('#panel').evaluate(el=>[el.scrollWidth,el.clientWidth]);
 assert.ok(fit[0]<=fit[1],'Result panel overflows horizontally');
 if(j===0)await p.locator('#pass').click()
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
