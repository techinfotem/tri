const glowMat=c=>mat('#000',0,1,c,3);
function gunModel(g,w){const[len,n,bulk,coils]=w[9],body=mat('#1a2030',.95,.25),lit=glowMat(w[8]);
mesh(g,bx(.07*bulk,.34,.11*bulk),body,0,-.08);for(let i=0;i<n;i++){const a=i/n*6.283,r=n>1?.035*bulk:0;mesh(g,cy(.018,.02,len),mat('#aab6c4',1,.2),Math.cos(a)*r,-.22-len/2,Math.sin(a)*r)}
for(let i=0;i<coils;i++)mesh(g,tor(.05*bulk,.009),lit,0,-.3-i*len/coils).rotation.x=1.5708;
mesh(g,bx(.08*bulk,.24,.02),lit,0,-.1,.02);mesh(g,bx(.05,.08,.15),body,0,-.14,-.11);mesh(g,bx(.06,.2,.09),body,0,.16,-.02);mesh(g,sp(.035*bulk),lit,0,-.02,.08*bulk);glow(g,w[8],.3,0,-.24-len,0);return g}
function suitGear(c,s){const t=s[9],A=mat(s[1],.95,.22),L2=glowMat(s[2]);for(const q of[-1,1]){
if(t=='horns'||t=='crown')mesh(c,new V.ConeGeometry(.04,.36,5),L2,q*.3,.33,-.04).rotation.z=-q*.6;
if(t=='pads'||t=='crown'){mesh(c,bx(.22,.12,.26),A,q*.33,.2,0).rotation.z=-q*.3;mesh(c,bx(.2,.012,.27),L2,q*.34,.27,0).rotation.z=-q*.3}
if(t=='wings'||t=='fins')for(let i=0;i<(t=='wings'?4:2);i++)mesh(c,bx(.55-i*.09,.05,.015),i%2?A:L2,q*(.38-i*.03),.22-i*.13,-.24).rotation.z=q*(.55-i*.3);
if(t=='cape')mesh(c,bx(.2,.9,.015),mat('#0d0716',.4,.6,s[2],.12),q*.11,-.4,-.25).rotation.set(.18,0,q*.08)}
if(t=='halo'||t=='crown')mesh(c,tor(.3,.014),L2,0,.34,-.2)}
function tentacles(par,count,len,col){const out=[],m=mat('#171920',1,.22),tip=glowMat(col);for(let i=0;i<count;i++){const q=i%2?1:-1,row=i>>1;let g=grp(par,q*.1,.16-row*.13,-.14);g.rotation.z=-q*(.7+row*.6);const seg=[g];
for(let s=0;s<6;s++){mesh(g,cy(.04-s*.004,.048-s*.004,len/6),m,0,len/12);mesh(g,sp(.05-s*.004),s%2?tip:m,0,0,0,1,.4,1);g=grp(g,0,len/6);seg.push(g)}
for(const a of[-1,1])mesh(g,new V.ConeGeometry(.025,.26,4),tip,a*.06,.09).rotation.z=-a*.45;out.push({seg,q,i})}return out}
function battleship(neon){const g=new V.Group,A=mat('#27344c',.95,.25),L2=glowMat(neon);mesh(g,new V.ConeGeometry(.32,1.7,6),A,.35).rotation.z=-1.5708;mesh(g,bx(.9,.36,.5),A,-.5);mesh(g,sp(.17),glowMat('#9feaff'),.1,.2,0,1.8,.7,.8);
for(const q of[-1,1]){mesh(g,bx(.7,.05,1),A,-.55,-.05,q*.6).rotation.y=q*.5;mesh(g,bx(.6,.02,.05),L2,-.45,-.01,q*.95).rotation.y=q*.5;mesh(g,cy(.11,.14,.7),A,-.85,-.08,q*.35).rotation.z=1.5708;glow(g,neon,.9,-1.3,-.08,q*.35);mesh(g,cy(.03,.03,.8),L2,.1,-.14,q*.6).rotation.z=1.5708}return g}
let tr;const TC={};
function thumb(key,build,dist,y){if(TC[key])return TC[key];if(!tr){tr=new V.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});tr.setSize(220,170);tr.outputEncoding=V.sRGBEncoding}
const s=new V.Scene;s.add(new V.HemisphereLight('#cfe4ff','#334',1.5));const d=new V.DirectionalLight('#fff',2);d.position.set(2,3,3);s.add(d);build(s);const c=new V.PerspectiveCamera(35,22/17,.1,50);c.position.set(0,y,dist);c.lookAt(0,y,0);tr.render(s,c);return TC[key]=tr.domElement.toDataURL()}
