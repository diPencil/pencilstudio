const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{for(const [width,lang] of [[1280,'en'],[390,'ar'],[320,'en']]){
 const ar=lang==='ar',p=await b.newPage({hasTouch:width<500,viewport:{width,height:850}});
 p.setDefaultTimeout(5500);
 p.on('pageerror',e=>console.log('error',e.message.slice(-340)));
 await p.goto('http://127.0.0.1:3003/askfeliz?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForSelector('html[dir='+(ar?'rtl':'ltr')+'] .glow-runner textarea',{timeout:16000});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1400);
 const box=p.locator('.glow-runner'),input=box.locator('textarea'),triggers=box.locator('[aria-haspopup=menu]'),menu=p.getByRole('menu'),items=p.getByRole('menuitem');
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/afcompact-'+width+id+'.png'});
 const open=async i=>{await menu.waitFor({state:"detached"});await p.waitForTimeout(260);await triggers.nth(i).click();await menu.waitFor();await p.waitForTimeout(240);const rect=await menu.boundingBox();assert(rect.x>=0&&rect.x+rect.width<=width+1);};
 console.log(width,await box.evaluate(b=>[b.offsetWidth,b.scrollWidth,document.documentElement.scrollWidth]));
 for(let i=0;i<4;i++){
 await open(i);
 const metrics=await menu.evaluate(e=>[e.offsetWidth,e.offsetHeight,e.scrollWidth-e.clientWidth,getComputedStyle(e.querySelector('[role=menuitem]')).fontSize]);
 console.log(i,metrics);assert.equal(metrics[2],0);assert.equal(metrics[0],[224,224,284,174][i]);
 if(width!==320)await p.screenshot({path:process.env.TEMP+'/afcompact-'+width+i+'.png',clip:await menu.boundingBox()});
 await p.keyboard.press('Escape');
 }
 await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
