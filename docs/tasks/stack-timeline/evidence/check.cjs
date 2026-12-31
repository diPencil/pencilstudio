const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
(async()=>{const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{
const assert=require('node:assert/strict')
const p=await b.newPage({viewport:{width:1530,height:960}});await p.goto('http://127.0.0.1:3003/?lang=en',{waitUntil:'domcontentloaded',timeout:120000});
const box=p.locator('#technology-ecosystem')
await box.waitFor({timeout:90000})
await p.evaluate(()=>document.fonts.ready)
for (const width of [1530,1024,390]){
 await p.setViewportSize({width,height:960})
 await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await p.waitForTimeout(width===1530?10200:1100)
 const rects=await box.evaluate(el=>['h2','[data-solid] p','[data-solid] a'].map(s=>{const {x,y,right,bottom}=el.querySelector(s).getBoundingClientRect();return {x,y,right,bottom}}))
 console.log(width,rects)
 if(width!==1024)await box.screenshot({path:__dirname+'/preview'+width+'.png',scale:'css',timeout:60000})
 const [h,d,a]=rects
 const items=box.locator('ol li')
 assert.equal(await items.count(),5)
 console.log(await items.allTextContents())
 const first=await items.first().boundingBox(),last=await items.last().boundingBox()
 assert(first.y>=d.bottom&&first.y===last.y&&last.x+last.width<=width)
 if(width<=950)assert(a.y>=last.y+last.height)
 assert(width>950?h.right<=d.x&&Math.abs(h.x-a.x)<2&&a.y>=h.bottom:h.bottom<=d.y)
 assert((width>950||a.y>=d.bottom)&&a.right<=width)
}
}finally{await b.close()}})()



