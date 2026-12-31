const {chromium}=require("C:/Users/mahmo/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
for(const [width,lang] of [[1440,'en'],[390,'ar'],[390,'en'],[1440,'ar'],[320,'en'],[980,'en'],[320,'ar']]){
 const p=await b.newPage({viewport:{width,height:860}});
 p.on("pageerror",e=>console.log(e.message.slice(0,140)));
 p.setDefaultTimeout(5000);
 await p.goto('http://127.0.0.1:3003/superfeliz?lang='+lang,{waitUntil:'domcontentloaded',timeout:90000});
 const hero=p.locator('section[data-dir='+ (lang==='ar'?'rtl':'ltr')+']').first();
 await hero.waitFor({timeout:25000});
 await p.evaluate(()=>document.fonts.ready);
 await p.waitForTimeout(950);
 console.log(width,lang,await hero.evaluate(h=>[h.offsetHeight,h.scrollWidth,h.querySelector("header").scrollWidth,h.querySelector("h1").offsetHeight,h.querySelector("p:last-of-type")?.offsetHeight]));
 const shot=async id=>p.screenshot({path:process.env.TEMP+'/sfcheck-'+width+lang+id+'.png'});
 await shot('');
 if(width===320){
 await p.emulateMedia({reducedMotion:'reduce'});
 console.log('reduced motion',await hero.evaluate(h=>h.getAnimations({subtree:true}).length));
 await p.getByRole('button',{name:lang==='ar'?'فيليز أوبر':'Feliz Oper'}).first().click({timeout:2000}).catch(()=>console.log('check localized button'));
 console.log('selected',await p.locator('[aria-pressed=true]').first().innerText());
 }
 if(width===980){
 await hero.getByRole('link',{name:'Ask Feliz',exact:true}).click();
 await p.waitForURL('**/askfeliz*',{timeout:25000});console.log('Chat',p.url());
 }
 if(width===1440 && lang==='en'){
 const star=hero.locator('a[href="#models"]').first();
 await star.hover();await p.waitForTimeout(440);await shot('hover');
 await p.keyboard.press('Escape');await p.waitForTimeout(300);console.log('dismissed',await hero.getByText('Your next idea').isHidden());
 await hero.getByRole('button',{name:'Models',exact:true}).click();await p.waitForTimeout(350);await shot('menu');console.log('menu',await hero.getByText('Feliz Pro').isVisible());
 await p.keyboard.press('Escape');await p.mouse.move(30,50);
 await hero.getByText('Meet the family',{exact:true}).last().click();await p.waitForTimeout(1300);console.log(p.url(),await p.locator('header').count());await shot('scroll');
 }
 if(width===390 && lang==='en'){
 await hero.getByRole('button',{name:'Menu',exact:true}).click();await p.waitForTimeout(300);console.log("mobile links",await p.getByRole('menuitem').count());await p.keyboard.press('Escape');await p.waitForTimeout(300);
 await hero.getByText('العربية').click();await p.locator('section[data-dir=rtl]').waitFor();console.log('RTL switch passed');
 }
 await p.close();
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
