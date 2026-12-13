'use strict';
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const url = pathToFileURL(path.join(__dirname,'test/index.html')).href;
function mock() {
  const events = window.events = {created:0,loads:0,shows:0};
  const ad = {
    onError(fn){ events.error = fn; },
    onClose(fn){ events.close = fn; },
    load(){
      events.loads++;
      if(events.fail==='load') return Promise.reject({errCode:'2004'});
      if(events.fail==='later') return new Promise(resolve=>events.release=resolve);
      return Promise.resolve();
    },
    show(){
      events.shows++;
      if(events.fail==='show') return Promise.reject({errCode:2004});
      return Promise.resolve();
    }
  };
  window.tap={createRewardedVideoAd(options){
    events.created++;
    events.options = options;
    return ad;
  }};
  Object.defineProperties(navigator,{
    canShare:{value:()=>true},
    share:{value:async data=>{
      const reader = new FileReader();
      reader.onload=()=>events.shared=reader.result;
      reader.readAsDataURL(data.files[0]);
    }}
  });
}
async function test(browser,withSDK) {
  const errors=[];
  const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:720},acceptDownloads:true});
  page.setDefaultTimeout(4000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{if(/^https?:/.test(req.url())) errors.push('Unexpected network '+req.url())});
  if(withSDK) await page.addInitScript(mock);
  await page.goto(url+'?lang=zh#CC2601');
  async function finish(){
    for(let n=0;n<5;n++){
      await page.locator('#table').focus();
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('Space');
      await page.waitForSelector('#next');
      await page.waitForTimeout(360);
      await page.locator('#next').click();
    }
    await page.waitForSelector('#card');
  }
  const image=()=>page.locator('#card').getAttribute('src');
  const state=()=>page.evaluate(()=>JSON.stringify(localStorage));
  async function checkSaveShare(){
    const data=await image();
    const [download]=await Promise.all([page.waitForEvent('download'),page.click('#save')]);
    const stream=await download.createReadStream(), chunks=[];
    for await(const chunk of stream) chunks.push(chunk);
    assert.equal(Buffer.concat(chunks).toString('base64')===data.split(',')[1],true,'download matches displayed PNG');
    await page.evaluate(()=>events.shared=null);
    await page.click('#share');
    await page.waitForFunction(()=>!!events.shared);
    assert.equal(await page.evaluate(()=>events.shared===document.querySelector('#card').src),true,'share matches displayed PNG');
  }
  await finish();
  if(!withSDK){
    assert.equal(await page.locator('#berryOffer').count(),0);
    await page.click('#retry');
    await page.waitForSelector('#table');
    assert.deepEqual(errors,[]);
    console.log('PASS no bridge, free replay');
    return;
  }
  const initial=await image(),stored=await state(),btn=page.locator('#berryOffer');
  assert.ok((await btn.textContent()).includes('看完广告换草莓战绩卡'));
  assert.equal(await page.evaluate(()=>events.created),0);
  await checkSaveShare();
  for (const failure of ['load','show','event','cancel','missing','string']){
    await page.evaluate(f=>events.fail=f,failure);
    await btn.click();
    await page.evaluate(f=>{
      if(f==='event') events.error({errCode:'2004'});
      if(f==='cancel') events.close({isEnded:false});
      if(f==='missing') events.close();
      if(f==='string') events.close({isEnded:'true'});
      events.close({isEnded:true});
    },failure);
    assert.equal(await btn.isEnabled(),true,failure);
    assert.equal(await image()===initial,true,failure);
    assert.equal(await state(),stored,failure);
  }
  await page.evaluate(()=>events.fail='');
  const shows=await page.evaluate(()=>events.shows);
  await btn.click();
  await btn.evaluate(el=>el.click());
  assert.deepEqual(await page.evaluate(()=>[events.created,events.shows,events.options]),[1,shows+1,{}]);
  assert.equal(await image()===initial,true,'show alone grants no reward');
  await page.evaluate(()=>{events.close({isEnded:true});events.close({isEnded:false})});
  assert.equal(await image()!==initial,true,'reward changed image');
  assert.equal(await state(),stored,'unchanged records');
  assert.equal(await btn.isDisabled(),true);
  await checkSaveShare();
  for(const [width,height] of [[320,568],[812,375],[1440,860]]){
    await page.setViewportSize({width,height});
    assert.equal(await page.evaluate(()=>document.querySelector('#panel').scrollWidth<=document.querySelector('#panel').clientWidth),true);
  }
  await page.setViewportSize({width:390,height:720});
  await page.click('#retry');
  await finish();
  assert.equal(await image()===initial,true,'replay restores original');
  await page.evaluate(()=>events.fail='later');
  const before=await page.evaluate(()=>events.shows);
  await btn.click();
  await checkSaveShare();
  await page.click('#again');
  await page.evaluate(()=>events.release());
  assert.equal(await page.evaluate(()=>events.shows),before,'abandoned load never opens an ad');
  await finish();
  await page.evaluate(()=>events.fail='');
  await btn.click();
  await page.click('#retry');
  await finish();
  const next=await image();
  await page.evaluate(()=>events.close({isEnded:true}));
  assert.equal(await image()===next,true,'late close cannot affect a later result');
  assert.deepEqual(errors,[]);
  console.log('PASS mock only, opt-in, failures, strict completion, stale results, record, identical saved and shared PNG, resize, offline');
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']});
  try{await Promise.all([test(browser,false),test(browser,true)]);}
  finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
