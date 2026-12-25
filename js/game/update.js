function update(dt){t+=dt;shake*=.88;const pr=c=>hit[c];
if(p.dead){p.dead+=dt;if(p.dead>2)reset();return}
p.inv-=dt;p.hurt-=dt;p.en=Math.min(100,p.en+dt*3*SUITS[CFG.suit][6]);
const dir=(k.KeyD?1:0)-(k.KeyA?1:0),ground=p.y>=G||p.on,run=k.ShiftLeft||k.ShiftRight;p.crouch=k.KeyS&&ground;
if(p.dash>0){p.dash-=dt}else{let v=dir*(run?430:dir?250:0)*SUITS[CFG.suit][7];if(p.crouch&&!p.slide)v=0;if(p.act&&ground)v*=.2;p.vx+=(v-p.vx)*Math.min(1,dt*14);if(dir)p.f=dir}
if(pr('KeyS')&&ground&&run&&dir){p.slide=1;p.dash=.45;p.vx=p.f*560;p.inv=.3}if(!(p.dash>0))p.slide=0;
if(pr('Space')&&!(p.dash>0)){p.dash=.22;p.vx=(dir||p.f)*850;p.inv=.35;snd(300,.15,'sine',.1,900)}
if(pr('KeyW')&&(ground||p.j<2)){p.vy=-720;p.j=ground?1:2;p.y-=1;snd(240,.1,'sine',.05,480)}
p.hover=k.KeyW&&!ground&&p.vy>-60&&p.en>1;p.vy+=1900*dt;if(p.hover){p.vy=Math.min(p.vy,-10);p.en-=16*dt}const oy=p.y;p.y+=p.vy*dt;p.on=0;if(p.vy>=0&&!k.KeyS)for(const[px,py]of PLAT)if(oy<=py+2&&p.y>=py&&Math.abs(p.x-px)<130){p.y=py;p.vy=0;p.j=0;p.on=1}if(p.y>=G){if(p.vy>600){p.land=.15;fx(p.x,G,'#678',6,120)}p.y=G;p.vy=0;p.j=0}p.land-=dt;
p.x=cl(p.x+p.vx*dt,40,END-40);
p.palm-=dt;p.blast-=dt;p.nova-=dt;const near=(x,d)=>E.filter(e=>!e.die&&(!d||(e.x-x)*d>0)&&Math.abs(e.x-x)<850).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
if(k.KeyJ&&!(p.palm>0)){p.palm=.22;p.blast=.25;const e=near(p.x,p.f),y=p.y-120,vy=e?(e.y-90*e.s-y)/Math.max(80,Math.abs(e.x-p.x))*1300:0;shoot(p.x+p.f*55,y,p.f*1300,vy,'p',22);B[B.length-1].big=1;if(++p.combo%4==0)Object.assign(B[B.length-1],{d:70,blast:120,c:'#ffffff',seen:new Set});sfx('laser')}
if(pr('KeyK')&&p.en>=30&&!(p.beam>0)){p.en-=30;p.beam=.9;p.tick=0;sfx('beam')}
if(p.beam>0){p.beam-=dt;p.tick-=dt;if(p.tick<=0){p.tick=.12;const en=p.en;for(const e of E)if(!e.die&&(e.x-p.x)*p.f>0&&Math.abs(e.x-p.x)<900)dmg(e,18,true);p.en=en;shake=7}}
if(pr('KeyE')&&p.en>=25){p.en-=25;for(let i=0;i<6;i++){shoot(p.x-p.f*20,p.y-150,p.f*(i*70-100),-420-i*50,'p',34);Object.assign(B[B.length-1],{m:1,l:2.6})}sfx('missile')}
if(pr('KeyF')&&p.src>=100){p.src=0;const q=SUITS[CFG.suit][8];p.nova=1;p.inv=q=='shield'?8:2;if(q=='heal'){p.hp=100;p.ar=60;p.en=100}else if(q!='shield')for(const e of[...E])if(!e.die){dmg(e,q=='storm'?500:250,true);if(q=='freeze')e.st=5}boom();shake=30}
p.dr=(p.dr||1)-dt;if(p.dr<0){const e=near(p.x,p.f);if(e){p.dr=1;shoot(p.x-p.f*50,p.y-200,p.f*900,(e.y-90*e.s-p.y+200)/Math.max(80,Math.abs(e.x-p.x))*900,'p',8);B[B.length-1].c=WPN[p.w?CFG.w2:CFG.w1][8]}}
if(pr('KeyQ')){p.w^=1;p.re=0}const gn=WPN[p.w?CFG.w2:CFG.w1],cap=gn[1];
if((pr('KeyR')||p.am[p.w]<=0)&&!p.re&&p.am[p.w]<cap){p.re=1.1;snd(150,.3)}
if(p.re){p.re-=dt;if(p.re<=0){p.re=0;p.am[p.w]=cap}}
p.cool-=dt;p.gun-=dt;if(k.KeyL&&!(p.cool>0)&&!p.re&&p.am[p.w]>0){p.am[p.w]--;p.cool=gn[2];p.gun=.2;const y=p.y-118,q=near(p.x,p.f),up=q?(q.y-90*q.s-y)/Math.max(80,Math.abs(q.x-p.x))*gn[5]:0;
for(let i=0;i<gn[4];i++){shoot(p.x+p.f*60,y,p.f*gn[5],up+(i-(gn[4]-1)/2)*55,'p',gn[3]);Object.assign(B[B.length-1],{c:gn[8],pierce:gn[6],blast:gn[7],seen:new Set})}sfx(gn[7]?'plasma':gn[6]?'rail':gn[4]>1?'shot':'laser')}
const mode=L[2],boss=['colossus','titan','core'].includes(mode);
spawnT-=dt;if(spawnT<0&&!boss&&(left>0||mode=='survive')&&E.filter(e=>e.k!='o').length<3+(lv/17|0)){add(L[5][R()*L[5].length|0],cl(p.x+(R()<.75?750:-650),80,END-80));left--;spawnT=1.7-lv*.022}
if(boss&&!cp.b&&p.x>1700&&!E.some(e=>e.boss)&&!F.won){F.won=1;cp=1650;add(mode,p.x+600)}
if(p.x>1800&&!boss)cp=1800;
for(const e of E){const d=T[e.k];e.t+=dt;if(e.die){e.die-=dt;continue}if(!d)continue;
if(e.st>0){e.st-=dt;continue}let tx=p.x,ty=p.y;const al=A.find(a=>Math.abs(a.x-e.x)<Math.abs(tx-e.x));if(al&&!e.boss)tx=al.x;
const dx=tx-e.x,dist=Math.abs(dx);e.f=Math.sign(dx)||1;e.cd-=dt;e.mv=0;
if(e.boss){const ph=e.hp<e.max*.33?3:e.hp<e.max*.66?2:1;if(ph>e.ph){e.ph=ph;e.st=1;boom();add(n==9?'d':'g',e.x+200);continue}}
if(e.k=='d')e.y=380+Math.sin(e.t*3)*50;
if(e.wind>0){e.wind-=dt;if(e.wind<=0){const m=e.move;e.swing=.25;
if(m=='shot'){const N=e.boss?e.ph*2+1:1;for(let i=0;i<N;i++){const y=e.y-100*e.s,x=e.x+e.f*40,an=Math.atan2(p.y-90-y,p.x-x)+(i-(N-1)/2)*.17;shoot(x,y,Math.cos(an)*430,Math.sin(an)*430,'e',d[3]);if(e.k=='b')B[B.length-1].c='#6dff3a'}snd(500,.15)}
else if(m=='slam'){for(const s of[-1,1])shoot(e.x+s*80,G-22,s*(330+e.ph*60),0,'e',18);boom();shake=14}
else if(m=='rain'){for(let i=0;i<3+e.ph*2;i++)Z.push({type:'bomb',x:p.x+(R()-.5)*700,t:-R()})}
else if(Math.abs(p.x-e.x)<d[2]+30&&p.y>G-110*e.s)hurt(d[3],e.x)}}
else if(dist>d[2]&&!(e.boss&&e.cd<0)){e.x+=e.f*d[1]*(e.boss?1+e.ph*.2:1)*dt;e.mv=1}
else if(e.cd<0){e.move=e.boss?(e.k=='core'?['shot','rain','slam']:['melee','slam',e.k=='titan'?'rain':'shot'])[R()*(e.ph>1?3:2)|0]:'sdb'.includes(e.k)?'shot':'melee';
if(e.move=='melee'&&dist>d[2])e.x=p.x-e.f*d[2]*.8;e.wind=e.boss?.9-e.ph*.12:e.k=='a'?.28:.5;e.cd=e.boss?2.4-e.ph*.35:1.6+R()-lv*.01;snd(e.boss?90:300,.2,'square',.035,e.boss?300:120)}
e.swing-=dt}
E=E.filter(e=>!(e.die<=0));
for(const al of A){al.t+=dt;al.cd-=dt;const e=E.find(e=>!e.die&&Math.abs(e.x-al.x)<550);al.mv=!e&&al.x<p.x-90;if(al.mv)al.x+=220*dt;if(e){al.f=Math.sign(e.x-al.x)||1;if(al.cd<0){al.cd=.9;shoot(al.x+al.f*40,G-110,al.f*900,0,'a',7)}}}
for(const b of B){if(b.m&&b.l<2.35){const e=near(b.x);if(e){const dx=e.x-b.x,dy=e.y-90*e.s-b.y,q=Math.hypot(dx,dy)||1;b.vx+=(dx/q*1000-b.vx)*dt*7;b.vy+=(dy/q*1000-b.vy)*dt*7}}b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.from=='e'){if(Math.abs(b.x-p.x)<25&&b.y>p.y-(p.crouch?95:175)&&b.y<p.y&&!(p.inv>0)){hurt(b.d,b.x);b.l=0}}
else for(const e of E)if(!e.die&&!(b.seen&&b.seen.has(e))&&Math.abs(b.x-e.x)<32*e.s+Math.abs(b.vx)*dt/2&&b.y<e.y+10&&b.y>e.y-190*e.s){dmg(e,b.d);if(b.blast){for(const o of E)if(o!=e&&!o.die&&Math.abs(o.x-e.x)<b.blast)dmg(o,b.d*.6);fx(b.x,b.y,b.c,30,450);boom()}if(b.pierce)b.seen.add(e);else b.l=0;break}}
B=B.filter(b=>b.l>0);
const h=L[6];
if(h=='wind'){if(t%7>5)p.x=Math.max(40,p.x-130*dt)}else if(t%(boss?5:2.6)<dt){Z.push({type:h,x:p.x+200+R()*400,t:0})}
for(const z of Z){z.t+=dt;const dx=Math.abs(p.x-z.x),on=z.t>1&&z.t<1.8;
if(z.type=='med'){if(dx<45){p.hp=Math.min(100,p.hp+22);p.ar=Math.min(60,p.ar+15);z.t=20;snd(500,.3,'sine',.1,1200)}}
else if(on&&(z.type=='laser'?dx<22:z.type=='crusher'||z.type=='bomb'?dx<65:dx<110&&p.y>G-30))hurt(14,z.x);
if(z.type=='bomb'&&z.t>1&&!z.b){z.b=1;boom();fx(z.x,G,'#f82',30,450)}}
Z=Z.filter(z=>z.t<(z.type=='med'?12:1.8));
for(const f of F){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=700*dt;f.l-=dt}const won=F.won;F=F.filter(f=>f.l>0);F.won=won;
const clear=!E.some(e=>!e.die);
if(boss?F.won&&clear:mode=='survive'?t>60:mode=='destroy'?!E.some(e=>e.k=='o')&&p.x>END-200:left<=0&&clear&&p.x>END-200){state='won';[440,554,659,880].forEach((f,i)=>setTimeout(()=>snd(f,.5,'triangle',.1,f),i*160))}
cam+=(cl(p.x-480,0,END-W)-cam)*Math.min(1,dt*8)}
