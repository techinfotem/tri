// non-humanoid Termins
const BEAST={b:'bio',h:'spider',a:'scorpion',x:'kraken',colossus:'kraken',titan:'mech'};
const BOSS=['kraken','mech','kraken','scorpion','kraken','mech','spider','mech','scorpion','kraken'];
function beast(kind,col){const g=new V.Group,A=mat('#15171e',1,.22),P=mat('#2a1014',.95,.3),steel=mat('#aab4c0',1,.18),L2=glowMat(col),legs=[];
const spike=(par,m,r,h,x,y,z,rz,rx)=>{const o=mesh(par,new V.ConeGeometry(r,h,5),m,x,y,z);o.rotation.set(rx||0,0,rz);return o};
const leg=(z,q,y)=>{const l=grp(g,q*.3,y,z);mesh(l,cy(.05,.08,.8),A,q*.32,.23,0).rotation.z=-q*.95;mesh(l,sp(.09),L2,q*.66,.46,0);spike(l,steel,.07,1.5,q*.92,-.27,0,-q*2.82);legs.push(l)};
const eyes=(y,z)=>{for(const[x,d,r]of[[-.16,0,.07],[.16,0,.07],[-.07,.13,.045],[.07,.13,.045],[-.27,.08,.035],[.27,.08,.035]])mesh(g,sp(r),L2,x,y+d,z);glow(g,col,.9,0,y,z+.05)};
const jaws=(y,z)=>{for(const q of[-1,1]){spike(g,steel,.06,.55,q*.22,y,z,-q*2.6,.5);for(let i=0;i<3;i++)spike(g,steel,.02,.14,q*(.04+i*.05),y-.02,z,3.14,0)}};
let tent,tail=[];
if(kind=='spider'){mesh(g,sp(.45),A,0,1,.1,1,.75,1);mesh(g,sp(.65),P,0,1.15,-.75,1,.85,1.25);for(let i=0;i<7;i++)spike(g,steel,.06,.45,0,1.75-Math.abs(i-3)*.05,-.25-i*.17,0,-.5);[.35,.05,-.25,-.55].forEach(z=>{leg(z,1,1);leg(z,-1,1)});eyes(1.08,.52);jaws(.82,.52)}
if(kind=='scorpion'){mesh(g,sp(.5),A,0,.75,0,1,.55,1.5);for(const q of[-1,1]){mesh(g,cy(.08,.1,.8),A,q*.55,.85,.5).rotation.set(1.1,0,-q*.7);const c=grp(g,q*.85,.95,.95);mesh(c,sp(.2),P,0,0,0,1,.7,1.3);spike(c,steel,.09,.6,.11,0,.4,0,1.57);spike(c,steel,.09,.6,-.11,0,.4,0,1.57);[.2,-.15,-.45].forEach(z=>leg(z,q,.7))}
let s=grp(g,0,.85,-.65);s.rotation.x=-1;for(let i=0;i<6;i++){mesh(s,sp(.19-i*.018),i%2?P:A,0,.15);spike(s,steel,.04,.2,0,.2,-.18,0,-1.4);tail.push(s);s=grp(s,0,.3);s.rotation.x=.42}spike(s,L2,.09,.55,0,.2,0,0,0);glow(s,col,.6,0,.4,0);eyes(.85,.75);jaws(.6,.75)}
if(kind=='kraken'){mesh(g,sp(.6,28),A,0,1.75,0,1,1.15,1);mesh(g,tor(.62,.06),L2,0,1.6).rotation.x=1.57;for(let i=0;i<9;i++)spike(g,steel,.08,.6,Math.cos(i*.7)*.45,2.35,Math.sin(i*.7)*.4-.1,-Math.cos(i*.7)*.7,Math.sin(i*.7)*.7);eyes(1.75,.6);jaws(1.35,.45);const h=grp(g,0,1.3,0);tent=tentacles(h,8,1.7,col)}
if(kind=='bio'){const flesh=mat('#4a1c30',.2,.3,'#2a0614',.7),pus=glowMat('#6dff3a');mesh(g,sp(.48,24),flesh,0,1.1,0,1,1.25,.9);for(let i=0;i<12;i++)mesh(g,sp(.08+i%3*.05),i%3?flesh:pus,Math.cos(i*2.4)*.42,.75+i*.07,Math.sin(i*2.4)*.38);eyes(1.35,.44);jaws(1,.45);for(const q of[-1,1]){leg(.25,q,.8);leg(-.3,q,.8)}tent=tentacles(grp(g,0,1.2,0),4,1.3,'#6dff3a')}
if(kind=='mech'){for(const q of[-1,1]){const l=grp(g,q*.45,1.1,0);mesh(l,bx(.28,.7,.34),A,q*.08,-.25,-.1).rotation.x=.5;mesh(l,bx(.22,.7,.26),P,q*.08,-.75,-.08).rotation.x=-.4;mesh(l,bx(.42,.16,.62),steel,q*.08,-1.05,.1);legs.push(l);mesh(g,sp(.3),P,q*.78,2,0);mesh(g,cy(.17,.2,1.1,10),A,q*.95,1.6,.35).rotation.x=1.57;mesh(g,tor(.18,.03),L2,q*.95,1.6,.9);glow(g,col,.6,q*.95,1.6,.95);for(let i=0;i<3;i++)spike(g,steel,.07,.55,q*(.55+i*.18),2.4-i*.08,-.1,-q*(.2+i*.3),0)}
mesh(g,new V.CylinderGeometry(.75,.4,1,6),A,0,1.7,0,1,1,.7);mesh(g,sp(.2),L2,0,1.75,.45);glow(g,col,1.2,0,1.75,.6);mesh(g,bx(.45,.32,.4),P,0,2.4,.15);eyes(2.42,.37);jaws(2.2,.35)}
g.traverse(o=>o.castShadow=false);
return{g,anim(t,mv,wind){legs.forEach((l,i)=>{const w=Math.sin(t*(mv?11:2)+i*2.1);l.position.z+=0;l.rotation.x=w*(mv?.35:.05);l.rotation.y=w*(mv?.2:.03)});tail.forEach((s,i)=>s.rotation.x=(i?.42:-1)+Math.sin(t*3+i*.6)*.08+(wind&&i?.16:0));
if(tent)for(const a of tent)a.seg.forEach((s,i)=>{if(i)s.rotation.z=-a.q*.27+Math.sin(t*(wind?9:2.5)+a.i*1.3+i*.7)*.28});g.position.y=kind=='kraken'?Math.sin(t*2)*.18:Math.abs(Math.sin(t*(mv?11:2)))*.04}}}
