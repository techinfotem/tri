// burning wrecks, fleeing civilians, war machines, missiles
function missile(g){const m=mat('#c8d0da',1,.25);mesh(g,cy(.05,.05,.34),m).rotation.z=-1.5708;mesh(g,new V.ConeGeometry(.05,.13,10),mat('#c0281c',.6,.4),.23,0,0).rotation.z=-1.5708;mesh(g,bx(.09,.18,.012),m,-.14);mesh(g,bx(.09,.012,.18),m,-.14);glow(g,'#ffa030',.55,-.25);glow(g,'#fff2b0',.22,-.2)}
function puff(at){const s=glow(scene,'#8a8f9a',.2,at.x,at.y,at.z);s.material.blending=V.NormalBlending;booms.push({o:s,l:.5,f:a=>{s.scale.setScalar(.14+(.5-a));s.material.opacity=Math.max(0,a*.9)}})}
function blaze(x,y,z,s){const a=glow(scene,'#ff5a08',s,x,y,z),b=glow(scene,'#ffd060',s*.5,x,y,z+.1),m=glow(scene,'#15100e',s,x,y,z-.1);m.material.blending=V.NormalBlending;
set.push(t=>{const f=1+Math.sin(t*13+x)*.2+Math.sin(t*29+z)*.12,q=(t*.3+x*.17)%1;a.scale.set(s*f,s*1.4*f,1);b.scale.setScalar(s*.5/f);m.position.y=y+s*.6+q*3;m.scale.setScalar(s+q*3);m.material.opacity=.6*(1-q)})}
function battlefield(){const black=mat('#04060a',.3,.85),hull=mat('#1c1a18',.6,.55),shot=mat('#200600',0,1,'#ffb040',3);
['spider','mech','scorpion','kraken'].forEach((kind,i)=>{const w=beast(kind,'#ff5a10'),x=i*10+3;w.g.position.set(x,-.3,-5.2-i%2);w.g.rotation.set(i%2?1.25:.15,i*1.7,i%2?.3:1.05);scene.add(w.g);blaze(x+.5,.5,-4.5-i%2,1)});
for(let i=0;i<7;i++){const h=grp(scene,0,0,-3.6-i%3*.45);mesh(h,bx(.22,.52,.15),black,0,.88);mesh(h,sp(.12),black,0,1.28);const legs=[-1,1].map(q=>{const l=grp(h,q*.06,.64);mesh(l,bx(.09,.64,.1),black,0,-.32);return l});const dir=i%2?1:-1,v=1.8+R()*1.4;
set.push(t=>{h.position.x=((t*v*dir+i*6.3)%46+46)%46-6;h.rotation.z=-dir*.18;legs.forEach((l,j)=>l.rotation.z=Math.sin(t*11+i+j*3.14)*.8)})}
for(let i=0;i<3;i++){const tank=grp(scene,i*15+7,-.3,-10);mesh(tank,bx(3.2,.5,1.8),black,0,.2);mesh(tank,bx(2.8,.65,1.6),hull,0,.7);mesh(tank,bx(1.4,.55,1),hull,-.2,1.3);mesh(tank,cy(.11,.11,2.2),hull,1.2,1.45).rotation.z=-1.45;const flash=glow(tank,'#ffb040',1.8,2.4,1.55),round=mesh(tank,bx(1.5,.05,.05),shot,0,1.6);
set.push(t=>{const q=(t*.55+i*.37)%1;flash.visible=q<.09;round.visible=q<.6;round.position.set(2.4+q*22,1.55+q*3,0)});blaze(i*15+4,.2,-8,1.3)}}
