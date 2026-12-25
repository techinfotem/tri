const CFG={god:false,key:'',diff:1,quality:1,vol:1,vib:1,suit:0,w1:0,w2:1};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('tri')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('tri',JSON.stringify(CFG))}catch(e){}};
// name, magazine, cooldown, damage, shots, speed, pierce, blast radius, colour
const WPN=[['Pulse Rifle',30,.12,14,1,1300,0,0,'#38c8ff'],['Scatter Cannon',8,.5,13,7,1100,0,0,'#ffb52e'],['Rail Lance',5,.75,120,1,2600,1,0,'#c070ff'],['Plasma Launcher',4,.9,75,1,800,0,180,'#3dff9a']];
// name, armour tint, glow, perk, damage taken, damage dealt, core regen
const SUITS=[['Index Prime','#47639c','#19b8ff','balanced',1,1,1],['Crimson Warden','#b0342c','#ff5a3c','+30% damage',1,1.3,1],['Aurum Guard','#d9a93f','#ffd25a','+25% defence',.75,1,1],['Frost Runner','#cfe2f2','#8ff6ff','2x core regen',1,1,2],['Night Phantom','#24242c','#a060ff','+15% attack and defence',.85,1.15,1]];
$('#story div').innerHTML=['2091. The sky over Earth turned red.','The Termins, a machine army from beyond, took our cities in a single night.','One force still stands: Team-Index.','Its captain is Rohit. His armour carries the Source, the one power the Termins fear.','Ten missions lead to the Dark Core. End this war, Captain.'].map((s,i)=>'<p style="animation-delay:'+i*1.3+'s">'+s+'</p>').join('');
$('#story button').onclick=()=>$('#story').remove();
function el(tag,par,text){const e=document.createElement(tag);e.textContent=text||'';$(par).appendChild(e);return e}
function btn(text,on,fn,off,par){const b=el('button',par||'#l',text);b.className=on?'on':'';b.disabled=!!off;b.onclick=fn}
function tab(t){$('nav').textContent='';$('#l').textContent='';for(const x of['Missions','Armoury','Settings'])btn(x,x==t,()=>tab(x),0,'nav');
const pick=(title,key,list,after)=>{el('h3','#l',title);for(const[name,v]of list)btn(name,CFG[key]===v,()=>{CFG[key]=v;save();after&&after();tab(t)})};
if(t=='Missions')LV.forEach((l,i)=>btn((i+1)+'. '+(i>unlocked?'Locked':l[0]+': '+l[1]),i==unlocked,()=>go(i),i>unlocked));
if(t=='Armoury'){pick('Suit','suit',SUITS.map((s,i)=>[s[0]+': '+s[3],i]),world);const w=WPN.map((w,i)=>[w[0],i]);pick('Primary weapon','w1',w);pick('Secondary weapon (Swap)','w2',w)}
if(t=='Settings'){pick('Difficulty','diff',[['Recruit',.5],['Soldier',1],['Nightmare',1.7]]);pick('Graphics','quality',[['Smooth',0],['Cinematic',1]],()=>{quality();world()});pick('Sound','vol',[['On',1],['Off',0]]);pick('Vibration','vib',[['On',1],['Off',0]]);
el('h3','#l','Access key');const i=el('input','#l');i.value=CFG.key;i.placeholder='Type your key';const s=el('h3','#l');const show=()=>s.textContent=CFG.god?'Key accepted: Captain Rohit cannot die':'';show();
i.oninput=()=>{CFG.key=i.value;CFG.god=i.value.trim().toUpperCase()=='ROHIT';save();show()}}}
