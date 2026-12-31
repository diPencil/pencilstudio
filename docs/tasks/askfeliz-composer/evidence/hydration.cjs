const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{for(const [width,lang] of [[1280,'en'],[390,'ar']]){
 const ar=lang==='ar',p=await b.newPage({viewport:{width,height:850}});
 p.setDefaultTimeout(5500);
 p.on('console',msg=>{if(msg.type()==='error')console.log(msg.text().slice(0,250),msg.text().slice(-410))});p.on('pageerror',e=>console.log('error',e.message.slice(-1600)));
 await p.goto('http://127.0.0.1:3003/askfeliz?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForSelector('html[dir='+(ar?'rtl':'ltr')+'] .glow-runner textarea',{timeout:16000});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1400);
 const box=p.locator('.glow-runner'),input=box.locator('textarea'),triggers=box.locator('[aria-haspopup=menu]'),menu=p.getByRole('menu'),items=p.getByRole('menuitem');
 await p.waitForTimeout(1400);
 console.log(width,lang,await box.isVisible());
 await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


