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
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/afprompt-'+width+id+'.png'});
 const open=async i=>{await triggers.nth(i).click();await menu.waitFor();await p.waitForTimeout(240);const rect=await menu.boundingBox();assert(rect.x>=0&&rect.x+rect.width<=width+1);};
 console.log(width,await box.evaluate(b=>[b.offsetWidth,b.scrollWidth,document.documentElement.scrollWidth]));
 await shot('');
 if(width===1280){
 await open(1);await items.nth(2).click();const close=p.locator('button[aria-label="Close"]').first();
 await close.waitFor();await close.click();await p.waitForTimeout(380);
 await open(0);await items.nth(1).click();const url=box.locator('input[type=url]');await url.fill('https://www.figma.com/design/example');await url.press('Enter');
 assert((await input.inputValue()).includes('figma.com'));await input.fill('');
 await box.locator('input[type=file]').setInputFiles({name:'bad.exe',mimeType:'application/octet-stream',buffer:Buffer.from('invalid')});
 await box.getByRole('alert').waitFor();console.log('PRO, link and invalid file passed');
 }
 await open(0);await shot('tools');await p.keyboard.press('Escape');
 await open(1);await shot('models');await items.nth(1).click();await p.waitForTimeout(300);
 console.log('selected',await triggers.nth(1).innerText());await open(2);await shot('styles');await items.first().click();
 await open(3);await items.last().click();await input.fill(ar?'أحتاج موقع حجز':'I need a booking website');
 await open(0);await items.nth(2).click();assert((await input.inputValue()).length>32);
 await box.locator('input[type=file]').setInputFiles({name:'brief.txt',mimeType:'text/plain',buffer:Buffer.from('Local test project')});
 await box.getByText('brief.txt').waitFor();await shot('ready');
 await input.press('Enter');await p.waitForTimeout(3400);await shot('chat');
 console.log('message',await p.getByText(/Local test project/).count(),'plan',await p.getByText(/Define the primary|حدّد أهم/).count());
 assert.equal(await p.getByText(/Local test project/).count(),1);assert.equal(await p.getByText(/Define the primary|حدّد أهم/).count(),1);await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
