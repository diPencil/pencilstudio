const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
(async()=>{
 const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try{
 const p=await b.newPage({viewport:{width:1440,height:960}});
 p.on('pageerror',e=>console.log('ERROR',e.message.slice(0,200)));
 await p.goto('http://127.0.0.1:3003/?lang=en',{waitUntil:'domcontentloaded',timeout:90000});
 const box=p.locator('#technology-ecosystem'),tags=box.locator('[data-stack-tag]');
 for(const width of [1440,1024,390,320]){
 if(width===390)await p.goto('http://127.0.0.1:3003/?lang=ar',{waitUntil:'domcontentloaded',timeout:90000});
 await p.setViewportSize({width,height:width===1440?960:900});
 const center=()=>box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
 await center();await p.waitForSelector('#technology-ecosystem[data-live]',{timeout:25000});await p.waitForTimeout(1000);await center();
 await p.waitForTimeout(8000);
 console.log(width,await box.evaluate(el=>{
 const rect=el.getBoundingClientRect();
 const items=[...el.querySelectorAll('[data-stack-tag]')];
 return {total:items.length,hidden:items.filter(t=>{const r=t.getBoundingClientRect();return r.top<rect.top-10||r.bottom>rect.bottom+10||r.right<0||r.left>innerWidth||getComputedStyle(t).visibility==='hidden'}).map(t=>t.innerText),height:rect.height,dir:el.dir,missing:items.filter(t=>!t.querySelector('img').naturalWidth).map(t=>t.innerText)}
 }));
 console.log(await box.evaluate(el=>({colors:[...new Set([...el.querySelectorAll("li button")].map(t=>getComputedStyle(t).backgroundColor))],waves:el.querySelector("svg").getAnimations({subtree:true}).map(a=>a.playState)})));
 await box.screenshot({path:process.env.TEMP+'/selection'+width+'.png',timeout:15000});
 if(width===1440){
 const target=box.getByRole('button',{name:'SuperFeliz',exact:true});
 await target.click({timeout:4000});await p.getByRole('dialog').waitFor({timeout:3000});console.log('details open');await p.keyboard.press('Escape');
 const pos=await target.boundingBox(),x=pos.x+pos.width/2,y=pos.y+pos.height/2;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+60,y-100,{steps:10});await p.waitForTimeout(250);
 console.log('drag',pos.y,(await target.boundingBox()).y);await p.mouse.up();
 }
 }
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForSelector('#technology-ecosystem:not([data-live])',{timeout:10000});console.log('reduced wave count',await box.locator('svg').first().evaluate(el=>el.getAnimations({subtree:true}).length));console.log('static',await box.getAttribute('data-live'),await tags.count())
 }finally{await b.close()}
})()



