// usage: node render.js <dir>  -> renders every *.html in dir to same-name .png (1280x720 @2x)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=path.resolve(process.argv[2]);const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){
 await p.goto('file://'+path.join(dir,f));await p.waitForTimeout(300);
 const over=await p.evaluate(()=>document.documentElement.scrollHeight>720||document.documentElement.scrollWidth>1280);
 await p.screenshot({path:path.join(dir,f.replace(/\.html$/,'.png'))});
 console.log((over?'OVERFLOW ':'ok ')+f);}
await b.close();})();
