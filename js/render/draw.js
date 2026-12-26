function draw(dt,t){if(hg){hangarFrame(dt,t);return}const menu=state=='menu',s=1-Math.exp(-dt*22),a=rain.geometry.attributes.position;
for(let i=0;i<700;i++)a.setY(i,(a.getY(i)-dt*(n==5||n==7?-1:n==6?1:7)+8)%8);a.needsUpdate=true;
for(const f of atmo)f(t);for(const f of set)f(t);for(const b of booms){b.l-=dt;b.f(b.l);if(b.l<=0)scene.remove(b.o)}booms=booms.filter(b=>b.l>0);
if(cine){filmFrame(dt,t,s);return}
if(menu){hero.root.rotation.y=Math.sin(t*.6)*.8-.2;pose(hero,{t},s);hero.head.rotation.y=-hero.root.rotation.y*.35;aura(0,0,t,0);rain.position.x=0;sun.position.set(2,4,4);cam3.position.set(-.6,1.42,2.7);cam3.lookAt(-.6,1.16,0);comp.render();return}
const X=p.x/100,a2=p.act,u=a2?a2.t/a2.d:null;hero.root.position.set(X,(G-p.y)/100,0);hero.root.rotation.y+=(p.f*.95-hero.root.rotation.y)*s*.7;hero.head.rotation.y=-hero.root.rotation.y*.45;
pose(hero,{t,d:X,mv:Math.abs(p.vx)>330?2:Math.abs(p.vx)>30?1:0,air:p.y<G&&!p.on,low:p.crouch||p.land>0,slide:p.slide,gun:p.gun>0||p.re>0,blast:p.blast>0,beam:p.beam>0,hover:p.hover,reload:p.re>0,win:state=='won',u,combo:p.combo,hurt:p.hurt>0,fall:p.dead},s);
aura(X,(G-p.y)/100,t,a2&&a2.kind=='special'?1.6:p.en/250);
if(u!=null){hero.root.updateMatrixWorld(true);const v=hero.sword.localToWorld(new V.Vector3(0,-.15,0)),w=hero.sword.localToWorld(new V.Vector3(0,-1.1,0));hist.unshift([v.x,v.y,v.z,w.x,w.y,w.z]);hist.length=Math.min(14,hist.length)}else hist=[];
arc.visible=hist.length>1;if(arc.visible){const q=arc.geometry.attributes.position;for(let i=0;i<14;i++)q.array.set(hist[Math.min(i,hist.length-1)],i*6);q.needsUpdate=true}
ring.visible=p.nova>0;if(ring.visible){ring.position.set(X,1,0);ring.scale.setScalar((1-p.nova)*11+.3)}
{const y=(G-p.y)/100;beam.visible=p.beam>0;beam.position.set(X+p.f*.25,y+1.35,.15);beam.rotation.y=p.f>0?0:Math.PI;beam.scale.set(1,1+Math.sin(t*50)*.18,1+Math.sin(t*50)*.18);jets.visible=p.hover||p.dash>0;jets.position.set(X,y,0);jets.scale.y=.8+R()*.5;palm.visible=p.blast>.12;palm.position.set(X+p.f*.7,y+1.3,.3)}
const fl=L[2]=='flight';hero.root.visible=!fl;ship.visible=fl;if(fl){ship.position.set(X,(G-p.y)/100,0);ship.rotation.z=((k.KeyW?1:0)-(k.KeyS?1:0))*.25;ship.rotation.x=Math.sin(t*2)*.08;aura(-99,0,t,0)}
const seen=new Set;for(const o of[...E,...A,...B,...Z]){seen.add(o);let g=M3.get(o);if(!g)M3.set(o,g=make(o));
g.position.set(o.x/100,o.from?(G-o.y)/100:0,o.k===undefined&&!o.from&&!o.type?-1.3:0);
if(o.from){g.rotation.z=Math.atan2(-o.vy,o.vx);if((o.m||o.tg)&&R()<.7)puff(g.position)}
else if(o.type){if(g.act){const on=o.t>1;g.warn.visible=!on;g.act.visible=on||o.type=='bomb'&&o.t>0||o.type=='crusher';if(o.type=='bomb')g.act.position.y=Math.max(.3,6-o.t*6);if(o.type=='crusher')g.act.position.y=on?.5:4}}
else if(o.k=='d'){g.position.y=(G-o.y)/100;g.rotation.y=L[2]=='flight'?0:o.f*1.2}
else if(o.k=='core'){g.eye.rotation.y=t;g.rings.forEach((r,i)=>r.rotation.set(t*(i+1)*.4,t*.7+i,0));g.scale.setScalar(o.die?o.die/2:o.wind>0?1.08:1)}
else if(g.b){g.rotation.y=o.f*1.1;g.b.anim(o.t,o.mv,o.wind>0);if(o.die){if(!g.boom){g.boom=1;blow(o.x/100,o.s,o.s)}g.scale.multiplyScalar(.96)}}
else if(g.j){if(o.die&&!g.boom){g.boom=1;blow(o.x/100,o.s,o.s)}g.j.root.rotation.y+=(o.f*1.15-g.j.root.rotation.y)*s;pose(g.j,{t:o.t,d:o.x/100,mv:o.mv?1:0,gun:o.k==null||o.k=='s',wind:o.wind>0,u:o.swing>0&&o.move=='melee'?1-o.swing*4:null,hurt:o.st>0,fall:o.die?(o.boss?2:.6)-o.die+.01:0},s)}}
for(const[o,g]of M3)if(!seen.has(o)){free(g);scene.remove(g);M3.delete(o)}
const q=sparks.geometry.attributes.position;for(let i=0;i<400;i++){const f=F[i];f?q.setXYZ(i,f.x/100,(G-f.y)/100,.2):q.setXYZ(i,0,-99,0)}q.needsUpdate=true;
camX+=(cl(X+1.2+p.f*.6,4.5,31.5)-camX)*(1-Math.exp(-dt*5));const cx=camX,k3=shake*.006;const cz=fl||E.some(e=>e.boss)?9:6.2;cam3.position.set(cx-.6+(R()-.5)*k3,2+(R()-.5)*k3,cz);cam3.lookAt(cx,fl?2.3:cz>7?1.6:.95,0);rain.position.x=cx;sun.position.set(X+3,8,5);sun.target.position.set(X,0,0);comp.render();hud()}
