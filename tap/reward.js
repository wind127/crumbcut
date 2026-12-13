// Inlined only in the TapTap build, inside the game's private closure.
function strawberryCloth(ctx) {
  ctx.save();
  ctx.fillStyle = '#ffdcd9';
  ctx.fillRect(0,0,900,1120);
  ctx.fillStyle = '#e4376347';
  for(let i=0;i<1120;i+=80){
    ctx.fillRect(i,0,40,1120);
    ctx.fillRect(0,i,900,40);
  }
  ctx.restore();
}
function strawberryBorder(ctx) {
  ctx.save();
  ctx.setLineDash([7,10]);
  rect(ctx,72,67,756,975,32,null,'#ed859b',4);
  ctx.setLineDash([]);
  function fruit(x,y,scale,angle){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    ctx.beginPath();ctx.moveTo(0,-21);
    ctx.bezierCurveTo(-46,-31,-33,11,-8,35);
    ctx.quadraticCurveTo(0,42,8,35);
    ctx.bezierCurveTo(33,11,46,-31,0,-21);
    shape(ctx,'#ed4663',ink,3.2);
    for(const [u,v] of [[-16,-4],[0,0],[16,-4],[-9,12],[9,12],[0,24]]){
      ctx.beginPath();ctx.ellipse(u,v,2.4,3.8,0,0,tau);shape(ctx,'#ffe7ad');
    }
    ctx.beginPath();ctx.moveTo(0,-27);
    ctx.quadraticCurveTo(-23,-43,-28,-12);ctx.lineTo(-10,-18);
    ctx.quadraticCurveTo(0,3,10,-18);ctx.lineTo(28,-12);
    ctx.quadraticCurveTo(23,-43,0,-27);shape(ctx,'#56ae75',ink,3);
    line(ctx,-1,-27,3,-37,ink,4);
    ctx.restore();
  }
  for(const side of [-1,1]){
    fruit(450+side*338,121,1.18,side*.45);
    fruit(450+side*364,1003,.64,side*.28);
    for(let y=350;y<900;y+=152) blossom(ctx,450+side*378,y,.68,side*y);
  }
  ctx.restore();
}

// TapTap creates a single rewarded video instance per game. Keep exactly one
// pair of callbacks and tie each request to its own result dialog.
let berryAd, pendingBerry;
function settleBerry(request, outcome) {
  if (request !== pendingBerry) return;
  clearTimeout(request.timer);
  pendingBerry = null;
  if(request.current()) request.finish(outcome);
}
function getBerryAd() {
  if (berryAd) return berryAd;
  const ad = window.tap.createRewardedVideoAd({});
  if (!ad || ['onError','onClose','show','load'].some(key=>typeof ad[key] !== 'function')) {
    throw new Error('Incomplete TapTap interface');
  }
  ad.onError(() => {
    if(pendingBerry) settleBerry(pendingBerry,'error');
  });
  ad.onClose(result => {
    const request = pendingBerry;
    if(!request || request.phase !== 'showing' || request.closed) return;
    request.closed = true;
    request.completed = result?.isEnded === true;
    if(!request.completed) settleBerry(request,'cancel');
    else if(request.shown) settleBerry(request,'award');
  });
  berryAd = ad;
  return ad;
}
async function playBerry(request) {
  if (pendingBerry) return;
  pendingBerry = request;
  try {
    const ad = getBerryAd();
    request.phase = 'loading';
    request.timer = setTimeout(()=>settleBerry(request,'error'),12000);
    await ad.load();
    if(request !== pendingBerry) return;
    if(!request.current()) return settleBerry(request,'cancel');
    clearTimeout(request.timer);
    request.phase = 'showing';
    // Never start another ad while the singleton may still issue a late close.
    request.timer = setTimeout(()=>{
      if(request === pendingBerry && request.current()) request.finish('timeout');
    },120000);
    await ad.show();
    if(request !== pendingBerry) return;
    request.shown = true;
    if(request.completed) settleBerry(request,'award');
  } catch { settleBerry(request,'error'); }
}
function attachStrawberryOffer(card, changeSource) {
  if(typeof window.tap?.createRewardedVideoAd !== 'function') return;
  const owner = history, status = $('status');
  const button = document.createElement('button');
  button.id = 'berryOffer';
  button.className = 'btn';
  button.type = 'button';
  const offer = t('看完广告换草莓战绩卡','Watch an ad for a strawberry card');
  const current = () => owner === history && panel.open && card.isConnected && $('card')===card;
  function restore() {
    button.disabled = false;
    button.textContent = offer;
    const detail = document.createElement('small');
    detail.textContent = t('仅本次结果有效 · 不改分数','For this result only · Score unchanged');
    button.append(detail);
  }
  function finish(outcome) {
    if(outcome==='award') {
      try {
        const url = poster(true);
        card.src = url;
        changeSource(url);
        button.disabled = true;
        button.textContent = t('已换上草莓战绩卡','Strawberry card applied');
        status.textContent = t('仅本次结果有效，可直接保存或分享','Save or share this card before replaying.');
        return;
      } catch { outcome='error'; }
    }
    if(outcome==='timeout'){
      button.textContent=t('等待广告结果','Waiting for the ad');
      status.textContent=t('可以先保存原图或再来一局','You can save the original or replay.');
      return;
    }
    restore();
    status.textContent = outcome==='cancel'
      ? t('未看完，已保留原卡','Video skipped. Your original card is ready.')
      : t('广告暂不可用，可直接保存原卡','Ad unavailable. Save your original card anytime.');
  }
  restore();
  status.before(button);
  button.onclick=()=>{
    if(!current() || button.disabled) return;
    if(pendingBerry) {
      status.textContent=t('广告尚在处理中，可直接使用原卡','An ad is pending. Your original card is ready.');
      return;
    }
    button.disabled=true;
    button.textContent=t('正在打开广告…','Opening ad…');
    playBerry({current,finish});
  };
}
