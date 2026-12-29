const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),fs=require('node:fs'),assert=require('node:assert/strict');
const path=require('node:path');
const cpath=pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href;
const output=path.join(__dirname,'results');
const snapshot=(p,name)=>p.screenshot({path:path.join(output,name)});
const sleep=n=>new Promise(r=>setTimeout(r,n)),errs=[];
const gestures=[[.38,-.02],[-.83,.166],[1.11,-.09],[-.14,.015],[-1.38,-.022]];
async function run(){
 fs.mkdirSync(output,{recursive:true});
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']});
 async function localPage(config){
  const page=await b.newPage({locale:'zh-CN',...config});
  page.on('pageerror',e=>errs.push(e.message));
  await page.route(/^https?:/i,r=>{errs.push(r.request().url());return r.abort()});
  return page;
 }
 try{
  const languagePage=await localPage({});
  await languagePage.goto(cpath+'?lang=en&source=invite#CC2601-9619');
  assert.equal(await languagePage.locator('html').getAttribute('lang'),'en');
  for(const lang of ['zh','en']){
   await languagePage.click('#lang');
   const expected=lang==='zh'?'zh-CN':'en';
   assert.equal(await languagePage.locator('html').getAttribute('lang'),expected);
   await languagePage.reload();
   assert.equal(await languagePage.locator('html').getAttribute('lang'),expected);
   const url=new URL(languagePage.url());
   assert.equal(url.searchParams.get('source'),'invite');
   assert.equal(url.hash,'#CC2601-9619');
  }
  await languagePage.evaluate(()=>{
   localStorage.setItem('cc1.five',JSON.stringify('bad score'));
   localStorage.setItem('cc1.endless',JSON.stringify(-2.5));
  });
  await languagePage.click('#menu');
  assert.deepEqual(await languagePage.locator('.metric b').allTextContents(),['0.00','0']);
  await languagePage.close();
  console.log('Language changes survive reload with the original challenge and extra parameters.');
  let p=await localPage({viewport:{width:432,height:768},deviceScaleFactor:2.5,acceptDownloads:true});
  await p.goto(cpath+'?lang=zh#CC2601');await p.waitForSelector('#menu');p.setDefaultTimeout(4500);
  async function click(id){await p.locator('#'+id).click()}
  async function drag(a,d){
    await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...d,{steps:3});await p.mouse.up();
  }
  async function five(cycle){
   for(let j=0;j<5;j++){
    const [a,k]=gestures[j],co=Math.cos(a),si=Math.sin(a);
    const pt=v=>[216+188*si*v+148*co*k,471-188*co*v+148*si*k];
    await sleep(345);
    if(cycle===1&&j===0)await snapshot(p,'首盘-手机.png');
    await drag(pt(.86*(j%2?1:-1)),pt(-.86*(j%2?1:-1)));
    await sleep(500);assert.equal(await p.locator('#next').count(),1);await click('next');
   }
   await p.waitForSelector('#card');await p.evaluate(()=>document.querySelector('#card').decode());
   const png=Buffer.from((await p.locator('#card').getAttribute('src')).split(',')[1],'base64');
   if(cycle===1){
    fs.writeFileSync(path.join(output,'战绩卡-CC2601.png'),png);
    const dl=p.waitForEvent('download');await click('save');assert.equal((await dl).suggestedFilename(),'CrumbCut-CC2601.png');
    await snapshot(p,'summary.png');
   }
   const best=await p.evaluate(()=>localStorage.getItem('cc1.five'));
   console.log('run '+cycle+' best:',best);
   // Canvas edge rasterization can vary slightly by browser. Same-browser replays must still be identical.
   assert.ok(Math.abs(Number(best)-96.19)<=.1,'Unexpected CC2601 score: '+best);
   return png
  }
  const a=await five(1);await click('again');await click('menu');
  await p.locator('#code').fill('bad?');await click('start');assert.match(await p.locator('#error').textContent(),/6/);
  await p.locator('#code').fill('cc2601');await click('start');const z=await five(2);assert(a.equals(z),'replay card mismatch');
  console.log('Cards identical via seed and entered code.');await click('retry');await click('sound');await click('help');await click('back');await click('lang');
  assert.equal(await p.locator('html').getAttribute('lang'),'en');
  await click('menu');await click('endless');
  for(let n=0;n<3;n++){await drag([310,360],[310,590]);await sleep(550);await click('next')}
  assert.equal(await p.locator('#card').count(),1);await click('close');await click('menu');await click('daily');
  await p.mouse.click(210,480);assert.equal(await p.locator('#next').count(),0);
  await drag([0,445],[0,510]);assert.equal(await p.locator('#next').count(),0);
  await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowDown');await p.keyboard.press('Space');await sleep(430);assert.equal(await p.locator('#next').count(),1);await p.keyboard.press('Space');
  assert.equal(await p.locator('#next').count(),0);console.log('Endless, menu, language, misses, keyboard OK');
  p=await localPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  await p.goto(cpath+'#CC2601-9619');
  const dev=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
  await touch('touchStart',156,381);await touch('touchMove',203,550);await touch('touchEnd');await sleep(500);assert.equal(await p.locator('#next').count(),1);
  await p.tap('#next');console.log('Touch gesture OK');
  p=await localPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
  await p.goto(cpath+'#CC2601');await sleep(430);
  await snapshot(p,'实机1-曲奇.png');
  await p.mouse.move(662,247);await p.mouse.down();await p.mouse.move(980,725);await sleep(130);await snapshot(p,'swipe.png');
  await p.mouse.up();await sleep(1450);await snapshot(p,'实机2-分食.png');await click('next');await sleep(510);await snapshot(p,'实机3-披萨.png');
  assert.equal(errs.length,0,JSON.stringify(errs));console.log('Screenshots saved in qa/results. No runtime errors or HTTP requests.');
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
