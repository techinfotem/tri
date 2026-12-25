const W=1280,G=600,END=3600,$=s=>document.querySelector(s),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// hp, speed, range, damage, scale, colour
const T={x:[90,85,190,14,1.15,'#1a1024'],g:[50,110,70,9,1,'#39424e'],a:[38,250,65,12,.92,'#5b1e2c'],h:[150,65,95,22,1.35,'#4d4a3c'],s:[45,80,460,9,1,'#263e58'],d:[35,130,380,8,.7,'#667'],l:[80,125,80,13,1.08,'#050608'],
colossus:[900,90,190,20,2.6,'#06090b'],titan:[1300,55,230,26,3,'#4a2c14'],core:[1700,0,900,16,3,'#1b0624']};
let lv=0,k={},hit={},AC,L,n=0,p,E,B,F,Z,A,cam,t,state='menu',left,spawnT,cp,shake=0,beat=0;
function snd(f,d=.1,type='square',v=.05,to=f/3){if(!AC||!CFG.vol)return;const o=AC.createOscillator(),g=AC.createGain(),c=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,c);o.frequency.exponentialRampToValueAtTime(to,c+d);g.gain.setValueAtTime(v,c);g.gain.exponentialRampToValueAtTime(.001,c+d);o.connect(g).connect(AC.destination);o.start();o.stop(c+d)}
const boom=()=>{snd(130,.5,'sawtooth',.14,25);snd(70,.6,'triangle',.2,20)};
setInterval(()=>{if(state!='play')return;const b=E.some(e=>e.boss),s=beat++,root=[55,55,65,49][(s>>4)%4]*(1+n%3*.06);
if(s%(b?2:4)==0)snd(root*2,.18,'sawtooth',.045,root);if(s%4==0)snd(110,.12,'sine',.12,35);if(s%32==0)snd(root*6,3,'sine',.025,root*6);if(s%64==40)snd(180,1.5,'triangle',.012,240)},140);
function start(i){lv=i;n=i/5|0;L=LV[i];AC=AC||(window.AudioContext&&new AudioContext());$('#m').style.display='none';cp=150;reset()}
function reset(){p={palm:0,beam:0,blast:0,tick:0,nova:0,src:0,x:cp,y:G,vx:0,vy:0,f:1,hp:100,ar:60,en:30,am:[WPN[CFG.w1][1],WPN[CFG.w2][1]],w:0,re:0,j:0,act:null,q:0,combo:0,inv:1,hurt:0,dead:0};
E=[];B=[];F=[];Z=[];A=[];t=0;cam=0;spawnT=1;left=6+(lv*.35|0);state='play';
if(L[2]=='destroy')[1200,2200,3200].forEach(x=>E.push({k:'o',x,y:G,hp:120,max:120,f:-1,t:0,cd:9,st:0,s:1}));
A=[...Array(CFG.team)].map((q,i)=>({x:cp-60-i*55,y:G,t:i,cd:i*.3,f:1}))}
function add(kind,x){const d=T[kind],m=(1+lv*.055)*(.6+.4*CFG.diff);E.push({k:kind,x,y:kind=='d'?390:G,hp:d[0]*m,max:d[0]*m,f:-1,t:0,cd:1,st:0,wind:0,s:d[4],boss:kind.length>1,ph:1,lives:kind=='l'?1:0});snd(kind.length>1?60:420,.3,'square',.04,kind.length>1?200:90)}
function fx(x,y,c,m=10,sp=300){for(let i=0;i<m;i++)F.push({x,y,vx:(R()-.5)*sp*2,vy:(R()-.7)*sp,l:.3+R()*.4,c})}
