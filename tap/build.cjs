'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const base = read('../dist/index.html');
let html = base;
function replaceOne(from, to) {
  if (html.split(from).length !== 2) throw new Error('Upstream changed, check hook ' + from);
  html = html.replace(from, () => to);
}
replaceOne('</style>', `
#berryOffer {margin-top:13px;background:#ffdee1;border-color:#863346;color:#722639;font-size:14px;padding:7px}
#berryOffer small {display:block;font-size:11px;font-weight:600;margin-top:2px}
#berryOffer:disabled {cursor:default;opacity:.78}
dialog:has(#berryOffer) .poster {max-height:clamp(100px,calc(94dvh - 272px),480px)}
@media (max-height:520px) {
 dialog:has(#berryOffer) .poster {max-height:clamp(90px,calc(94dvh - 222px),200px)}
 #berryOffer {margin-top:10px;padding:4px}
}
</style>`);
replaceOne('function poster(){', read('reward.js') + '\nfunction poster(berry=false){');
replaceOne('gingham(q,900,1120,68);', 'if(berry) strawberryCloth(q); else gingham(q,900,1120,68);');
replaceOne('rect(q,55,50,790,1009,44,paper,ink,6);',
  "rect(q,55,50,790,1009,44,berry?'#fff4f3':paper,ink,6); if(berry) strawberryBorder(q);");
replaceOne("rect(q,109,961,682,68,29,'#ffe69d',ink,3);",
  "rect(q,109,961,682,68,29,berry?'#ffc1cf':'#ffe69d',ink,3);");
replaceOne('const src=poster();openPanel(', 'let src=poster();openPanel(');
replaceOne("$('card').src=src;", "$('card').src=src; attachStrawberryOffer($('card'), url=>{src=url});");
const out = path.join(__dirname, 'test');
fs.mkdirSync(out, {recursive:true});
fs.writeFileSync(path.join(out,'index.html'), html);
console.log('TapTap H5 test build', Buffer.byteLength(html), 'bytes / input SHA256', crypto.createHash('sha256').update(base).digest('hex'));
