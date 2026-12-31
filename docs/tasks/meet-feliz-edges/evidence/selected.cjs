const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const fs=require('fs');
(async()=>{
const b=await chromium.launch({args:["--disable-accelerated-2d-canvas"],executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
try{
const p=await b.newPage({viewport:{width:1530,height:720},deviceScaleFactor:1.25});
await p.route('http://localhost:3339/**',route=>{
 const path=new URL(route.request().url()).pathname;
 return path==='/'?route.fulfill({contentType:'text/html',body:'<style>body{margin:0}canvas{width:100%;height:690px}</style><canvas></canvas>'}):route.fulfill({path:'public'+path})
});
await p.goto('http://localhost:3339/');
await p.addScriptTag({content:'var exports={};'+fs.readFileSync(process.env.TEMP+'/wall-loop/feliz-wall.js','utf8')});
const max=await p.evaluate(async()=>{
 const c=document.querySelector('canvas');
 await exports.createWall(c,new AbortController().signal);
 const ctx=c.getContext('2d');
 c.setPointerCapture=()=>{};c.hasPointerCapture=()=>true;
 const move=(type,x)=>c.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:345,isPrimary:true,pointerId:1}));
 move('pointerdown',1400);
 const max=[0,0];
 for(const i of [0, 20, 40, 60, 80, 100, 164, 220, 300, 328, 1312]){
 move('pointermove',1400-i);
 for(const side of [0,1]){
 const pixels=ctx.getImageData(side?c.width-250:0,c.height/2,250,1).data;
 let run=0;
 for(let j=0;j<pixels.length;j+=4){
 run=pixels[j]===247&&pixels[j+1]===245&&pixels[j+2]===241?run+1:0;
 max[side]=Math.max(max[side],run);
 }
 }
 }
 return max;
});
console.log('11 positions, 1913px canvas. Maximum continuous background in side strips (left, right)',max);
require('assert')(Math.max(...max)<=26);
await p.screenshot({path:__dirname+'/selected.png'});
}finally{await b.close()}
})()


