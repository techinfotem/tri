const ren=new V.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
ren.outputEncoding=V.sRGBEncoding;ren.toneMapping=V.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=V.PCFSoftShadowMap;ren.toneMappingExposure=.62;
const cam3=new V.PerspectiveCamera(40,2,.1,120),studio=new V.Scene;
for(const[c,x,y,z]of[['#cfe8ff',0,5,3],['#19b8ff',-5,1,-2],['#ff7a30',5,0,-3]])mesh(studio,bx(3,3,.2),new V.MeshBasicMaterial({color:c}),x,y,z).lookAt(0,0,0);
const ENV=new V.PMREMGenerator(ren).fromScene(studio).texture;
const rp=new V.RenderPass(new V.Scene,cam3),comp=new V.EffectComposer(ren),bloom=new V.UnrealBloomPass(new V.Vector2(1024,512),1.05,.62,.72);
comp.addPass(rp);comp.addPass(bloom);comp.addPass(new V.ShaderPass(V.GammaCorrectionShader));
let au,halo,disc,hist=[],camX=6,stop=0;const dmg0=dmg;dmg=(...a)=>{stop=.05;hits=t<until?hits+1:1;until=t+1.8;dmg0(...a)};
function aura(x,y,t,pw){const q=au.geometry.attributes.position;for(let i=0;i<90;i++){const h=(t*(.55+i%5*.08)+i*.137)%1,an=i*2.4+t*1.8,r=.44-.2*h;q.setXYZ(i,x+Math.cos(an)*r,y+h*2.1,Math.sin(an)*r)}q.needsUpdate=true;
halo.position.set(x,y+1.15,-.5);halo.scale.set(1.7+pw+Math.sin(t*7)*.08,2.7+pw+Math.sin(t*5)*.14,1);disc.position.set(x,y+.02,0);disc.scale.setScalar(1+Math.sin(t*4)*.08)}
let scene,sun,hero,rain,sparks,ring,arc,M3=new Map,unlocked=0,shown=0,lastHp=100,last=0;
function world(){scene=new V.Scene;rp.scene=scene;M3=new Map;const l=state=='menu'?LV[0]:L,neon=l[4],bg=new V.Color(l[3]).multiplyScalar(.22);scene.background=bg;scene.fog=new V.FogExp2(bg,.032);scene.environment=ENV;
scene.add(new V.HemisphereLight('#9ab8d8','#08060a',.3));sun=new V.DirectionalLight('#ffe8da',1.25);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun,sun.target);const rim=new V.DirectionalLight(neon,.9);rim.position.set(-3,2,-5);scene.add(rim);
mesh(scene,bx(60,.5,5),new V.MeshStandardMaterial({color:'#0c1118',metalness:.6,roughness:.55,envMapIntensity:.25}),18,-.26).receiveShadow=true;const lit=mat('#000',0,1,neon,1.6),steel=mat('#1a212c',.9,.35);
for(const z of[-2.45,2.45])mesh(scene,bx(60,.04,.05),lit,18,0,z);for(let x=-8;x<46;x+=1.4)mesh(scene,bx(.04,.01,4.8),mat('#05070a'),x,0,0);
for(let x=-4;x<42;x+=3.5){mesh(scene,cy(.12,.18,3.4,8),steel,x,1.4,-3.2);mesh(scene,bx(.05,1.6,.05),lit,x,1.6,-3);glow(scene,neon,1.1,x,2.4,-2.95)}
mesh(scene,cy(.14,.14,60),steel,18,2.9,-3.4).rotation.z=Math.PI/2;
const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,64,128);for(let i=0;i<150;i++){g.fillStyle=R()<.3?neon:R()<.5?'#c9d8e8':'#26405a';g.fillRect((R()*10|0)*6+2,(R()*31|0)*4+1,3,2)}
const tex=new V.CanvasTexture(c),bm=new V.MeshStandardMaterial({color:'#121822',metalness:.7,roughness:.3,emissive:'#fff',emissiveIntensity:.45,emissiveMap:tex}),m=state=='menu'?0:n;
const geo=[bx(1,1,1),cy(.35,.5,1),cy(.2,.6,1,6),bx(1,1,1),cy(.45,.45,1,20),bx(1,1,1),bx(1,1,1),cy(.4,.55,1,8),tor(.5,.06),new V.OctahedronGeometry(.6)][m];
for(let i=0;i<90;i++){const h=2+R()*(m==3?6:11),w=1+R()*2,o=mesh(scene,geo,bm,R()*60-12,h/2-(m==3?7:2),-7-R()*30,w,m==8?w:h,w);o.castShadow=false;if(m==5)o.rotation.z=R()-.5;if(i%5==0)glow(scene,m==5||m==7?'#ff6a18':neon,3,o.position.x,h*.7,o.position.z+1.5)}
if(m==8)mesh(scene,sp(12,40),mat('#33224a',.1,.9),24,-4,-45);
if(m==5||m==6)for(let i=0;i<5;i++){const s=grp(scene,i*11-4,5+R()*2,-12);mesh(s,cy(.5,.9,5,6),steel).rotation.z=Math.PI/2;mesh(s,bx(1.6,.15,3),steel);glow(s,neon,1.6,-2.6)}
const pts=(N,col,size)=>{const q=new V.BufferGeometry;q.setAttribute('position',new V.BufferAttribute(new Float32Array(N*3),3));const o=new V.Points(q,new V.PointsMaterial({color:col,size,map:DOT,transparent:true,depthWrite:false,blending:V.AdditiveBlending}));o.frustumCulled=false;scene.add(o);return o};
rain=pts(700,m==7||m==5?'#ff8a30':'#8fc4ff',.05);const a=rain.geometry.attributes.position;for(let i=0;i<700;i++)a.setXYZ(i,R()*20-10,R()*8,R()*10-6);sparks=pts(400,'#ffb45a',.14);
const add3=new V.MeshBasicMaterial({color:'#8ee8ff',transparent:true,opacity:.45,blending:V.AdditiveBlending,side:V.DoubleSide,depthWrite:false});
ring=mesh(scene,tor(1,.04),add3);ring.visible=false;{const g=new V.BufferGeometry,c=new Float32Array(84),ix=[];for(let i=0;i<14;i++){const k=(1-i/14)**2;c.set([.1*k,.5*k,k,.6*k,.95*k,k],i*6);if(i<13){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
g.setIndex(ix);g.setAttribute('color',new V.BufferAttribute(c,3));g.setAttribute('position',new V.BufferAttribute(new Float32Array(84),3));
arc=mesh(scene,g,new V.MeshBasicMaterial({vertexColors:true,transparent:true,blending:V.AdditiveBlending,side:V.DoubleSide,depthWrite:false}));arc.frustumCulled=false;arc.visible=false;hist=[]}
hero=rig({hero:1,mat:mat('#0c1016',.8,.42),plate:mat('#1b232f',.95,.26),trim:'#19b8ff'});scene.add(hero.root);sky(neon);hero.root.traverse(o=>o.castShadow=true);au=pts(90,'#2fbcff',.075);halo=glow(scene,'#0b55c8',2);halo.material.opacity=.42;
disc=mesh(scene,new V.RingGeometry(.38,.5,48),add3);disc.rotation.x=-1.5708;
if(state!='menu'&&L[2]!='survive'&&!['titan','core','colossus'].includes(L[2])){mesh(scene,tor(1.3,.09),lit,35,1.4,-.6).rotation.y=1.2;glow(scene,neon,3,35,1.4,-.6)}}
let atmo=[];
function sky(neon){atmo=[];const add=(c,s,x,y,z,op)=>{const o=glow(scene,c,s,x,y,z);o.material.opacity=op;return o};
for(let i=0;i<16;i++){const x=R()*56-9,o=add(i%3?'#2a3a50':neon,8,x,R()*2,-3-R()*8,.16);atmo.push(t=>o.position.x=x+Math.sin(t*.25+i)*1.5)}
for(let i=0;i<6;i++){const o=mesh(scene,new V.ConeGeometry(1.3,18,16,1,true),new V.MeshBasicMaterial({color:neon,transparent:true,opacity:.045,blending:V.AdditiveBlending,depthWrite:false,side:V.DoubleSide}),i*9-4,7,-15);o.castShadow=false;atmo.push(t=>o.rotation.z=Math.sin(t*.4+i*2)*.55)}
for(let i=0;i<7;i++){const o=add('#ff5a14',4,i*7-4,1+i%3*2,-13,0);atmo.push(t=>{const k=(t*.3+i*.37)%1;o.material.opacity=Math.max(0,1-k*4);o.scale.setScalar(2+k*14)})}}
function make(o){const g=new V.Group;scene.add(g);
if(o.from){const c=o.from=='e'?'#ff3b30':'#38c8ff';mesh(g,bx(.34,.04,.04),mat('#000',0,1,c,3));glow(g,c,.4)}
else if(o.type){if(o.type=='med'){mesh(g,bx(.3,.2,.3),mat('#163',.5,.4,'#3f8'));glow(g,'#3f8',.8)}else{const w={laser:.14,crusher:1.2,bomb:1.2}[o.type]||2.2;g.warn=mesh(g,bx(w,.04,1.6),new V.MeshBasicMaterial({color:'#ff3322',transparent:true,opacity:.5}),0,.03);
g.act=o.type=='laser'?mesh(g,cy(.07,.07,7),mat('#000',0,1,'#ff2255',4),0,3.5):o.type=='crusher'?mesh(g,bx(1.2,.9,1.6),mat('#333b46'),0,4):o.type=='bomb'?mesh(g,cy(.15,.15,.6),mat('#222'),0,6):mesh(g,bx(2.2,.3,1.6),new V.MeshBasicMaterial({color:L[4],transparent:true,opacity:.45,blending:V.AdditiveBlending}),0,.15)}}
else if(o.k=='o'){mesh(g,cy(.45,.55,1.4),mat('#222c38'),0,.7);mesh(g,cy(.3,.3,.9),mat('#000',0,1,L[4],1.5),0,.9);for(const y of[.4,.9,1.4])mesh(g,tor(.5,.05),mat('#667'),0,y).rotation.x=1.57;glow(g,L[4],2,0,1)}
else if(o.k=='d'){const m=mat('#20252e');mesh(g,sp(.28),m,0,.9,0,1.3,.6,1);for(const q of[-1,1]){mesh(g,bx(.7,.04,.16),m,q*.55,.95);mesh(g,tor(.2,.025),m,q*.85,.95).rotation.x=1.57}glow(g,'#ff2a20',.6,0,.88,.3)}
else if(o.k=='core'){const m=mat('#1b0a24',.95,.2);g.eye=mesh(g,new V.IcosahedronGeometry(.8,1),mat('#220022',.6,.2,'#ff2ad4',1.2),0,2.6);g.rings=[1.3,1.7,2.1].map(r=>mesh(g,tor(r,.11),m,0,2.6));mesh(g,cy(.4,1.2,2,8),m,0,.8);glow(g,'#ff2ad4',5,0,2.6);const h=grp(g,0,2.6,.75);h.scale.setScalar(5.5);skull(h,m,'#ff2a40')}
else{const ally=o.k==null,boss=o.boss;g.j=rig(ally?{ally:1,mat:mat('#142231'),plate:mat('#2c465c'),trim:'#4ad8ff'}:{mat:mat(o.k=='l'?'#030405':'#15171b',1,o.k=='l'?.06:.34),plate:mat(T[o.k][5],1,o.k=='l'?.08:.3),trim:boss?L[4]:o.k=='l'?'#7dffd8':'#ff2a1e',liquid:o.k=='l'});g.add(g.j.root);g.scale.setScalar(ally?1:o.s);
if(boss||o.k=='h')for(const q of[-1,1]){mesh(g.j.torso,cy(.09,.14,.5,8),mat('#2a2f38'),q*.34,.72,-.12).rotation.z=-q*.5;glow(g.j.torso,L[4],.3,q*.46,.95,-.12)}}
return g}
function draw(dt,t){const menu=state=='menu',s=1-Math.exp(-dt*22),a=rain.geometry.attributes.position;
for(let i=0;i<700;i++)a.setY(i,(a.getY(i)-dt*(n==5||n==7?-1:7)+8)%8);a.needsUpdate=true;
for(const f of atmo)f(t);
if(intro>0){const core=VK[n]=='core',z=core?2:T[VK[n]][4],q=intro/3,y=core?2.6:1.68*z;cam3.position.set(40+(q-.5)*z*.8,y-.2,(core?5:1.5*z+.2)*(1+q*.45));cam3.lookAt(40,y-.05,0);sun.position.set(42,5,4);sun.target.position.set(40,0,0);if(vil.j){vil.j.root.rotation.y=.2;pose(vil.j,{t,wind:intro<1.6},s)}comp.render();return}
if(menu){hero.root.rotation.y=Math.sin(t*.6)*.8-.2;pose(hero,{t},s);hero.head.rotation.y=-hero.root.rotation.y*.35;aura(0,0,t,0);rain.position.x=0;sun.position.set(2,4,4);cam3.position.set(-.6,1.42,2.7);cam3.lookAt(-.6,1.16,0);comp.render();return}
const X=p.x/100,a2=p.act,u=a2?a2.t/a2.d:null;hero.root.position.set(X,(G-p.y)/100,0);hero.root.rotation.y+=(p.f*.95-hero.root.rotation.y)*s*.7;hero.head.rotation.y=-hero.root.rotation.y*.45;
pose(hero,{t,d:X,mv:Math.abs(p.vx)>330?2:Math.abs(p.vx)>30?1:0,air:p.y<G,low:p.crouch||p.land>0,slide:p.slide,gun:p.gun>0||p.re>0,u,combo:p.combo,hurt:p.hurt>0,fall:p.dead},s);
aura(X,(G-p.y)/100,t,a2&&a2.kind=='special'?1.6:p.en/250);
hist=[];arc.visible=false;
ring.visible=!!a2&&a2.kind=='special';if(ring.visible){ring.position.set(X,1,0);ring.scale.setScalar(.2+u*4.2)}
const seen=new Set;for(const o of[...E,...A,...B,...Z]){seen.add(o);let g=M3.get(o);if(!g)M3.set(o,g=make(o));
g.position.set(o.x/100,o.from?(G-o.y)/100:0,0);
if(o.from)g.rotation.z=Math.atan2(-o.vy,o.vx);
else if(o.type){if(g.act){const on=o.t>1;g.warn.visible=!on;g.act.visible=on||o.type=='bomb'&&o.t>0||o.type=='crusher';if(o.type=='bomb')g.act.position.y=Math.max(.3,6-o.t*6);if(o.type=='crusher')g.act.position.y=on?.5:4}}
else if(o.k=='d'){g.position.y=(G-o.y)/100;g.rotation.y=o.f*1.2}
else if(o.k=='core'){g.eye.rotation.y=t;g.rings.forEach((r,i)=>r.rotation.set(t*(i+1)*.4,t*.7+i,0));g.scale.setScalar(o.die?o.die/2:o.wind>0?1.08:1)}
else if(g.j){g.j.root.rotation.y+=(o.f*1.15-g.j.root.rotation.y)*s;pose(g.j,{t:o.t,d:o.x/100,mv:o.mv?1:0,gun:o.k==null||o.k=='s',wind:o.wind>0,u:o.swing>0&&o.move=='melee'?1-o.swing*4:null,hurt:o.st>0,fall:o.die?(o.boss?2:.6)-o.die+.01:0},s)}}
for(const[o,g]of M3)if(!seen.has(o)){scene.remove(g);M3.delete(o)}
const q=sparks.geometry.attributes.position;for(let i=0;i<400;i++){const f=F[i];f?q.setXYZ(i,f.x/100,(G-f.y)/100,.2):q.setXYZ(i,0,-99,0)}q.needsUpdate=true;
camX+=(cl(X+1.2+p.f*.6,4.5,31.5)-camX)*(1-Math.exp(-dt*5));const cx=camX,k3=shake*.006;const cz=E.some(e=>e.boss)?9:6.2;cam3.position.set(cx-.6+(R()-.5)*k3,2+(R()-.5)*k3,cz);cam3.lookAt(cx,cz>7?1.6:.95,0);rain.position.x=cx;sun.position.set(X+3,8,5);sun.target.position.set(X,0,0);comp.render();hud()}
function hud(){const w=(i,v)=>$(i).style.width=cl(v,0,100)+'%';w('#hp',p.hp);w('#ar',p.ar/.6);w('#en',p.en);$('#am').textContent=(p.w?'Scatter ':'Rifle ')+(p.re?'reloading':p.am[p.w]);
$('#ob').textContent=L[0]+': '+L[1]+(L[2]=='survive'?' ('+Math.max(0,60-t|0)+'s)':'');const b=E.find(e=>e.boss);$('#boss').hidden=!b;if(b){$('#boss span').textContent=L[0]+' boss, phase '+b.ph;w('#bf',b.hp/b.max*100)}
$('#combo').textContent=hits>1&&t<until?hits+' hits':'';if(p.hp<lastHp&&navigator.vibrate)navigator.vibrate(40);lastHp=p.hp;
if(state=='won'&&!shown){shown=1;unlocked=Math.max(unlocked,Math.min(9,n+1));panel(n==9?'The Termins are offline':'Mission complete',n==9?'Play again':'Next mission')}}
function panel(title,btn){$('#msg').hidden=false;$('#mt').textContent=title;$('#nx').textContent=btn}
const VK=['a','h','colossus','g','l','a','s','titan','h','core'],VN=['Night Stalker','Iron Butcher','Tide Colossus','Sky Reaper','Liquid Wraith','Death Runner','Dead Eye','Titan War Engine','Orbital Butcher','The Command Core'];
let intro=0,vil,hits=0,until=0;
const IC={KeyJ:'M19 3l2 2-11 11-3 1 1-3zM5 15l4 4M3 21l3-3',KeyL:'M12 5a7 7 0 1 0 .1 0M12 2v6M12 16v6M2 12h6M16 12h6',Space:'M4 6l6 6-6 6M13 6l6 6-6 6',KeyW:'M5 12l7-7 7 7M5 19l7-7 7 7',KeyK:'M12 2l2 7 7-2-5 5 5 5-7-2-2 7-2-7-7 2 5-5-5-5 7 2z',KeyE:'M13 2L4 14h7l-1 8 9-12h-7z',KeyQ:'M4 8h14l-4-4M20 16H6l4 4',pa:'M8 5v14M16 5v14'};
const svg=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
function go(i){start(i);shown=0;k={};$('#h').hidden=false;$('#msg').hidden=true;world();intro=3;vil=make({k:VK[n],boss:VK[n].length>1,s:T[VK[n]][4]});vil.position.set(40,0,0);$('#h').hidden=true;$('#intro').hidden=false;$('#intro h2').textContent=VN[n];$('#intro p').textContent='Mission '+(n+1)+': '+L[1]+'. Tap to skip.';try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
function menu(){state='menu';intro=0;$('#intro').hidden=true;$('#m').style.display='block';$('#h').hidden=true;$('#msg').hidden=true;$('#l').textContent='';
LV.forEach((l,i)=>{const b=document.createElement('button');b.textContent=(i+1)+'. '+(i>unlocked?'Locked':l[0]);b.disabled=i>unlocked;b.onclick=()=>go(i);$('#l').appendChild(b)});world()}
$('#pa').onclick=()=>{state='pause';panel('Paused','Resume')};$('#ex').onclick=menu;$('#nx').onclick=()=>{if(state=='pause'){state='play';$('#msg').hidden=true}else go(n<9?n+1:0)};
for(const b of document.querySelectorAll('[data-k]')){const c=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();k[c]=hit[c]=1};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>delete k[c]}
{const pad=$('#pad');let id=null,x,y;const set=(c,v)=>{if(v&&!k[c])hit[c]=1;v?k[c]=1:delete k[c]},move=(dx,dy)=>{$('#stick s').style.transform=`translate(${cl(dx,-45,45)}px,${cl(dy,-45,45)}px)`;set('KeyW',dy<-45);set('KeyD',dx>12);set('KeyA',dx<-12);set('ShiftLeft',Math.abs(dx)>55);set('KeyS',dy>40)};
pad.onpointerdown=e=>{id=e.pointerId;x=e.clientX;y=e.clientY;pad.setPointerCapture(id)};pad.onpointermove=e=>{if(e.pointerId===id)move(e.clientX-x,e.clientY-y)};pad.onpointerup=pad.onpointercancel=()=>{id=null;move(0,0)}}
onkeydown=e=>{if(!e.repeat)hit[e.code]=1;k[e.code]=1};onkeyup=e=>delete k[e.code];onblur=()=>{k={}};
function size(){ren.setSize(innerWidth,innerHeight,false);comp.setSize(innerWidth,innerHeight);cam3.aspect=innerWidth/innerHeight;cam3.updateProjectionMatrix()}onresize=size;size();state='load';
for(const b of document.querySelectorAll('[data-k]')){b.setAttribute('aria-label',b.textContent);b.innerHTML=svg(IC[b.dataset.k])}$('#pa').innerHTML=svg(IC.pa);for(const a of document.querySelectorAll('.av'))a.src=FACE;$('#intro').onpointerdown=()=>intro=.001;loadModels().then(menu).catch(e=>$('#l').textContent='Could not load characters: '+(e.message||e));
function loop(ms){const dt=Math.min(.033,(ms-last)/1000);last=ms;if(intro>0){intro-=dt;if(intro<=0){intro=0;scene.remove(vil);$('#intro').hidden=true;$('#h').hidden=false}}else if(stop>0)stop-=dt;else if(state=='play')update(dt);if(state!='pause'&&state!='load')draw(dt,ms/1000);hit={};requestAnimationFrame(loop)}requestAnimationFrame(loop);
