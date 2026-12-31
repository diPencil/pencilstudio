const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
for(const [width,lang] of [[1440,'en'],[390,'ar'],[360,'en']]){
 const p=await b.newPage({viewport:{width,height:1130}});
 p.on('pageerror',e=>console.log(e.message.slice(0,130)));
 await p.goto('http://127.0.0.1:3003/superfeliz?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 const h=p.locator('section[data-dir='+ (lang==='ar'?'rtl':'ltr')+']').first();
 await h.waitFor({timeout:15000});await p.evaluate(()=>document.fonts.ready);
 await p.waitForTimeout(800);
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/sflane-'+width+id+'.png'});
 const lanes=p.locator('section[aria-label="'+(lang==='ar'?'قدرات فيليز':'Feliz capabilities')+'"]');
 const tracks=lanes.locator(':scope > div');
 await p.waitForFunction(()=>Math.abs(document.querySelector('header').getBoundingClientRect().top)<1);await p.waitForTimeout(350);await shot('');
 const gap=await p.locator('header').evaluate(el=>{
 const logo=el.querySelector('a[href="/"] img').getBoundingClientRect();
 return Math.min(...Array.from(el.querySelectorAll('button'),b=>{const r=b.getBoundingClientRect();return Math.max(logo.left-r.right,r.left-logo.right)}))});
 console.log('logo clearance',gap);assert(gap>=0);
 assert.equal(await tracks.count(),3);
 assert.equal(await p.locator('.feliz-ticker-track,[class*="picker"],[class*="feliz-ticker"]').count(),0);
 assert.equal(await p.locator('header').count(),1);
 console.log(width,lang,await p.locator('header button').count(),await tracks.evaluateAll(els=>els.map(e=>[getComputedStyle(e).animationDuration,getComputedStyle(e).animationDirection])),await p.evaluate(()=>document.documentElement.scrollWidth));
 await p.mouse.move(180,(await tracks.first().boundingBox()).y+24);await p.waitForTimeout(100);
 console.log('hover',await tracks.first().evaluate(e=>getComputedStyle(e).animationPlayState));
 await h.locator('a[href="#models"]').first().hover();await p.waitForTimeout(400);
 console.log('card',await h.locator('img[src*="meet-feliz"]').first().isVisible());
 await shot('card');
 console.log('card metrics',await h.locator('a[href="#models"]').nth(1).evaluate(a=>[a.offsetWidth,a.offsetHeight,...[...a.querySelectorAll('b,p')].map(e=>getComputedStyle(e).fontSize)]));
 await p.mouse.move(4,100);
 await p.evaluate(()=>window.scrollTo({top:560,behavior:"instant"})); await p.waitForTimeout(1200);
 console.log('header',await p.locator('header').evaluate(e=>[getComputedStyle(e).position,getComputedStyle(e).backgroundColor]));
 await p.emulateMedia({reducedMotion:'reduce'});
 console.log('reduced',await tracks.first().evaluate(e=>getComputedStyle(e).animationName));
 await p.close();
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


