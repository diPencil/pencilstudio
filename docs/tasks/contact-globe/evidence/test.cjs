const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{for(const [width,lang] of [[1440,'en'],[390,'ar'],[360,'en'],[1152,'ar']]){
const p=await b.newPage({viewport:{width,height:1200}});
p.on("pageerror",e=>console.log(e.message.slice(0,220)));
await p.goto('http://127.0.0.1:3003/contact?lang='+lang,{waitUntil:"domcontentloaded",timeout:60000});
const hero=p.locator('section[aria-labelledby="contact-heading"]');
await hero.waitFor({timeout:12000});
await hero.locator('img').evaluate(i=>i.decode());
await p.evaluate(()=>document.fonts.ready);await p.waitForFunction(()=>Math.abs(document.querySelector('header').getBoundingClientRect().top)<1);
const gap=await p.locator('header').evaluate(el=>{const logo=el.querySelector('a[href="/"] img').getBoundingClientRect();return Math.min(...Array.from(el.querySelectorAll('button'),b=>{const r=b.getBoundingClientRect();return Math.max(logo.left-r.right,r.left-logo.right)}))});
console.log('logo clearance',gap);assert(gap>=0);
console.log(lang,width,await hero.evaluate(el=>[el.offsetHeight,el.querySelector("img").naturalWidth,document.documentElement.scrollWidth,el.getAnimations({subtree:true}).length,Array.from(el.querySelectorAll('a'),a=>a.getAttribute('href'))]));
await p.screenshot({path:process.env.TEMP+'/cthero-'+width+'.png'});
await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await hero.evaluate(h=>h.getAnimations({subtree:true}).length),0);
await hero.locator('a').first().click();await p.waitForTimeout(1200);
assert(await p.locator('#contact-form form').isVisible());console.log("form",p.url(),(await p.locator('#contact-form').boundingBox()).y);
await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
