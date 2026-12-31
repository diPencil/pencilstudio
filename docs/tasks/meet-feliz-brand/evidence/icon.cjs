const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
(async()=>{
 const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try {const p=await b.newPage({viewport:{width:1366,height:850},reducedMotion:'reduce'});
 await p.goto('http://127.0.0.1:3003/?lang=en',{waitUntil:'domcontentloaded',timeout:60000});
 const box=p.locator('#super-feliz');
 await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
 await box.locator('button').waitFor();
 const colors=await box.locator('a').evaluateAll(links=>links.map(link=>[getComputedStyle(link).backgroundColor,getComputedStyle(link.querySelector('svg path')).fill]));
 console.log(colors);
 require('node:assert/strict').equal(colors[0][1],'rgb(255, 255, 255)');
 await box.screenshot({path:__dirname+'/final.png'});
 }finally{await b.close()}
})()
