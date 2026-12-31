const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{for(const lang of ["ar"]){
 const p=await b.newPage({viewport:{width:1280,height:760}});
 p.on('pageerror',e=>console.log(e.message.slice(0,100)));
 await p.goto('http://127.0.0.1:3003/about?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForSelector('html[dir='+(lang==='ar'?'rtl':'ltr')+'] #studio-title',{timeout:20000});
 await p.evaluate(()=>document.fonts.ready);
 const hero=p.locator("section[aria-labelledby=studio-title]");
 assert.equal(await hero.locator('h1 [lang='+lang+']').count(),1);const shot=async w=>p.screenshot({path:process.env.TEMP+'/aboutnoon-'+lang+w+'.png'});
 if(lang==='en'){
 await p.waitForTimeout(1550);await shot('stage');await p.waitForTimeout(3400);
 }else await p.emulateMedia({reducedMotion:'reduce'});
 for(const [width,height] of [[1280,760],[1920,1080],[390,844],[320,568],[844,390],[1024,768]]){
 await p.setViewportSize({width,height});await p.waitForTimeout(300);
 const m=await hero.evaluate(el=>{const box=el.getBoundingClientRect(),h=el.querySelector('h1').getBoundingClientRect(),a=el.querySelector('a').getBoundingClientRect();return [box.width,box.height,document.querySelector('#studio-intro').getBoundingClientRect().top,h.x,h.top,a.bottom,el.getAnimations({subtree:true}).length]});
 console.log(lang,width,height,m.join(' ')); if([1280,390,844].includes(width))await hero.locator('h1 [lang=ar]').screenshot({path:process.env.TEMP+'/aboutnoon-'+width+'.png'});
 assert(m[0]===width && m[1]===height && m[2]===height && m[3]>0 && m[4]>=55 && m[5]<height);
 }
 await hero.locator('a').click({timeout:4500});await p.waitForTimeout(1100);
 console.log("intro",await p.locator('#studio-intro').evaluate(el=>el.getBoundingClientRect().top));await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})


