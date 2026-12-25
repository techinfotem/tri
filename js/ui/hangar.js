// full-screen hangar with a live 3D preview
let hg=null;const HG={Suits:[SUITS,'suit'],Primary:[WPN,'w1'],Secondary:[WPN,'w2'],Ships:[SHIPS,'ship']};
function hangar(kind,sel){const[list,key]=HG[kind];sel=sel===undefined?CFG[key]:sel;const it=list[sel],neon=kind=='Suits'?it[2]:kind=='Ships'?it[1]:it[8];if(hg)free(hg.sc);
const sc=new V.Scene;sc.background=new V.Color('#02060e');sc.environment=ENV;sc.add(new V.HemisphereLight('#bfe0ff','#100820',.7));for(const[c,x,z]of[['#ffffff',2,3],[neon,-3,-2]]){const d=new V.DirectionalLight(c,1.4);d.position.set(x,2,z);sc.add(d)}
for(const r of[.8,1.1,1.45])mesh(sc,tor(r,.01),glowMat(neon)).rotation.x=1.5708;const spin=grp(sc);let j=null;
if(kind=='Suits'){const old=CFG.suit;CFG.suit=sel;j=rig({hero:1,trim:neon});CFG.suit=old;pose(j,{t:0},1);spin.add(j.root)}
else if(kind=='Ships'){const s=battleship(neon,sel);s.position.y=1;s.rotation.z=.12;spin.add(s)}
else{const holder=grp(spin,0,1.05);holder.scale.setScalar(1.7);const gun=gunModel(grp(holder),it);gun.rotation.z=1.5708;gun.position.x=-.15-it[9][0]/2}
hg={sc,spin,j,kind};$('#m').style.display='none';const u=$('#hg');u.hidden=false;u.textContent='';
const bar=el('div',u,'','bar');for(const x in HG)btn(x,x==kind,()=>hangar(x),0,bar);btn('Close',0,closeHangar,0,bar);
const col=el('div',u,'','col');list.forEach((v,i)=>btn((CFG[key]==i?'✔ ':'')+v[0],i==sel,()=>hangar(kind,i),0,col));
const info=el('div',u,'','info');el('h2',info,it[0]);const rows=kind=='Suits'?[['Perk',it[3]],['Source power',it[8]],['Damage taken',Math.round(it[4]*100)+'%'],['Attack',Math.round(it[5]*100)+'%'],['Speed',Math.round(it[7]*100)+'%']]:kind=='Ships'?[['Speed',Math.round(it[2]*100)+'%'],['Gun ports',it[3]]]:[['Power',it[3]*it[4]],['Fuel',it[1]],['Rate',(1/it[2]).toFixed(1)+'/s'],['Blast',it[7]||'none'],['Pierce',it[6]?'yes':'no']];
for(const[a,b]of rows)el('p',info,a+': '+b);btn(CFG[key]==sel?'Equipped':'Equip',1,()=>{CFG[key]=sel;save();sfx('rail');hangar(kind,sel)},0,info)}
function closeHangar(){const paused=state=='pause';free(hg.sc);hg=null;bloom.strength=.7;$('#hg').hidden=true;world();if(paused){p.am=[WPN[CFG.w1][1],WPN[CFG.w2][1]];p.re=0}$('#m').style.display='block';tab(paused?'Settings':'Map')}
function hangarFrame(dt,t){hg.spin.rotation.y+=dt*.7;if(hg.j)pose(hg.j,{t},.2);rp.scene=hg.sc;bloom.strength=.18;const s=hg.kind=='Suits';cam3.position.set(-.1,s?1.35:1.6,s?3.7:4);cam3.lookAt(-.1,s?.95:1,0);comp.render()}
const tab1=tab;tab=name=>name=='Hangar'?hangar('Suits'):tab1(name);
