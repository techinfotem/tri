function hurt(d,x){if(CFG.god||p.inv>0||p.dead)return;d*=CFG.diff*SUITS[CFG.suit][4];if(p.crouch&&!p.act){d*=.35;snd(900,.08)}const a=Math.min(p.ar,d*.6);p.ar-=a;p.hp-=d-a;p.inv=.6;p.hurt=.25;p.vx=p.x<x?-250:250;shake=8;fx(p.x,p.y-90,'#f55');snd(200,.2,'sawtooth',.1);if(p.hp<=0){p.dead=.01;boom()}}
function dmg(e,d,heavy){if(e.hp<=0)return;d*=SUITS[CFG.suit][5];e.hp-=d;fx(e.x,e.y-90*e.s,L[4],8);snd(heavy?160:620,.09,'sawtooth',.09);p.en=Math.min(100,p.en+4);
if(!e.boss&&e.k!='o'&&(heavy||e.k!='h')){e.st=heavy?.6:.25;e.wind=0;e.x+=p.f*(heavy?45:14)}
if(e.hp<=0){if(e.lives){e.lives=0;e.hp=e.max*.5;e.st=1.4;return}boom();shake=e.boss?25:6;fx(e.x,e.y-70*e.s,'#fa4',e.boss?120:28,e.boss?600:300);e.die=e.boss?2:.6;if(R()<.3)Z.push({type:'med',x:e.x,t:0})}}
function shoot(x,y,vx,vy,from,d){B.push({x,y,vx,vy,from,d,l:1.6})}
