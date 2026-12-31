const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"});
try{
 const p=await b.newPage({viewport:{width:1366,height:824}});
 p.on("pageerror",e=>console.log("error",e.message.slice(0,140)))
 p.setDefaultTimeout(50000)
 const base="http://127.0.0.1:3003",project="/work/corporate-identity/24etb";
 for(const route of ["/work","/works","/work/corporate-identity",project]){
  const res=await p.request.get(base+route,{maxRedirects:0,timeout:90000})
  console.log(route,res.status(),res.headers().location)
  assert([307,308].includes(res.status())&&res.headers().location.startsWith("/?workPreview="))
 }
 await p.goto(base+"/?lang=en",{waitUntil:"domcontentloaded"})
 const modal=p.getByRole("dialog"),input=p.locator('input[name=password]');
 const link=p.locator('a[href="/work"]').first()
 await link.waitFor({state:"attached"});await p.waitForFunction(()=>document.documentElement.dir==="ltr");await p.waitForTimeout(1200);
 const here=p.url();await link.evaluate(el=>el.click());await input.waitFor();assert.equal(p.url(),here)
 console.log("internal work link stayed on page")
 await p.waitForTimeout(600);await p.screenshot({path:process.env.TEMP+'/gate-en.png'})
 await p.evaluate(()=>{const now=Date.now;Date.now=()=>now()+61000});
await input.waitFor({state:"detached",timeout:6000});console.log("timer closed automatically with simulated 61 seconds")
await p.evaluate(()=>{window.dispatchEvent(new CustomEvent("pencil:open-work",{detail:"/work/corporate-identity"}))})
await input.waitFor()
await p.keyboard.press("Escape");await input.waitFor({state:"detached"});assert.equal(p.url(),here)
 await p.setViewportSize({width:390,height:840})
 await p.goto(base+project+"?lang=ar",{waitUntil:"domcontentloaded"})
 await input.waitFor();assert(new URL(p.url()).pathname==="/")
 await input.pressSequentially("000");await p.waitForTimeout(400);assert.equal(await input.inputValue(),"000");console.log("three digits held");await modal.screenshot({path:__dirname+"/edge.png"});await input.pressSequentially("0")
 await p.locator('#work-error:not(:empty)').waitFor();console.log('wrong password blocked');
 await p.waitForTimeout(600);await p.screenshot({path:process.env.TEMP+'/workgate.png'})
 assert.equal(await input.inputValue(),"");
for(const pin of ["1111","2222"]){
 await input.fill(pin);await p.waitForFunction(()=>document.querySelector('input[name=password]')?.value==="")
}
await p.waitForFunction(()=>document.querySelector('input[name=password]')?.readOnly)
console.log("third failure locked",await p.locator("#work-error").innerText())
await modal.screenshot({path:__dirname+"/cooldown.png"})
await p.keyboard.press("Escape");await input.waitFor({state:"detached"})
await p.evaluate(()=>window.dispatchEvent(new CustomEvent("pencil:open-work",{detail:"/work/corporate-identity/24etb"})))
await p.waitForFunction(()=>document.querySelector('input[name=password]')?.readOnly)
console.log("still locked after reopening")
await p.waitForFunction(()=>document.querySelector('input[name=password]')?.readOnly===false,null,{timeout:75000})
console.log("unlocked after cooldown")
await input.fill(process.env.TEST_PIN.replace(/[0-9]/g,d=>String.fromCharCode(0x660+Number(d))));console.log("Arabic digits filled without click")
 await p.waitForURL(base+project,{waitUntil:'domcontentloaded'})
 const cookie=(await p.context().cookies()).find(c=>c.name==='pencil-work-preview')
 assert(cookie?.httpOnly);console.log("unlocked original project")
 for(const route of ["/work","/works","/work/corporate-identity",project]){
 const res=await p.request.get(base+route,{maxRedirects:0});assert(res.ok());console.log(route,"unlocked")
 }
 await p.context().clearCookies()
 assert((await p.request.get(base+project,{maxRedirects:0})).status()===307)
 console.log("locked without cookie")
}finally{await b.close()}
})()



