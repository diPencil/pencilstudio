const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{for(const [width,lang] of [[1280,'en'],[390,'ar']]){
const p=await b.newPage({viewport:{width,height:850},reducedMotion:width===390?'reduce':'no-preference'});
await p.addInitScript(()=>{
 const orig=CanvasRenderingContext2D.prototype.drawImage;
 window.rows=[new Set(),new Set(),new Set()];
 CanvasRenderingContext2D.prototype.drawImage=function(image,...args){
 if(image instanceof HTMLImageElement&&image.src.includes('/meet-feliz/')){
 const mid=args[1]+args[3]/2-this.canvas.height/2;
 window.rows[Math.sign(Math.round(mid))+1].add(image.src.split('/').pop());
 }
 return orig.call(this,image,...args)
 }
});
await p.goto('http://127.0.0.1:3003/?lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
const box=p.locator('#super-feliz'),btn=box.locator('button'),canvas=box.locator('canvas');
await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
await btn.waitFor({timeout:25000});
await p.waitForTimeout(650);
await box.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
await p.evaluate(()=>document.fonts.ready);
const sample=()=>canvas.evaluate(el=>el.getContext('2d').getImageData(60,60,100,100).data.join(''));
console.log(width,await box.locator('h2').innerText(),await btn.getAttribute('aria-label'));
if(width===1280)await btn.click();
const a=await sample();await p.waitForTimeout(300);assert.equal(a===await sample(),true);
assert.equal(await box.evaluate(el=>getComputedStyle(el,'::before').content),'none');await box.screenshot({path:process.env.TEMP+'/wall'+width+'.png'});
const rect=await canvas.boundingBox();await p.mouse.move(100,rect.y+120);await p.mouse.down();await p.mouse.move(220,rect.y+120,{steps:5});await p.mouse.up();assert.notEqual(a===await sample(),true);
await btn.click();const c=await sample();await p.waitForTimeout(450);assert.notEqual(c===await sample(),true);
const rows=await p.evaluate(()=>window.rows.map(set=>Array.from(set)));
console.log(rows);
rows.forEach((row,i)=>{assert(row.length);row.forEach(src=>assert.equal(/^feliz|^superfeliz/.test(src),i===1))});
assert.deepEqual(await box.locator('a').evaluateAll(links=>links.map(el=>el.getAttribute('href'))),['/superfeliz','/askfeliz']);
console.log('pause drag resume and image placement passed');await p.close()
}}finally{await b.close()}
})()


