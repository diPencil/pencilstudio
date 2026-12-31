const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
(async()=>{const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{
const p=await b.newPage({viewport:{width:1530,height:750},deviceScaleFactor:1.25});
await p.addInitScript(()=>{
 const orig=CanvasRenderingContext2D.prototype.drawImage;
 window.wallCalls=0;
 CanvasRenderingContext2D.prototype.drawImage=function(...args){if(this.canvas.id==='perf-wall')window.wallCalls++;return orig.apply(this,args)}
});
await p.goto('http://127.0.0.1:3003/',{waitUntil:'domcontentloaded',timeout:90000});
await p.waitForSelector('#super-feliz canvas',{state:'attached'});
await p.waitForTimeout(5500);console.log(await p.evaluate(async()=>{
const stack=document.querySelector('#technology-ecosystem'),wall=document.querySelector('#super-feliz canvas');
wall.id='perf-wall';
window.scrollTo({top:stack.getBoundingClientRect().top+scrollY-200,behavior:'instant'});
const times=[];let last=performance.now(),start=last;
return new Promise(resolve=>{
function measure(t){
 if(t>last)times.push(t-last);last=t;
 if(t-start<6000)return requestAnimationFrame(measure);
 times.sort((a,b)=>a-b);
 resolve({visibleTags:[...stack.querySelectorAll("li")].filter(t=>t.getBoundingClientRect().bottom>stack.getBoundingClientRect().top).length,width:innerWidth,frames:times.length,elapsed:t-start,median:times[Math.floor(times.length*.5)],p95:times[Math.floor(times.length*.95)],wallCalls:window.wallCalls,wallTop:wall.getBoundingClientRect().top,live:stack.hasAttribute('data-live')})
}requestAnimationFrame(measure)
})}))
}finally{await b.close()}})()

