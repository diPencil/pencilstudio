const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"});
try{
 const p=await b.newPage({viewport:{width:1366,height:824}});
 p.on("pageerror",e=>console.log("error",e.message.slice(0,140)))
 p.setDefaultTimeout(50000)
 const base="http://127.0.0.1:3003",project="/work/corporate-identity/24etb";
await p.setExtraHTTPHeaders({"x-real-ip":"192.0.2.108"})
await p.setViewportSize({width:390,height:840})
await p.goto(base+"/contact?lang=ar&workPreview="+encodeURIComponent(project),{waitUntil:"domcontentloaded"})
const modal=p.getByRole("dialog"),input=p.locator('input[name=password]');
await input.waitFor()
p.on("response",r=>{if(r.request().method()==="POST")console.log(r.status())})
await input.pressSequentially("000");await p.waitForTimeout(300);console.log("partial",await input.inputValue());await input.pressSequentially("0")
await p.waitForTimeout(1300);console.log("response",await modal.textContent({timeout:3000}))
 await p.locator('#work-error:not(:empty)').waitFor();console.log('wrong password blocked');
 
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
console.log("still locked after reopening");const timer=setInterval(()=>p.evaluate(()=>[document.querySelector("[role=timer]")?.textContent,document.querySelector("input[name=password]")?.readOnly]).then(console.log).catch(()=>clearInterval(timer)),10000);
await p.waitForFunction(()=>document.querySelector('input[name=password]')?.readOnly===false,null,{timeout:105000,polling:300})
clearInterval(timer);console.log("unlocked after cooldown")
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





