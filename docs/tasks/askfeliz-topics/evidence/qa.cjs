const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{for(const [width,lang] of [[1280,'en'],[390,'ar'],[320,'en']]){
 const ar=lang==='ar',p=await b.newPage({viewport:{width,height:850}});
 p.setDefaultTimeout(5500);
 p.on('pageerror',e=>console.log('error',e.message.slice(-340)));
 await p.goto('http://127.0.0.1:3003/askfeliz?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForSelector('html[dir='+(ar?'rtl':'ltr')+'] .glow-runner textarea',{timeout:16000});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1400);
 const box=p.locator('.glow-runner'),input=box.locator('textarea'),triggers=box.locator('[aria-haspopup=menu]'),menu=p.getByRole('menu'),items=p.getByRole('menuitem');
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/feliztopic-'+width+id+'.png'});
 const open=async i=>{await menu.waitFor({state:"detached"});await p.waitForTimeout(260);await triggers.nth(i).click();await menu.waitFor();await p.waitForTimeout(240);const rect=await menu.boundingBox();assert(rect.x>=0&&rect.x+rect.width<=width+1);};
 console.log(width,await box.evaluate(b=>[b.offsetWidth,b.scrollWidth,document.documentElement.scrollWidth]));
 const draft=ar?'إيه الأنسب ليا؟':'What works for me?';
 await input.fill(draft);
 await open(2);
 assert.equal(await items.count(),9);await shot('list');
 const select=async title=>items.filter({hasText:title}).click();
 await select(ar?'الاستضافة':'Hosting');
 assert.match(await triggers.nth(1).innerText(),/Tech|تك/);
 assert.equal(await input.inputValue(),draft);
 await p.getByText(ar?'أنقل موقعي إزاي؟':'Where do I host my site?').waitFor();
 await open(2);await shot('selected');
 await items.last().click();await open(2);await select(ar?'التسعير':'Pricing');
 assert.match(await triggers.nth(1).innerText(),/Oper|أوبر/);
 await open(2);await select(ar?'الاستضافة':'Hosting');
 await menu.waitFor({state:'detached'});await input.press('Enter');
 await p.getByText(ar?/استضف على/:/Host on serverless/).first().waitFor({timeout:9000});
 console.log('topic, draft, suggestions, clear, routing and response passed',width,lang);
 await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

