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
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/company-review-'+width+id+'.png'});
 const open=async i=>{await triggers.nth(i).click();await menu.waitFor();await p.waitForTimeout(240);const rect=await menu.boundingBox();assert(rect.x>=0&&rect.x+rect.width<=width+1);};
 console.log(width,await box.evaluate(b=>[b.offsetWidth,b.scrollWidth,document.documentElement.scrollWidth]));

 await open(0);
 await shot('menu');
 await items.filter({hasText:ar?'تحليل موقع الشركة':'Analyze company website'}).click();
 const url=box.locator('input[type=url]');
 await url.fill('invalid');await url.press('Enter');await box.getByRole('alert').waitFor();
 await url.fill('example.com/services');await url.press('Enter');
 assert((await input.inputValue()).includes('https://example.com/services'));
 await input.press('Enter');
 await p.getByText(ar?/مراجعة مبدئية/:/URL-only review/).first().waitFor();
 console.log('Invalid input rejected, website added and review displayed',lang);
 await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
