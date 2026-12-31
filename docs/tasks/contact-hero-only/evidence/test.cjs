const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{for(const [width,lang] of [[1440,'en'],[390,'ar']]){
 const p=await b.newPage({viewport:{width,height:900}});
 await p.goto('http://127.0.0.1:3003/contact?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
 await p.locator('#contact-channels').waitFor({timeout:15000});
 await p.waitForTimeout(1300);
 assert.equal(await p.locator('main > *').count(),1);
 assert.equal(await p.locator('main form,#contact-form,a[href="#contact-form"]').count(),0);
 assert.equal(await p.locator('#contact-channels a').count(),4);
 await p.locator('a[href="#contact-channels"]').click();await p.waitForTimeout(1200);
 const gap=await p.evaluate(()=>document.querySelector('footer').parentElement.getBoundingClientRect().top-document.querySelector('#contact-heading').closest('section').getBoundingClientRect().bottom);
 console.log(lang,width,'hero to footer gap',gap,'channels',await p.locator('#contact-channels a').allTextContents());
 assert(Math.abs(gap)<1);
 await p.screenshot({path:process.env.TEMP+'/cttrim-'+lang+'.png'});
 await p.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

