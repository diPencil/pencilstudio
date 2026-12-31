const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
await p.goto('http://127.0.0.1:3003/?lang=en',{waitUntil:'domcontentloaded',timeout:90000});
const box=p.locator('#super-feliz'),btn=box.locator('button'),canvas=box.locator('canvas');
await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
await btn.waitFor({timeout:30000});
await p.waitForTimeout(500);
await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
const rect=await canvas.boundingBox(),y=rect.y+rect.height/2;
const sample=()=>canvas.evaluate(el=>el.getContext('2d').getImageData(0,el.height/2,el.width,1).data.join(','));
const start=await sample();
for(const [a,b] of [[144,1456],[1456,144]]){
 await p.mouse.move(a,y); await p.mouse.down();
 await p.mouse.move(800,y,{steps:4});assert((await sample())!==start);
 await p.mouse.move(b,y,{steps:4});await p.mouse.up();
 assert((await sample())===start,'four cards must return to identical pixels');
 console.log('Full mouse cycle, pixels matched',b-a)
}
await btn.click();await p.mouse.move(200,y);await p.mouse.down();await p.mouse.move(500,y,{steps:6});
const hold=await sample();await p.waitForTimeout(240);assert(await sample()===hold);
await p.mouse.up();await p.waitForTimeout(600);assert(await sample()!==hold);
console.log('Row holds under pointer and resumes on release')
}finally{await b.close()}
})()
