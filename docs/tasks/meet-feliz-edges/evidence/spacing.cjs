const width=1913;
for(const mode of ['before','after']){
 const source=Array.from({length:width},(_,i)=>{
 const dx=i+.5-width/2,t=dx/(width/2),u=Math.max(0,(Math.abs(t)-.72)/.38),edge=u*u*(3-2*u);
 return width/2+(mode==='before'?dx*(1-.028*edge**2)/(1+.18*edge**2):dx*(1-.04*t**4));
 });
 let longest=0;
 for(let offset=0;offset<410;offset+=.25){
 let run=0;
 for(const x of source){run=(x+offset)%410<20?run+1:0;longest=Math.max(longest,run)}
 }
 console.log(mode,longest,'px maximum projected gap at 125%')
}
