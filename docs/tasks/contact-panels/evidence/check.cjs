const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
(async()=>{const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{
const assert=require('node:assert/strict')
for(const [page,id,count] of [['about','lets-talk',4],['superfeliz','pro',3]]){
 const p=await b.newPage({viewport:{width:1440,height:900}})
 await p.goto('http://127.0.0.1:3003/'+page+'?lang=en#'+id,{waitUntil:'domcontentloaded',timeout:90000})
 const box=p.locator('#'+id)
 await box.waitFor({timeout:60000})
 for(const width of [1440,390]){
 await p.setViewportSize({width,height:900})
 await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await p.waitForTimeout(2000)
 const links=await box.locator('a').evaluateAll(list=>list.map(a=>{const r=a.getBoundingClientRect();return [a.getAttribute('href'),r.x,r.right,r.y]}))
 console.log(page,width,links)
 assert(links.length===count&&links.every(l=>l[1]>=0&&l[2]<=width))
 await box.screenshot({path:__dirname+'/'+page+width+'.png',timeout:45000})
 }
 await p.close()
}
}finally{await b.close()}})()
