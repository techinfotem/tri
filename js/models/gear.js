const glowMat=c=>mat('#000',0,1,c,3);
function gunModel(g,w){const[len,n,bulk,coils]=w[9],body=mat('#1a2030',.95,.25),lit=glowMat(w[8]);
mesh(g,bx(.07*bulk,.34,.11*bulk),body,0,-.08);for(let i=0;i<n;i++){const a=i/n*6.283,r=n>1?.035*bulk:0;mesh(g,cy(.018,.02,len),mat('#aab6c4',1,.2),Math.cos(a)*r,-.22-len/2,Math.sin(a)*r)}
for(let i=0;i<coils;i++)mesh(g,tor(.05*bulk,.009),lit,0,-.3-i*len/coils).rotation.x=1.5708;
mesh(g,bx(.08*bulk,.24,.02),lit,0,-.1,.02);mesh(g,bx(.05,.08,.15),body,0,-.14,-.11);mesh(g,bx(.06,.2,.09),body,0,.16,-.02);mesh(g,sp(.035*bulk),lit,0,-.02,.08*bulk);const end=-.22-len;[()=>0,
()=>mesh(g,new V.CylinderGeometry(.05,.15,.18,8),body,0,end),
()=>{for(const q of[-1,1]){mesh(g,bx(.03,len+.25,.035),body,0,-.2-len/2,q*.08);mesh(g,bx(.01,len+.2,.01),lit,0,-.2-len/2,q*.05)}},
()=>{mesh(g,sp(.12),lit,0,end);mesh(g,tor(.17,.022),body,0,end).rotation.x=1.57},
()=>{mesh(g,bx(.08,.32,.1),body,0,-.15,.17);mesh(g,cy(.028,.028,len),lit,0,-.3-len/2,.17)},
()=>{mesh(g,cy(.16,.16,.11,16),body,0,-.1,-.16).rotation.z=1.57;mesh(g,tor(.12,.014),lit,0,end).rotation.x=1.57},
()=>{mesh(g,cy(.13,.16,len+.25,12),body,0,-.25-len/2);mesh(g,tor(.15,.028),lit,0,end-.12).rotation.x=1.57},
()=>{for(let a=0;a<8;a++)mesh(g,new V.OctahedronGeometry(.045),lit,Math.cos(a)*.1,-.3-a*.06,Math.sin(a)*.1,1,2.2,1)},
()=>{mesh(g,tor(.19,.028),lit,0,end);mesh(g,tor(.12,.018),lit,0,end+.17)},
()=>{for(let a=0;a<3;a++)mesh(g,tor(.11+a*.045,.016),lit,0,end+a*.17).rotation.x=1.57;for(const q of[-1,1])mesh(g,new V.ConeGeometry(.06,.65,3),lit,0,-.45,q*.15).rotation.x=3.14}][WPN.indexOf(w)]();
glow(g,w[8],.45,0,end,0);return g}
function suitGear(c,s){const t=s[9],A=mat(s[1],.95,.22),L2=glowMat(s[2]),k=SUITS.indexOf(s);if(k)mesh(c,new V.CylinderGeometry(.21,.11,.3,3+k%5),A,0,.05,.09,1,1,.5);for(const q of[-1,1]){
if(t=='horns'||t=='crown')mesh(c,new V.ConeGeometry(.04,.36,5),L2,q*.3,.33,-.04).rotation.z=-q*.6;
if(t=='pads'||t=='crown'){mesh(c,bx(.22,.12,.26),A,q*.33,.2,0).rotation.z=-q*.3;mesh(c,bx(.2,.012,.27),L2,q*.34,.27,0).rotation.z=-q*.3}
if(t=='wings'||t=='fins')for(let i=0;i<(t=='wings'?4:2);i++)mesh(c,bx(1-i*.14,.07,.015),i%2?A:L2,q*(.55-i*.05),.22-i*.13,-.24).rotation.z=q*(.55-i*.3);
if(t=='cape')mesh(c,bx(.2,.9,.015),mat('#0d0716',.4,.6,s[2],.12),q*.11,-.4,-.25).rotation.set(.18,0,q*.08)}
if(t=='halo'||t=='crown')mesh(c,tor(.3,.014),L2,0,.34,-.2)}
function tentacles(par,count,len,col){const out=[],m=mat('#171920',1,.22),tip=glowMat(col);for(let i=0;i<count;i++){const q=i%2?1:-1,row=i>>1;let g=grp(par,q*.1,.16-row*.13,-.14);g.rotation.z=-q*(.7+row*.6);const seg=[g];
for(let s=0;s<6;s++){mesh(g,cy(.04-s*.004,.048-s*.004,len/6),m,0,len/12);mesh(g,sp(.05-s*.004),s%2?tip:m,0,0,0,1,.4,1);g=grp(g,0,len/6);seg.push(g)}
for(const a of[-1,1])mesh(g,new V.ConeGeometry(.025,.26,4),tip,a*.06,.09).rotation.z=-a*.45;out.push({seg,q,i})}return out}
function battleship(neon,type){const g=new V.Group,A=mat('#7890bc',.85,.28),L2=glowMat(neon);mesh(g,new V.ConeGeometry(.32,1.7,6),A,.35).rotation.z=-1.5708;mesh(g,bx(.9,.36,.5),A,-.5);mesh(g,sp(.17),glowMat('#9feaff'),.1,.2,0,1.8,.7,.8);
for(const q of[-1,1]){mesh(g,bx(.7,.05,1),A,-.55,-.05,q*.6).rotation.y=q*.5;mesh(g,bx(.6,.02,.05),L2,-.45,-.01,q*.95).rotation.y=q*.5;mesh(g,cy(.11,.14,.7),A,-.85,-.08,q*.35).rotation.z=1.5708;glow(g,neon,.9,-1.3,-.08,q*.35);mesh(g,cy(.03,.03,.8),L2,.1,-.14,q*.6).rotation.z=1.5708}
if(type==1)for(const q of[-1,1]){mesh(g,new V.ConeGeometry(.18,1.8,5),A,.2,0,q*.9).rotation.z=-1.5708;mesh(g,bx(1.2,.03,.04),L2,.1,.17,q*.9)}
if(type==2){for(const q of[-.42,.42])mesh(g,bx(2.6,.05,.03),L2,-.2,-.1,q);mesh(g,bx(2.6,.45,.8),A,-.2,-.1);mesh(g,bx(.6,.45,.4),A,-.7,.38);for(const x of[-.1,.55]){mesh(g,sp(.18),A,x,.22);mesh(g,cy(.04,.04,.9),L2,x+.45,.27).rotation.z=1.5708}}
if(type==3){mesh(g,sp(1,32),A,-.2,0,0,1.1,.24,1.1);mesh(g,tor(1.15,.05),L2,-.2,0).rotation.x=1.5708}return g}
let tr;const TC={};
function thumb(key,build,dist,y){if(TC[key])return TC[key];if(!tr){tr=new V.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});tr.setSize(220,170);tr.outputEncoding=V.sRGBEncoding}
const s=new V.Scene;s.add(new V.HemisphereLight('#cfe4ff','#334',1.5));const d=new V.DirectionalLight('#fff',2);d.position.set(2,3,3);s.add(d);build(s);const c=new V.PerspectiveCamera(35,22/17,.1,50);c.position.set(0,y,dist);c.lookAt(0,y,0);tr.render(s,c);return TC[key]=tr.domElement.toDataURL()}
