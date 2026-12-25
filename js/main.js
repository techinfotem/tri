const ren=new V.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));
ren.outputEncoding=V.sRGBEncoding;ren.toneMapping=V.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.toneMappingExposure=.62;
const cam3=new V.PerspectiveCamera(40,2,.1,120),studio=new V.Scene;
for(const[c,x,y,z]of[['#cfe8ff',0,5,3],['#19b8ff',-5,1,-2],['#ff7a30',5,0,-3]])mesh(studio,bx(3,3,.2),new V.MeshBasicMaterial({color:c}),x,y,z).lookAt(0,0,0);
const ENV=new V.PMREMGenerator(ren).fromScene(studio).texture;
const rp=new V.RenderPass(new V.Scene,cam3),comp=new V.EffectComposer(ren),bloom=new V.UnrealBloomPass(new V.Vector2(512,256),.7,.5,.8);
comp.addPass(rp);comp.addPass(bloom);comp.addPass(new V.ShaderPass(V.GammaCorrectionShader));
let au,halo,disc,hist=[],camX=6,stop=0;const dmg0=dmg;dmg=(...a)=>{const e=a[0];if(a[2]&&!(p.beam>0))stop=.04;if(e.hp>0&&e.hp<=a[1]&&!e.lives)p.src=Math.min(100,p.src+17);hits=t<until?hits+1:1;until=t+1.8;dmg0(...a)};
function aura(x,y,t,pw){const q=au.geometry.attributes.position;for(let i=0;i<90;i++){const h=(t*(.55+i%5*.08)+i*.137)%1,an=i*2.4+t*1.8,r=.44-.2*h;q.setXYZ(i,x+Math.cos(an)*r,y+h*2.1,Math.sin(an)*r)}q.needsUpdate=true;
halo.position.set(x,y+1.15,-.5);halo.scale.set(1.7+pw+Math.sin(t*7)*.08,2.7+pw+Math.sin(t*5)*.14,1);disc.position.set(x,y+.02,0);disc.scale.setScalar(1+Math.sin(t*4)*.08)}
let scene,sun,hero,rain,sparks,ring,arc,M3=new Map,unlocked=0,shown=0,lastHp=100,last=0;
function world(){if(scene)free(scene);booms=[];scene=new V.Scene;rp.scene=scene;M3=new Map;const l=state=='menu'?LV[0]:L,neon=l[4],bg=new V.Color(l[3]).multiplyScalar(.22);scene.background=bg;scene.fog=new V.FogExp2(bg,.032);scene.environment=ENV;
scene.add(new V.HemisphereLight('#9ab8d8','#08060a',.3));sun=new V.DirectionalLight('#ffe8da',1.25);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun,sun.target);const rim=new V.DirectionalLight(neon,.9);rim.position.set(-3,2,-5);scene.add(rim);
mesh(scene,bx(60,.5,5),floorMat(),18,-.26).receiveShadow=true;const lit=mat('#000',0,1,neon,1.6),steel=mat('#1a212c',.9,.35);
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
hero=rig({hero:1,mat:mat('#0c1016',.8,.42),plate:mat('#1b232f',.95,.26),trim:SUITS[CFG.suit][2]});scene.add(hero.root);sky(neon);epic(neon);dress(state=='menu'?0:n,neon);hero.root.traverse(o=>o.castShadow=true);au=pts(90,'#2fbcff',.075);halo=glow(scene,'#0b55c8',2);halo.material.opacity=.42;
disc=mesh(scene,new V.RingGeometry(.38,.5,48),add3);disc.rotation.x=-1.5708;
if(state!='menu'&&L[2]!='survive'&&!['titan','core','colossus'].includes(L[2])){mesh(scene,tor(1.3,.09),lit,35,1.4,-.6).rotation.y=1.2;glow(scene,neon,3,35,1.4,-.6)}}
let atmo=[];
function sky(neon){atmo=[];const add=(c,s,x,y,z,op)=>{const o=glow(scene,c,s,x,y,z);o.material.opacity=op;return o};
for(let i=0;i<16;i++){const x=R()*56-9,o=add(i%3?'#2a3a50':neon,8,x,R()*2,-3-R()*8,.16);atmo.push(t=>o.position.x=x+Math.sin(t*.25+i)*1.5)}
for(let i=0;i<6;i++){const o=mesh(scene,new V.ConeGeometry(1.3,18,16,1,true),new V.MeshBasicMaterial({color:neon,transparent:true,opacity:.045,blending:V.AdditiveBlending,depthWrite:false,side:V.DoubleSide}),i*9-4,7,-15);o.castShadow=false;atmo.push(t=>o.rotation.z=Math.sin(t*.4+i*2)*.55)}
for(let i=0;i<7;i++){const o=add('#ff5a14',4,i*7-4,1+i%3*2,-13,0);atmo.push(t=>{const k=(t*.3+i*.37)%1;o.material.opacity=Math.max(0,1-k*4);o.scale.setScalar(2+k*14)})}}
const STORY=['2091. The Termins seized the city in a single night. Captain Rohit goes in first.','Every Termin is born here. Destroy the production cores.','Liquid metal is rising from the harbour. Something huge leads it.','The sky bridges are the only road to the lab. Hover when they swarm.','The Termins are building a weapon powered by the Source.','Team-Index is surrounded. Hold for sixty seconds.','The resistance moves at dawn. Lead your soldiers forward.','The Titan War Engine guards the forge. Bring it down.','The command signal comes from orbit. Cut the arrays.','The Source is awake. End the Termins, Captain.'];
let beam,jets,palm,set=[];
function epic(neon){const M=(c,e,i)=>mat(c,.95,.25,e,i),add=(c,o)=>new V.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:V.AdditiveBlending,depthWrite:false,side:V.DoubleSide});set=[];
const ship=grp(scene,14,9,-20);mesh(ship,cy(3,7,1.1,10),M('#0b0d12'));mesh(ship,cy(1.6,2.6,1.2,10),M('#151a22'),0,1);for(const r of[4,5.6,7])mesh(ship,tor(r,.07),M('#000','#ff2418',3),0,-.3).rotation.x=1.5708;const ray=mesh(ship,cy(.35,1.7,11,16),add('#ff2418',.16),0,-6);glow(ship,'#ff2418',5,0,-.8);
set.push(t=>{ship.position.x=camX+Math.sin(t*.15)*7;ship.rotation.y=t*.25;ray.material.opacity=.1+Math.abs(Math.sin(t*2.3))*.14});
const core=grp(scene,26,3.5,-11),rings=[1.4,1.9,2.4].map(r=>mesh(core,tor(r,.09),M('#222a36',neon,.5)));mesh(core,new V.IcosahedronGeometry(.7,1),M('#000',neon,2.5));glow(core,neon,6);set.push(t=>rings.forEach((r,i)=>r.rotation.set(t*(.5+i*.3),t*(.9-i*.2),0)));
for(let i=0;i<4;i++){const f=grp(scene);mesh(f,new V.ConeGeometry(.25,1.5,3),M('#10151d')).rotation.z=-1.5708;mesh(f,bx(2.2,.03,.03),add(i%2?'#ff3a20':neon,.7),-1.7);set.push(t=>f.position.set(((t*(7+i*2)+i*13)%44)-8,4+i*.8,-7-i*2))}
const bolt=mesh(scene,cy(.04,.12,16,5),add('#cfe4ff',.9),0,6,-18);set.push(t=>{const q=t%4.3;bolt.visible=q<.12||q>.2&&q<.27;bolt.position.x=camX+((t/4.3|0)*7%17)-8});
beam=grp(scene);for(const[r,c,o]of[[.07,'#ffffff',1],[.17,'#49d4ff',.7],[.34,'#1466ff',.3]])mesh(beam,cy(r,r,9,16),add(c,o),4.5).rotation.z=1.5708;glow(beam,'#8fe6ff',1.6);beam.visible=false;
jets=grp(scene);for(const q of[-1,1]){mesh(jets,new V.ConeGeometry(.075,.6,10),add('#6fd8ff',.85),0,-.22,q*.12).rotation.x=Math.PI;glow(jets,'#2fa8ff',.5,0,.05,q*.12)}
palm=glow(scene,'#bdf1ff',.8);palm.visible=false}
function make(o){const g=new V.Group;scene.add(g);
if(o.from){if(o.big)glow(g,'#7fe0ff',1.1);if(o.m)glow(g,'#ff8a20',.9);const c=o.c||(o.from=='e'?'#ff3b30':'#38c8ff');if(o.blast)glow(g,c,1.6);mesh(g,bx(.34,.04,.04),mat('#000',0,1,c,3));glow(g,c,.4)}
else if(o.type){if(o.type=='med'){mesh(g,bx(.3,.2,.3),mat('#163',.5,.4,'#3f8'));glow(g,'#3f8',.8)}else{const w={laser:.14,crusher:1.2,bomb:1.2}[o.type]||2.2;g.warn=mesh(g,bx(w,.04,1.6),new V.MeshBasicMaterial({color:'#ff3322',transparent:true,opacity:.5}),0,.03);
g.act=o.type=='laser'?mesh(g,cy(.07,.07,7),mat('#000',0,1,'#ff2255',4),0,3.5):o.type=='crusher'?mesh(g,bx(1.2,.9,1.6),mat('#333b46'),0,4):o.type=='bomb'?mesh(g,cy(.15,.15,.6),mat('#222'),0,6):mesh(g,bx(2.2,.3,1.6),new V.MeshBasicMaterial({color:L[4],transparent:true,opacity:.45,blending:V.AdditiveBlending}),0,.15)}}
else if(o.k=='o'){mesh(g,cy(.45,.55,1.4),mat('#222c38'),0,.7);mesh(g,cy(.3,.3,.9),mat('#000',0,1,L[4],1.5),0,.9);for(const y of[.4,.9,1.4])mesh(g,tor(.5,.05),mat('#667'),0,y).rotation.x=1.57;glow(g,L[4],2,0,1)}
else if(o.k=='d'){const m=mat('#20252e');mesh(g,sp(.28),m,0,.9,0,1.3,.6,1);for(const q of[-1,1]){mesh(g,bx(.7,.04,.16),m,q*.55,.95);mesh(g,tor(.2,.025),m,q*.85,.95).rotation.x=1.57}glow(g,'#ff2a20',.6,0,.88,.3)}
else if(o.k=='core'){const m=mat('#1b0a24',.95,.2);g.eye=mesh(g,new V.IcosahedronGeometry(.8,1),mat('#220022',.6,.2,'#ff2ad4',1.2),0,2.6);g.rings=[1.3,1.7,2.1].map(r=>mesh(g,tor(r,.11),m,0,2.6));mesh(g,cy(.4,1.2,2,8),m,0,.8);glow(g,'#ff2ad4',5,0,2.6);const h=grp(g,0,2.6,.75);h.scale.setScalar(5.5);skull(h,m,'#ff2a40')}
else{const ally=o.k==null,boss=o.boss;g.j=rig(ally?{ally:1,mat:mat('#142231'),plate:mat('#2c465c'),trim:'#4ad8ff'}:{mat:mat(o.k=='l'?'#030405':'#15171b',1,o.k=='l'?.06:.34),plate:mat(T[o.k][5],1,o.k=='l'?.08:.3),trim:boss?L[4]:o.k=='l'?'#7dffd8':'#ff2a1e',liquid:o.k=='l',k:o.k});g.add(g.j.root);g.scale.setScalar(ally?1:o.s);
if(boss||o.k=='h')for(const q of[-1,1]){mesh(g.j.torso,cy(.09,.14,.5,8),mat('#2a2f38'),q*.34,.72,-.12).rotation.z=-q*.5;glow(g.j.torso,L[4],.3,q*.46,.95,-.12)}}
return g}
function draw(dt,t){const menu=state=='menu',s=1-Math.exp(-dt*22),a=rain.geometry.attributes.position;
for(let i=0;i<700;i++)a.setY(i,(a.getY(i)-dt*(n==5||n==7?-1:7)+8)%8);a.needsUpdate=true;
for(const f of atmo)f(t);for(const f of set)f(t);for(const b of booms){b.l-=dt;b.f(b.l);if(b.l<=0)scene.remove(b.o)}booms=booms.filter(b=>b.l>0);
if(intro>0){const core=VK[n]=='core',z=core?2:T[VK[n]][4],q=intro/7,y=core?2.6:1.68*z;cam3.position.set(40+(q-.5)*z*.8,y-.2,(core?5:1.5*z+.2)*(1+q*.45));cam3.lookAt(40,y-.05,0);sun.position.set(42,5,4);sun.target.position.set(40,0,0);if(vil.j){vil.j.root.rotation.y=.2;pose(vil.j,{t,wind:intro<3},s)}comp.render();return}
if(menu){hero.root.rotation.y=Math.sin(t*.6)*.8-.2;pose(hero,{t},s);hero.head.rotation.y=-hero.root.rotation.y*.35;aura(0,0,t,0);rain.position.x=0;sun.position.set(2,4,4);cam3.position.set(-.6,1.42,2.7);cam3.lookAt(-.6,1.16,0);comp.render();return}
const X=p.x/100,a2=p.act,u=a2?a2.t/a2.d:null;hero.root.position.set(X,(G-p.y)/100,0);hero.root.rotation.y+=(p.f*.95-hero.root.rotation.y)*s*.7;hero.head.rotation.y=-hero.root.rotation.y*.45;
pose(hero,{t,d:X,mv:Math.abs(p.vx)>330?2:Math.abs(p.vx)>30?1:0,air:p.y<G,low:p.crouch||p.land>0,slide:p.slide,gun:p.gun>0||p.re>0,blast:p.blast>0,beam:p.beam>0,hover:p.hover,u,combo:p.combo,hurt:p.hurt>0,fall:p.dead},s);
aura(X,(G-p.y)/100,t,a2&&a2.kind=='special'?1.6:p.en/250);
if(u!=null){hero.root.updateMatrixWorld(true);const v=hero.sword.localToWorld(new V.Vector3(0,-.15,0)),w=hero.sword.localToWorld(new V.Vector3(0,-1.1,0));hist.unshift([v.x,v.y,v.z,w.x,w.y,w.z]);hist.length=Math.min(14,hist.length)}else hist=[];
arc.visible=hist.length>1;if(arc.visible){const q=arc.geometry.attributes.position;for(let i=0;i<14;i++)q.array.set(hist[Math.min(i,hist.length-1)],i*6);q.needsUpdate=true}
ring.visible=p.nova>0;if(ring.visible){ring.position.set(X,1,0);ring.scale.setScalar((1-p.nova)*11+.3)}
{const y=(G-p.y)/100;beam.visible=p.beam>0;beam.position.set(X+p.f*.25,y+1.35,.15);beam.rotation.y=p.f>0?0:Math.PI;beam.scale.set(1,1+Math.sin(t*50)*.18,1+Math.sin(t*50)*.18);jets.visible=p.hover||p.dash>0;jets.position.set(X,y,0);jets.scale.y=.8+R()*.5;palm.visible=p.blast>.12;palm.position.set(X+p.f*.7,y+1.3,.3)}
const seen=new Set;for(const o of[...E,...A,...B,...Z]){seen.add(o);let g=M3.get(o);if(!g)M3.set(o,g=make(o));
g.position.set(o.x/100,o.from?(G-o.y)/100:0,0);
if(o.from)g.rotation.z=Math.atan2(-o.vy,o.vx);
else if(o.type){if(g.act){const on=o.t>1;g.warn.visible=!on;g.act.visible=on||o.type=='bomb'&&o.t>0||o.type=='crusher';if(o.type=='bomb')g.act.position.y=Math.max(.3,6-o.t*6);if(o.type=='crusher')g.act.position.y=on?.5:4}}
else if(o.k=='d'){g.position.y=(G-o.y)/100;g.rotation.y=o.f*1.2}
else if(o.k=='core'){g.eye.rotation.y=t;g.rings.forEach((r,i)=>r.rotation.set(t*(i+1)*.4,t*.7+i,0));g.scale.setScalar(o.die?o.die/2:o.wind>0?1.08:1)}
else if(g.j){if(o.die&&!g.boom){g.boom=1;blow(o.x/100,o.s,o.s)}g.j.root.rotation.y+=(o.f*1.15-g.j.root.rotation.y)*s;pose(g.j,{t:o.t,d:o.x/100,mv:o.mv?1:0,gun:o.k==null||o.k=='s',wind:o.wind>0,u:o.swing>0&&o.move=='melee'?1-o.swing*4:null,hurt:o.st>0,fall:o.die?(o.boss?2:.6)-o.die+.01:0},s)}}
for(const[o,g]of M3)if(!seen.has(o)){free(g);scene.remove(g);M3.delete(o)}
const q=sparks.geometry.attributes.position;for(let i=0;i<400;i++){const f=F[i];f?q.setXYZ(i,f.x/100,(G-f.y)/100,.2):q.setXYZ(i,0,-99,0)}q.needsUpdate=true;
camX+=(cl(X+1.2+p.f*.6,4.5,31.5)-camX)*(1-Math.exp(-dt*5));const cx=camX,k3=shake*.006;const cz=E.some(e=>e.boss)?9:6.2;cam3.position.set(cx-.6+(R()-.5)*k3,2+(R()-.5)*k3,cz);cam3.lookAt(cx,cz>7?1.6:.95,0);rain.position.x=cx;sun.position.set(X+3,8,5);sun.target.position.set(X,0,0);comp.render();hud()}
function hud(){const w=(i,v)=>$(i).style.width=cl(v,0,100)+'%';w('#hp',p.hp);w('#ar',p.ar/.6);w('#en',p.en);w('#sr',p.src);$('[data-k=KeyF]').style.opacity=p.src>=100?1:.35;$('#am').textContent=WPN[p.w?CFG.w2:CFG.w1][0]+' '+(p.re?'reloading':p.am[p.w]);
$('#ob').textContent=L[0]+': '+L[1]+(L[2]=='survive'?' ('+Math.max(0,60-t|0)+'s)':L[2]=='kill'?(left>0||E.length?' ('+(Math.max(0,left)+E.length)+' hostiles)':' | Reach the exit portal →'):L[2]=='destroy'?(E.some(e=>e.k=='o')?' ('+E.filter(e=>e.k=='o').length+' left)':' | Reach the exit portal →'):p.x<1700&&!E.some(e=>e.boss)?' | Advance →':'')+(CFG.god?' | INVINCIBLE':'');if(until>t+2)hits=0;const b=E.find(e=>e.boss);$('#boss').hidden=!b;if(b){$('#boss span').textContent=L[0]+' boss, phase '+b.ph;w('#bf',b.hp/b.max*100)}
$('#combo').textContent=hits>1&&t<until?hits+' hits':'';if(p.hp<lastHp&&CFG.vib&&navigator.vibrate)navigator.vibrate(40);lastHp=p.hp;
if(state=='won'&&!shown){shown=1;unlocked=Math.max(unlocked,Math.min(9,n+1));panel(n==9?'The Source is silent. Team-Index holds the city.':'Mission complete',n==9?'Play again':'Next mission')}}
function panel(title,btn){$('#msg').hidden=false;$('#mt').textContent=title;$('#nx').textContent=btn}
const VK=['a','h','colossus','g','l','a','s','titan','h','core'],VN=['Night Stalker','Iron Butcher','Tide Colossus','Sky Reaper','Liquid Wraith','Death Runner','Dead Eye','Titan War Engine','Orbital Butcher','The Command Core'];
let intro=0,vil,hits=0,until=0;
const IC={KeyJ:'M12 7a5 5 0 1 0 .1 0M12 1v3M20 4l-2 2M23 12h-3M20 20l-2-2M4 4l2 2',KeyF:'M12 2l9 5v10l-9 5-9-5V7zM12 8a4 4 0 1 0 .1 0',KeyL:'M12 5a7 7 0 1 0 .1 0M12 2v6M12 16v6M2 12h6M16 12h6',Space:'M4 6l6 6-6 6M13 6l6 6-6 6',KeyW:'M5 12l7-7 7 7M5 19l7-7 7 7',KeyK:'M3 9h5v6H3zM8 10h13M8 14h13M8 12h14',KeyE:'M5 20l5-5M9 11l7-7 4-1-1 4-7 7zM4 14l3-1M10 20l1-3',KeyQ:'M4 8h14l-4-4M20 16H6l4 4',pa:'M8 5v14M16 5v14'};
const svg=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const free=o=>o.traverse(c=>{if(c.geometry&&!c.isSkinnedMesh)c.geometry.dispose();if(c.material)c.material.dispose()});
let booms=[];
function blow(x,y,s){const add=(o,f)=>booms.push({o,f,l:.8}),fl=glow(scene,'#ffb060',1,x,y,.3);add(fl,a=>{fl.scale.setScalar(s*(1+(.8-a)*5));fl.material.opacity=Math.max(0,a*1.6-.4)});
const r=mesh(scene,tor(1,.025),new V.MeshBasicMaterial({color:'#ffd9a0',transparent:true,blending:V.AdditiveBlending}),x,y,0);add(r,a=>{r.scale.setScalar(.1+(.8-a)*s*3);r.material.opacity=a});
const dm=mat('#20242c',1,.3,'#ff3a10',.7);for(let i=0;i<14;i++){const c=mesh(scene,new V.TetrahedronGeometry(.09*s),dm,x,y,0),vx=(R()-.5)*7,vy=R()*6,vz=(R()-.5)*3;add(c,a=>{const q=.8-a;c.position.set(x+vx*q,Math.max(.05,y+vy*q-9*q*q),vz*q);c.rotation.set(q*9,q*7,0)})}}
function floorMat(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#8a93a0';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.fillStyle=R()<.5?'#6f7884':'#a9b4c2';g.fillRect(R()*256,R()*256,R()*26,1)}g.strokeStyle='#15181d';g.lineWidth=5;for(const[x,y,w,h]of[[4,4,120,248],[132,4,120,120],[132,132,120,120]]){g.strokeRect(x,y,w,h);for(const q of[x+10,x+w-10])for(const z of[y+10,y+h-10]){g.fillStyle='#dde';g.fillRect(q-2,z-2,4,4)}}
const t=new V.CanvasTexture(c);t.wrapS=t.wrapT=V.RepeatWrapping;t.repeat.set(24,2);return new V.MeshStandardMaterial({color:'#2a3648',map:t,roughnessMap:t,metalness:.45,roughness:1,envMapIntensity:.3})}
function dress(i,neon){const G3=[bx(.7,.6,.6),cy(.2,.2,2.2),new V.DodecahedronGeometry(.45),bx(.12,1.4,.12),cy(.35,.35,1.5,16),bx(1.5,.2,.6),bx(1.1,.45,.4),cy(.5,.3,.6),cy(.6,.05,.25,20),new V.ConeGeometry(.3,2.6,4)][i],m=mat('#202834',.9,.33),l=mat('#000',0,1,neon,2);
for(let x=-4;x<42;x+=2.1){const h=[.3,1.1,.35,.7,.75,.15,.22,.3,.9,1.3][i],o=mesh(scene,G3,m,x+R(),h,-1.9-R()*.4);o.rotation.y=R()*3;if(i==5)o.rotation.z=R()-.5;mesh(scene,bx(.3,.03,.03),l,o.position.x,h+.1,-1.45);if(i==4||i==7)glow(scene,neon,1.3,o.position.x,h+.3,-1.6)}}
function quality(){ren.setPixelRatio(CFG.quality?Math.min(window.devicePixelRatio||1,1.5):1);bloom.enabled=!!CFG.quality;ren.shadowMap.enabled=!!CFG.quality;size()}
const tall=window.matchMedia?matchMedia('(orientation:portrait) and (pointer:coarse)'):{};
function go(i){hits=0;until=0;booms=[];start(i);AC&&AC.resume&&AC.resume();shown=0;k={};$('#h').hidden=false;$('#msg').hidden=true;world();intro=7;vil=make({k:VK[n],boss:VK[n].length>1,s:T[VK[n]][4]});vil.position.set(40,0,0);$('#h').hidden=true;$('#intro').hidden=false;$('#intro h2').textContent=VN[n];$('#intro p').textContent=STORY[n]+' Tap to begin.';try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
function menu(){state='menu';intro=0;$('#intro').hidden=true;$('#m').style.display='block';$('#h').hidden=true;$('#msg').hidden=true;tab('Missions');world()}
$('#pa').onclick=()=>{state='pause';panel('Paused','Resume')};$('#ex').onclick=menu;$('#nx').onclick=()=>{if(state=='pause'){state='play';$('#msg').hidden=true}else go(n<9?n+1:0)};
for(const b of document.querySelectorAll('[data-k]')){const c=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();k[c]=hit[c]=1};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>delete k[c]}
{const pad=$('#pad');let id=null,x,y;const set=(c,v)=>{if(v&&!k[c])hit[c]=1;v?k[c]=1:delete k[c]},move=(dx,dy)=>{$('#stick s').style.transform=`translate(${cl(dx,-45,45)}px,${cl(dy,-45,45)}px)`;set('KeyW',dy<-45);set('KeyD',dx>12);set('KeyA',dx<-12);set('ShiftLeft',Math.abs(dx)>55);set('KeyS',dy>40)};
pad.onpointerdown=e=>{id=e.pointerId;x=e.clientX;y=e.clientY;pad.setPointerCapture(id)};pad.onpointermove=e=>{if(e.pointerId===id)move(e.clientX-x,e.clientY-y)};pad.onpointerup=pad.onpointercancel=()=>{id=null;move(0,0)}}
onkeydown=e=>{if(!e.repeat)hit[e.code]=1;k[e.code]=1};onkeyup=e=>delete k[e.code];onblur=()=>{k={}};
function size(){ren.setSize(innerWidth,innerHeight,false);comp.setSize(innerWidth,innerHeight);cam3.aspect=innerWidth/innerHeight;cam3.updateProjectionMatrix()}onresize=size;size();state='load';
for(const b of document.querySelectorAll('[data-k]')){b.setAttribute('aria-label',b.textContent);b.innerHTML=svg(IC[b.dataset.k])}$('#pa').innerHTML=svg(IC.pa);for(const a of document.querySelectorAll('.av'))a.src=FACE;$('#intro').onpointerdown=()=>intro=.001;quality();loadModels().then(menu).catch(e=>$('#l').textContent='Could not load characters: '+(e.message||e));
function loop(ms){const dt=Math.min(.033,(ms-last)/1000);last=ms;if(intro>0){intro-=dt;if(intro<=0){intro=0;scene.remove(vil);$('#intro').hidden=true;$('#h').hidden=false}}else if(stop>0)stop-=dt;else if(state=='play'&&!tall.matches&&!document.hidden)update(dt);if(state!='pause'&&state!='load')draw(dt,ms/1000);hit={};requestAnimationFrame(loop)}requestAnimationFrame(loop);
