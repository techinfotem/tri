function el(tag,par,text,cls){const e=document.createElement(tag);e.textContent=text||'';if(cls)e.className=cls;(par.appendChild?par:$(par)).appendChild(e);return e}
function btn(text,on,fn,off,par){const b=el('button',par||'#l',text,on?'on':'');b.disabled=!!off;b.onclick=fn;return b}
function card(title,img,stats,on,fn){const b=btn('',on,fn);b.className+=' card';el('img',b).src=img;el('b',b,title);for(const[name,v]of stats){const r=el('span',b,name);el('s',r).style.width=cl(v,6,100)*.5+'%'}}
const gunPic=w=>thumb('w'+w[0],s=>{const g=grp(s);gunModel(g,w);g.rotation.z=1.5708;g.position.x=-.2-w[9][0]/2},1.7,0);
const suitPic=i=>thumb('s'+i,s=>{const old=CFG.suit;CFG.suit=i;const j=rig({hero:1,trim:SUITS[i][2]});CFG.suit=old;pose(j,{t:0},1);j.root.rotation.y=.5;s.add(j.root)},3.6,1.05);
const foePic=c=>thumb('f'+c,s=>{const j=rig({trim:'#ff2a1e',k:c,liquid:c=='l'});pose(j,{t:1},1);s.add(j.root)},5,1.1);
function tab(name){$('nav').textContent='';$('#l').textContent='';$('#l').className=name=='Map'?'map':'';const paused=state=='pause';
for(const x of paused?['Armoury','Threats','Settings']:['Map','Armoury','Threats','Settings'])btn(x,x==name,()=>tab(x),0,'nav');
if(paused)btn('Resume battle',0,()=>{$('#m').style.display='none';state='play'},0,'nav');
const redo=()=>{save();world();if(paused){p.am=[WPN[CFG.w1][1],WPN[CFG.w2][1]];p.re=0}tab(name)};
const pick=(title,key,list)=>{el('h3','#l',title);for(const[t,v]of list)btn(t,CFG[key]===v,()=>{CFG[key]=v;if(key=='quality')quality();redo()})};
if(name=='Map'){unlocked=Math.max(unlocked,CFG.keep?CFG.open:0);LANDS.forEach((land,a)=>{el('h3','#l',(a+1)+'. '+land[0]+' : '+land[5]);for(let i=a*5;i<a*5+5;i++){const c=btn('',i==unlocked,()=>go(i),i>unlocked);el('b',c,(i>unlocked?'🔒 ':i<unlocked?'✔ ':'▶ ')+(i+1)+(i%5==4?' ☠':i%5==3?' 🚀':''));el('small',c,LV[i][0])}})}
if(name=='Armoury'){el('h3','#l','Suits: each changes looks, stats and Source power');SUITS.forEach((s,i)=>card(s[0]+' · '+s[8],suitPic(i),[['Armour',(1.4-s[4])*120],['Attack',(s[5]-.7)*140],['Speed',(s[7]-.6)*140],['Regen',s[6]*50]],CFG.suit==i,()=>{CFG.suit=i;redo()}));
for(const[title,key]of[['Primary weapon','w1'],['Second weapon (Swap)','w2']]){el('h3','#l',title);WPN.forEach((w,i)=>card(w[0],gunPic(w),[['Power',w[3]*w[4]/2.7],['Fuel',w[1]*1.3],['Fire rate',8/w[2]],['Blast',w[7]/3.2]],CFG[key]==i,()=>{CFG[key]=i;redo()}))}}
if(name=='Threats'){el('h3','#l','Termin units');for(const c in EN)card(EN[c],foePic(c),[['Toughness',T[c][0]/1.5],['Speed',T[c][1]/2.6],['Damage',T[c][3]*4]],0,()=>{});el('h3','#l','Land bosses');for(const l of LANDS)el('button','#l',l[6]+' : '+l[0])}
if(name=='Settings'){pick('Mode','team',[['Solo',0],['Duo',1],['Team-Index squad',3]]);pick('Atmosphere','sky',[['Mission default',0],...ATM.slice(1).map((a,i)=>[a[0],i+1])]);pick('Difficulty','diff',[['Easy',.5],['Soldier',1],['Nightmare',1.7]]);pick('Graphics','quality',[['Smooth',0],['Cinematic',1]]);pick('Sound','vol',[['On',1],['Off',0]]);pick('Vibration','vib',[['On',1],['Off',0]]);pick('Save campaign progress','keep',[['Off',0],['On',1]]);
el('h3','#l','Access key');const i=el('input','#l');i.value=CFG.key;i.placeholder='Type your key';const s=el('h3','#l');const show=()=>s.textContent=CFG.god?'Key accepted: Captain Rohit cannot die':'';show();i.oninput=()=>{CFG.key=i.value;CFG.god=i.value.trim().toUpperCase()=='ROHIT';save();show()}}}
$('#story div').innerHTML=['2091. Nuclear fire turned the sky red.','The Termins, machines from beyond, walk the ruins as giants.','Team-Index is humanity’s last army.','Captain Rohit carries the Source. Ten lands. Fifty battles.','End this war, Captain.'].map((s,i)=>'<p style="animation-delay:'+i*1.3+'s">'+s+'</p>').join('');
$('#story button').onclick=()=>$('#story').remove();
