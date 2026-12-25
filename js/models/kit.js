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
