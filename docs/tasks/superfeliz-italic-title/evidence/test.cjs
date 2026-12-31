const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
 const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try {
 for(const lang of ['en','ar']){
 const p=await b.newPage();
 await p.goto("http://127.0.0.1:3003/superfeliz?lang="+lang,{waitUntil:'domcontentloaded',timeout:60000});
 const hero=p.locator('section[data-dir='+(lang==='ar'?'rtl':'ltr')+']').first();
 await hero.waitFor({timeout:18000});await p.evaluate(()=>document.fonts.ready);
 await p.waitForFunction(()=>Math.abs(document.querySelector('header').getBoundingClientRect().top)<1);
 for(const [width,height] of [[1152,688],[1440,900],[1920,1080],[390,844],[360,740],[320,568]]){
 await p.setViewportSize({width,height});await p.waitForTimeout(220);
 const metrics=await hero.evaluate(h=>({hero:h.offsetHeight,lanes:h.parentElement.nextElementSibling.getBoundingClientRect().top,gap:h.querySelector('a[href="#models"]').getBoundingClientRect().top-h.querySelector('a[href="/askfeliz"]').parentElement.getBoundingClientRect().bottom}));
 const lines=await hero.locator("h1 span").evaluateAll(els=>els.map(el=>[getComputedStyle(el).fontStyle,getComputedStyle(el).fontWeight,el.offsetHeight]));
 console.log(lang,width,height,metrics,lines);
 assert.equal(lines[0][0],"normal");assert.equal(lines[1][0],"italic");assert.equal(lines[1][1],"300");assert.equal(lines[0][2],lines[1][2]);
 assert(metrics.lanes>=height && metrics.gap>0);
 if(width===1152||width===390) await p.screenshot({path:process.env.TEMP+'/sfitalic-'+lang+width+'.png'});
 }
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

