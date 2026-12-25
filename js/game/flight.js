// battleship combat
let ship;const goal=()=>10+(lv/4|0);
function flight(dt){t+=dt;shake*=.88;if(p.dead){p.dead+=dt;if(p.dead>2)reset();return}
if(!p.fly){p.fly=1;p.x=900;p.y=350;p.kills=0;A=[]}
const S=SUITS[CFG.suit],wp=WPN[p.w?CFG.w2:CFG.w1];p.inv-=dt;p.cool-=dt;p.en=Math.min(100,p.en+dt*5*S[6]);p.f=1;
p.x=cl(p.x+((k.KeyD?1:0)-(k.KeyA?1:0))*420*SHIPS[CFG.ship][2]*dt,600,1500);p.y=cl(p.y+((k.KeyS?1:0)-(k.KeyW?1:0))*360*SHIPS[CFG.ship][2]*dt,170,560);
if(hit.KeyQ)p.w^=1;
if(hit.KeyF&&p.src>=100){p.src=0;for(const e of E)if(!e.die){dmg(e,999);p.kills++}boom();shake=30}
if((k.KeyJ||k.KeyL)&&!(p.cool>0)){p.cool=Math.max(.1,wp[2]*.7);for(let i=0;i<wp[4];i++)for(const q of[[-18,18],[-30,0,30],[-40,-14,14,40]][SHIPS[CFG.ship][3]-1]){shoot(p.x+90,p.y+q,wp[5],(i-(wp[4]-1)/2)*70,'p',wp[3]*.7);B[B.length-1].c=wp[8]}sfx('laser')}
if((hit.KeyE||hit.KeyK)&&p.en>=25){p.en-=25;for(const e of E.filter(e=>!e.die).slice(0,5)){shoot(p.x,p.y,300,-200,'p',90);Object.assign(B[B.length-1],{tg:e,l:2.5,c:'#ff8a20'})}sfx('missile')}
spawnT-=dt;if(spawnT<0&&E.length<4+(lv/15|0)){const big=R()<.2,hp=(big?160:40)*(1+lv*.04)*(.6+.4*CFG.diff);E.push({k:'d',big,x:p.x+950,y:260+R()*380,hp,max:hp,s:big?1.6:.8,f:-1,t:0,cd:1+R(),st:0,v:(big?110:220)+lv*3});spawnT=1.3-lv*.015}
for(const e of E){e.t+=dt;if(e.die){e.die-=dt;continue}e.x-=e.v*dt;e.y+=Math.sin(e.t*2)*90*dt;e.cd-=dt;const ey=e.y-90;
if(e.cd<0){e.cd=(e.big?1.1:2)-lv*.01;const a=Math.atan2(p.y-ey,p.x-e.x);shoot(e.x,ey,Math.cos(a)*(420+lv*4),Math.sin(a)*(420+lv*4),'e',7+lv*.2)}
if(Math.abs(e.x-p.x)<70&&Math.abs(ey-p.y)<50){hurt(16,e.x);dmg(e,99)}if(e.x<p.x-800)e.gone=1}
for(const b of B){if(b.tg&&!b.tg.die){const dx=b.tg.x-b.x,dy=b.tg.y-90-b.y,q=Math.hypot(dx,dy)||1;b.vx+=(dx/q*1100-b.vx)*dt*6;b.vy+=(dy/q*1100-b.vy)*dt*6}b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
if(b.from=='e'){if(Math.abs(b.x-p.x)<60&&Math.abs(b.y-p.y)<35){hurt(b.d,b.x);b.l=0}}else for(const e of E)if(!e.die&&Math.abs(b.x-e.x)<55*e.s+25&&Math.abs(b.y-e.y+90)<40*e.s+10){dmg(e,b.d);if(e.hp<=0)p.kills++;b.l=0;break}}
B=B.filter(b=>b.l>0);E=E.filter(e=>!e.gone&&!(e.die<=0));for(const f of F){f.x+=f.vx*dt;f.y+=f.vy*dt;f.l-=dt}F=F.filter(f=>f.l>0);
if(p.kills>=goal())state='won';camX+=(p.x/100+3-camX)*dt*4}
