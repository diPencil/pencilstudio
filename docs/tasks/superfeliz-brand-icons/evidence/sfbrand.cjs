const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
for(const [width,lang] of [[1440,'en'],[360,'ar']]){
 const p=await b.newPage({viewport:{width,height:960}});
 await p.goto('http://127.0.0.1:3003/superfeliz?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 const h=p.locator('section[data-dir='+ (lang==='ar'?'rtl':'ltr')+']').first();
 await h.waitFor();await p.evaluate(()=>document.fonts.ready);
 const star=h.locator('a[href="#models"]').first();
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/sfbrand-'+lang+id+'.png',clip:{x:width/2-Math.min(320,width/2),y:120,width:Math.min(width,640),height:810}});
 await p.waitForTimeout(900);
 await shot('');
 console.log(lang,await star.evaluate(el=>el.getAnimations({subtree:true}).map(a=>a.animationName)));
 await star.hover();await p.waitForTimeout(620);
 const logos=p.locator('section[data-dir] img[src*="meet-feliz"],section[data-dir] + section img[src*="meet-feliz"]');
 const icons=await logos.evaluateAll(list=>list.map(i=>[decodeURIComponent(i.src).match(/(oper|gen|tech).png/)?.[1],i.naturalWidth,getComputedStyle(i).filter]));
 console.log(icons);
 for(const n of ['oper','tech','gen']) assert.equal(icons.filter(([name,w,f])=>name===n && w && f==='none').length,2);
 await shot('hover');
 await p.keyboard.press('Escape');await p.waitForTimeout(300);
 for(const a of await h.locator('h1 ~ div a').all()){ await a.hover();await p.waitForTimeout(400);console.log(await star.locator('svg > g').evaluate(e=>getComputedStyle(e).transform)) }
 await p.close();
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

