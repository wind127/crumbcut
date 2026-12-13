const fs=require('node:fs'),path=require('node:path');
const src=path.join(__dirname,'src'),out=path.join(__dirname,'dist');
fs.mkdirSync(out,{recursive:true});
let txt=fs.readFileSync(path.join(src,'index.html'),'utf8');
txt=txt.replace(/<script src="([\w.]+)"><\/script>/g,(_,name)=>{
 const js=fs.readFileSync(path.join(src,name),'utf8');
 if(/<\/script/i.test(js))throw Error('Invalid script content');
 return '<script>\n'+js+'\n</script>'
});
if(txt.includes('<script src='))throw Error('Missing source');
fs.writeFileSync(path.join(out,'index.html'),txt);
console.log('Crumb Cut standalone',Buffer.byteLength(txt),'bytes');
