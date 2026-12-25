const V=THREE,mat=(c,m=.85,r=.32,e=0,i=1)=>new V.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e,emissiveIntensity:i});
function mesh(par,g,m,x=0,y=0,z=0,sx=1,sy=sx,sz=sx){const o=new V.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);par.add(o);return o}
const bx=(w,h,d)=>new V.BoxGeometry(w,h,d),cy=(a,b,h,s=10)=>new V.CylinderGeometry(a,b,h,s),sp=(r,s=14)=>new V.SphereGeometry(r,s,s),tor=(r,t,a=Math.PI*2)=>new V.TorusGeometry(r,t,8,32,a);
const grp=(par,x=0,y=0,z=0)=>{const g=new V.Group;g.position.set(x,y,z);par.add(g);return g};
const dot=document.createElement('canvas');dot.width=dot.height=64;{const c=dot.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,64,64)}
const DOT=new V.CanvasTexture(dot);
function glow(par,c,s,x=0,y=0,z=0){const o=new V.Sprite(new V.SpriteMaterial({map:DOT,color:c,blending:V.AdditiveBlending,depthWrite:false}));o.scale.set(s,s,1);o.position.set(x,y,z);par.add(o);return o}
function skull(h,m,c,liquid){const eye=mat('#000',0,1,c,3.5),steel=mat('#aab4bd',1,.25),fang=new V.ConeGeometry(.009,.042,4),horn=new V.ConeGeometry(.028,.24,5);
mesh(h,sp(.125,20),m,0,.025,-.01,1,.95,1.15);mesh(h,cy(.085,.045,.055,7),m,0,-.115,.055);
for(const q of[-1,1]){mesh(h,sp(.033),mat('#000',0,1),q*.048,.005,.11);mesh(h,sp(.02),eye,q*.048,.005,.134,1.3,.55,.6).rotation.z=q*.4;glow(h,c,.16,q*.048,.005,.155);
mesh(h,bx(.11,.032,.06),m,q*.055,.045,.118).rotation.z=q*.42;mesh(h,bx(.035,.09,.04),m,q*.095,-.05,.08).rotation.z=q*.35;if(!liquid)mesh(h,horn,m,q*.1,.15,-.05).rotation.set(-.6,0,-q*.55)}
for(let i=-3;i<=3;i++){const x=i*.018,z=.125-x*x*7;mesh(h,fang,steel,x,-.062,z).rotation.x=Math.PI;mesh(h,fang,steel,x+.009,-.092,z-.012)}}
const GL={};let j_limbs;
function loadModels(){window.createImageBitmap=undefined;const ld=new V.GLTFLoader;return Promise.all([['s',SOLDIER],['x',XBOT]].map(([k,d])=>new Promise((ok,no)=>ld.parse(Uint8Array.from(atob(d),c=>c.charCodeAt(0)).buffer,'',g=>{GL[k]=g;ok()},no))))}
const V1=new V.Vector3,V2=new V.Vector3,Q1=new V.Quaternion,Q2=new V.Quaternion,QR=new V.Quaternion,DOWN=new V.Vector3(0,-1,0);
function anchor(root,bone){const g=new V.Group;bone.add(g);root.updateMatrixWorld(true);g.quaternion.copy(bone.getWorldQuaternion(Q1)).invert();g.scale.setScalar(1/bone.getWorldScale(V1).x);return g}
function rig(o){j_limbs=null;const good=o.hero||o.ally,src=GL[good?'s':'x'],root=new V.Group,body=grp(root),m=V.SkeletonUtils.clone(src.scene);body.add(m);if(good)m.rotation.y=Math.PI;
m.traverse(c=>{if(!c.isMesh)return;c.frustumCulled=false;let M;const jt=/joint/i.test(c.name);
if(good){M=c.material.clone();M.color.set(o.hero?SUITS[CFG.suit][1]:'#8d9a86');M.metalness=.6;M.roughness=.36;if(/visor/i.test(c.name)){M.map=null;M.emissive.set(o.trim);M.emissiveIntensity=3}}
else{M=mat(jt?'#3a0806':o.liquid?'#06090c':'#15161a',1,o.liquid?.06:.27);if(jt){M.emissive.set(o.trim);M.emissiveIntensity=.45}}M.skinning=true;c.material=M});
const b=n=>m.getObjectByName('mixamorig'+n),mx=new V.AnimationMixer(m),acts=['idle','walk','run'].map((n,i)=>{const a=mx.clipAction(src.animations.find(c=>c.name.toLowerCase()==n));a.play();a.setEffectiveWeight(i?0:1);return a});
mx.update(Math.random());
const j={root,body,good,ally:o.ally,mx,acts,spine:b('Spine'),neck:b('Neck'),torso:grp(root,0,.95),head:new V.Object3D,
arms:['Left','Right'].map(s=>[b(s+'Arm'),b(s+'ForeArm'),b(s+'Hand')]),legs:['Left','Right'].map(s=>[b(s+'UpLeg'),b(s+'Leg'),b(s+'Foot')])};
const chest=anchor(root,b('Spine2')),lit=mat('#000',0,1,o.trim,3),dark=mat('#161b24',.95,.28),steel=mat('#b9c4ce',1,.2);
if(good){mesh(chest,new V.OctahedronGeometry(.035),lit,0,.04,.17);glow(chest,o.trim,.26,0,.04,.19);
for(const q of[-1,1]){mesh(chest,new V.SphereGeometry(.12,6,4,0,7,0,1.6),dark,q*.23,.13,0).rotation.z=-q*.5;mesh(chest,bx(.1,.014,.02),lit,q*.27,.2,.08).rotation.z=-q*.5}}
else{j_limbs=[];for(const q of[-1,1])for(let i=0;i<2;i++){const g=grp(chest,q*.1,.12-i*.16,-.14);mesh(g,cy(.02,.032,.5),dark,q*.2,.14,-.08).rotation.z=-q*.96;mesh(g,sp(.035),lit,q*.4,.28,-.14);mesh(g,new V.ConeGeometry(.035,.8,5),steel,q*.55,-.08,-.06).rotation.z=-q*2.75;j_limbs.push(g)}
for(let i=0;i<5;i++)mesh(chest,sp(.022),lit,0,.1-i*.09,-.14);const h=anchor(root,b('Head')),sk=grp(h,0,.08,.025);sk.scale.setScalar(1.3);skull(sk,dark,o.trim,o.liquid);for(const q of[-1,1]){mesh(sk,sp(.011),lit,q*.028,.055,.14);mesh(sk,sp(.009),lit,q*.085,.035,.115);mesh(sk,new V.ConeGeometry(.018,.17,4),steel,q*.075,-.12,.1).rotation.set(Math.PI,0,-q*.5)}
for(const q of[-1,1])for(const[x,y,l]of[[.19,.17,.34],[.26,.11,.24],[.09,.12,.2]])mesh(chest,new V.ConeGeometry(.035,l,5),dark,q*x,y,-.1).rotation.set(-.6,0,-q*.7);
glow(chest,o.trim,.16,0,0,.16);mesh(chest,new V.OctahedronGeometry(.05),lit,0,0,.13);
for(const[s,q]of[['Left',1],['Right',-1]]){const hand=anchor(root,b(s+'Hand'));for(let i=-1;i<2;i++)mesh(hand,new V.ConeGeometry(.016,.26,4),steel,q*.19,-.01,i*.035).rotation.z=-q*1.5708}}
j.limbs=j_limbs;if(!good){const h=anchor(root,b('Head'));
if('al'.includes(o.k)||o.k=='colossus'){mesh(h,sp(.1,20),mat('#0c0e12',1,.12),0,.2,-.17,.85,.75,2.3);for(let i=0;i<5;i++)mesh(h,sp(.018),lit,0,.29-i*.012,-.06-i*.07)}
if(o.k=='h'||o.k=='titan')for(const q of[-1,1]){mesh(chest,cy(.08,.11,.6,8),dark,q*.34,.3,0).rotation.x=1.5708;glow(chest,o.trim,.25,q*.34,.3,.34)}
if(o.k=='s'){mesh(h,sp(.055),lit,0,.1,.19);mesh(chest,cy(.05,.07,.9),steel,-.3,0,.25).rotation.x=1.5708}}
const gun=grp(root),sword=grp(root);
mesh(gun,bx(.075,.36,.12),dark,0,-.1);mesh(gun,cy(.022,.022,.36),steel,0,-.45,.02);mesh(gun,cy(.036,.036,.1),dark,0,-.6,.02);mesh(gun,cy(.028,.028,.2),dark,0,-.08,.1);mesh(gun,bx(.05,.08,.15),dark,0,-.15,-.11);mesh(gun,bx(.06,.2,.09),dark,0,.17,-.02);mesh(gun,bx(.08,.22,.018),lit,0,-.12,.01);
j.flash=glow(gun,'#aee8ff',.55,0,-.72,.02);j.flash.visible=false;
mesh(sword,bx(.012,1,.065),mat('#fff',0,.2,o.trim,3.5),0,-.6);mesh(sword,bx(.04,.2,.04),dark,0,0);mesh(sword,bx(.05,.025,.16),steel,0,-.1);for(let i=1;i<6;i++)glow(sword,o.trim,.26,0,-i*.2);
j.gun=gun;j.sword=sword;return j}
function aim(b,c,x,a,q){b.getWorldPosition(V1);c.getWorldPosition(V2).sub(V1).normalize();V1.set(x,-Math.cos(a),Math.sin(a)).normalize().applyQuaternion(q);Q1.setFromUnitVectors(V2,V1);b.parent.getWorldQuaternion(Q2);b.quaternion.premultiply(Q2).premultiply(Q1).premultiply(Q2.invert())}
function pose(j,o,s){const dt=cl(o.t-(j.t===undefined?o.t:j.t),0,.05),mv=+o.mv||0;j.t=o.t;
j.acts.forEach((a,i)=>{const w=a.getEffectiveWeight();a.setEffectiveWeight(w+((i==mv?1:0)-w)*s);a.timeScale=i==1?1.4:1.1});j.mx.update(dt);
if(j.limbs)j.limbs.forEach((g,i)=>g.rotation.z=Math.sin(o.t*(o.wind?22:4)+i*1.7)*(o.wind?.35:.14));const rifle=j.good||o.gun;let legs,arms=[],lean,y=0,blade=null;
if(rifle){arms[1]=[.3,1.25];if(mv<2)arms[0]=[.8,1.55]}
if(!j.good)lean=.32;if(o.gun)arms=[[1.2,1.55],[1,1.57]];if(o.blast)arms[0]=[1.55,1.57];
if(o.air)legs=[[-.3,-1.2],[.9,-.3]];
if(o.low)y=-.36,legs=[[.4,-1.5],[1.4,-.3]],lean=.5;
if(o.slide)y=-.62,legs=[[1.2,-.4],[1.5,1.5]],lean=-.9;
if(o.wind)arms=[[-1.6,-2.4],[-2.3,-2.8]],lean=-.25;
if(o.u!=null){let e=cl((o.u-.15)*1.8,0,1);e=e*e*(3-2*e);const a=o.combo==1?.2+e*2.8:3.3-e*3;arms=[[a*.6+.3,a+.5],[a,a+.25]];lean=.05+e*.4;blade=a+.45}
if(o.hover)legs=[[-.15,-.45],[.2,-.2]];if(o.beam)arms=[[-.5,.1],[-.5,.1]],lean=-.12;
if(o.hurt)lean=-.4,arms=[[-1.3,-.9],[-1,-.4]];
j.body.position.y+=(y-j.body.position.y)*s;j.body.rotation.x+=((o.fall?-Math.min(1.5,o.fall*3):0)-j.body.rotation.x)*s;
j.root.updateMatrixWorld(true);const q=j.root.getWorldQuaternion(QR);
if(lean!==undefined)aim(j.spine,j.neck,0,Math.PI-lean,q);
for(let i=0;i<2;i++){if(legs){const[u,l,f]=j.legs[i];aim(u,l,0,legs[i][0],q);aim(l,f,0,legs[i][1],q)}
if(arms[i]){const[u,f,h]=j.arms[i];aim(u,f,i?-.14:.14,arms[i][0],q);aim(f,h,i?.14:-.45,arms[i][1],q)}}
j.root.updateMatrixWorld(true);j.root.worldToLocal(j.arms[1][2].getWorldPosition(V2));j.gun.position.copy(V2);j.sword.position.copy(V2);
const aimAt=(w,a)=>w.quaternion.setFromUnitVectors(DOWN,V1.set(0,-Math.cos(a),Math.sin(a)));
j.sword.visible=blade!=null;if(blade!=null)aimAt(j.sword,blade);j.gun.visible=!!rifle&&blade==null;aimAt(j.gun,o.gun?1.57:1.05);j.flash.visible=!!o.gun&&o.t*14%1<.45}
