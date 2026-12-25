// direction arrow, sound settings, scroll memory, smooth-play guard
const arrow=el('div','#h','');arrow.id='dir';const hud0=hud;
hud=()=>{hud0();const e=E.filter(e=>!e.die).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],boss=['colossus','titan','core'].includes(L[2]);
const x=e?e.x:boss?1800:L[2]=='survive'?p.x:END,dx=x-p.x;arrow.textContent=L[2]!='flight'&&Math.abs(dx)>550?(dx>0?'▶▶':'◀◀'):''};
const tab0=tab;let lastTab='';tab=name=>{const y=$('#m').scrollTop;tab0(name);if(name=='Settings')for(const[title,key]of[['Voice','voice']]){el('h3','#l',title);for(const[t,v]of[['On',1],['Off',0]])btn(t,CFG[key]===v,()=>{CFG[key]=v;save();if(!v&&window.speechSynthesis)speechSynthesis.cancel();tab(name)})}if(name=='Settings')for(const[title,key]of[['Music volume','mv'],['Effects volume','fv']]){el('h3','#l',title);const r=el('input','#l');r.type='range';r.max=1;r.step=.1;r.value=CFG[key];r.oninput=()=>{CFG[key]=+r.value;save()};r.onchange=()=>sfx('laser')}$('#m').scrollTop=name==lastTab?y:0;lastTab=name};
const cfg0=$('#cfg').onclick;$('#cfg').onclick=()=>{$('#h').hidden=true;cfg0()};
let slow=0,prev=0;(function watch(ms){const d=ms-prev;prev=ms;if(state=='play'&&!cine&&d<500){slow=slow*.97+(d>36?.03:0);if(slow>.6&&CFG.quality){CFG.quality=0;quality();slow=0}}requestAnimationFrame(watch)})(0);
