// animated story shots: [seconds, title, caption, camera from, camera to] (x,y,z, look x,y,z)
let cine=null;
function actor(k,x){const o=make({k,boss:k.length>1,s:T[k][4]});o.position.set(x,0,0);return o}
function film(shots,cast,hx,done){cine={shots,cast,hx,done,i:-1};$('#intro').hidden=false;next()}
function next(){const c=cine,s=c.shots[++c.i];c.t=0;c.landed=0;if(!s){cine=null;hero.root.position.y=0;$('#intro').hidden=true;c.cast.forEach(o=>scene.remove(o));c.done();return}$('#intro h2').textContent=s[1];say(s[2],c.i==1?.2:.9)}
function filmFrame(dt,t,k){const c=cine,[d,,text,a,b]=c.shots[c.i];c.t+=dt;const q=Math.min(1,c.t/d),e=q*q*(3-2*q),v=a.map((x,i)=>x+(b[i]-x)*e),last=c.i==c.shots.length-1;
$('#intro p').textContent=text.slice(0,c.t*40|0);
const y=last?Math.max(0,7-c.t*c.t*14):0;hero.root.visible=true;hero.root.position.set(c.hx,y,0);hero.root.rotation.y=.35;pose(hero,{t,air:y>0,low:y==0&&c.t<1.1&&last},k);aura(c.hx,y,t,last?1:0);
if(last&&!y&&!c.landed){c.landed=1;blow(c.hx,.2,1.6);boom();shake=20}shake*=.9;
for(const o of c.cast){if(o.j){o.j.root.rotation.y=.2;pose(o.j,{t,mv:c.i?0:1,wind:c.t>d*.6},k)}if(o.b)o.b.anim(t,!c.i,c.t>d*.5)}
sun.position.set(v[3]+3,8,6);sun.target.position.set(v[3],0,0);const j=(R()-.5)*shake*.006;cam3.position.set(v[0]+j,v[1]+j,v[2]);cam3.lookAt(v[3],v[4],v[5]);comp.render();if(c.t>d+.7)next()}
function deploy(){const k=L[8],z=BEAST[k]?1.5:T[k][4],big=k=='core'?2.6:BEAST[k]?1.5:1.25*z,x=p.x/100;$('#h').hidden=true;
film([[5,LANDS[n][0],LANDS[n][5]+' Mission '+(lv+1)+': '+L[0]+'.',[0,6,17,7,3,-8],[22,2.5,11,26,2.5,-8]],
[5,L[9],L[1]+'. Know your enemy.',[37.5,.4,z*3+3,40,big,0],[41,big+.3,z*2.4+1.6,40,big,0]],
[3.5,'Commander Rohit','Team-Index, deploying.',[x+3.5,.4,5.5,x,2.6,0],[x+1.8,1.5,4.2,x,1.1,0]]],[actor(k,40)],x,()=>{$('#h').hidden=false})}
function prologue(){$('#m').style.display='none';film([[5,'2091','Nuclear fire turned the sky red.',[-4,9,22,8,5,-30],[10,4,15,18,4,-30]],
[6,'The Termins','A machine army from beyond walks the ruins.',[27,.5,9,31,1.5,0],[40,2.5,8,37,1.3,0]],
[5,'Team-Index','One captain still stands. Rohit carries the Source.',[3.5,.4,5.5,0,2.6,0],[1.5,1.5,4,0,1.15,0]]],['g','h','a','x','s'].map((k,i)=>actor(k,30+i*2.5)),0,()=>{$('#m').style.display='block'})}
