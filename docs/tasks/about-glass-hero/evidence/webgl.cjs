const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe",args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]});
try{
const p=await b.newPage({viewport:{width:1120,height:690}});
p.on('pageerror',e=>console.log(e.message.slice(0,200)));
p.on("console",m=>{if(m.type()==="error")console.log(m.text().slice(0,180))});
await p.goto("http://127.0.0.1:3003/about",{waitUntil:"domcontentloaded",timeout:60000});
const canvas=p.locator('#studio-title').locator('..').locator('..').locator('canvas');
await canvas.waitFor({timeout:35000});
const shot=async name=>p.screenshot({path:process.env.TEMP+'/about3d-'+name+'.png'});
await p.waitForTimeout(1200);await shot('entry');
console.log('canvas',await canvas.boundingBox());
const words=await p.evaluate(async()=>{
const labels=new Set();
const stop=performance.now()+6800;
while(performance.now()<stop){
document.querySelectorAll('#studio-title > span:last-child > span').forEach(e=>{if(Number(getComputedStyle(e).opacity)>.5)labels.add(e.textContent)});
await new Promise(r=>setTimeout(r,140));
}return [...labels]});
console.log('loop',words);
await shot('active');await p.mouse.wheel(0,175);await p.waitForTimeout(700);await shot('scroll');
await p.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(700);await shot('mobile');
console.log('mobile',await canvas.boundingBox());
await p.emulateMedia({reducedMotion:'reduce'});await canvas.waitFor({state:'detached'});console.log('reduced motion fallback');
assert.equal(words.length,3);
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
