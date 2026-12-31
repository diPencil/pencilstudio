const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{for(const lang of ["en","ar"]){
const p=await b.newPage({viewport:{width:lang==="en"?1366:390,height:820}});
await p.goto("http://127.0.0.1:3003/contact?lang="+lang,{waitUntil:"domcontentloaded"});
await p.waitForSelector("html[dir="+(lang==="en"?"ltr":"rtl")+"] #contact-heading");
await p.waitForTimeout(1400);
console.log(await p.locator("#contact-heading em").innerText());
const link=p.locator('a[href="#contact-channels"]');
for(const mode of ["no-preference","reduce"]){
await p.emulateMedia({reducedMotion:mode});
await p.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
await p.waitForTimeout(150);
const rect=await link.boundingBox();await p.mouse.click(rect.x+rect.width/2,rect.y+rect.height/2);
await p.waitForTimeout(145);
const mid=await p.evaluate(()=>scrollY);
await p.waitForTimeout(1100);
const end=await p.evaluate(()=>scrollY);
console.log(lang,mode,mid,end,p.url());
assert(end>0 && (mode==="reduce"?mid===end:mid>0 && mid<end));
}
await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

