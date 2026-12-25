// soundtrack, effects, voices
if(CFG.mv===undefined){CFG.mv=.6;CFG.fv=.8}if(CFG.voice===undefined)CFG.voice=1;
let mus,sfxg,dly,nz,seq=0,nextT=0,was='';
function initAudio(){if(mus)return;const out=AC.createDynamicsCompressor();out.threshold.value=-14;out.connect(AC.destination);sfxg=AC.createGain();sfxg.connect(out);mus=AC.createGain();mus.connect(out);
dly=AC.createDelay();dly.delayTime.value=.28;const fb=AC.createGain();fb.gain.value=.35;dly.connect(fb);fb.connect(dly);dly.connect(mus);nz=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}
function tone(f,t,d,type,v,to,out,cut,att){const o=AC.createOscillator(),g=AC.createGain(),q=AC.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);q.frequency.value=cut||7000;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(att||.006,d/3));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q);q.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
function noise(t,d,v,f,type,to,out){const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nz;s.loop=true;q.type=type;q.frequency.setValueAtTime(f,t);if(to)q.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q);q.connect(g);g.connect(out);s.start(t);s.stop(t+d)}
const SFX={laser:t=>{tone(1900,t,.16,'sawtooth',.13,160,sfxg,5000);tone(2900,t,.1,'sine',.09,350,sfxg)},
rail:t=>{tone(120,t,.45,'sawtooth',.2,2800,sfxg,3000);tone(3200,t+.05,.4,'sine',.14,60,sfxg);noise(t,.2,.2,6000,'highpass',0,sfxg)},
shot:t=>{noise(t,.28,.45,2600,'lowpass',180,sfxg);tone(170,t,.22,'sine',.4,38,sfxg)},
plasma:t=>{tone(85,t,.45,'sine',.45,430,sfxg);tone(170,t,.4,'square',.07,720,sfxg,1500);noise(t,.3,.14,900,'bandpass',3200,sfxg)},
beam:t=>{for(const f of[110,111.5,220,331])tone(f,t,.95,'sawtooth',.08,f*1.5,sfxg,3200,.08);noise(t,.95,.12,2800,'bandpass',5500,sfxg)},
missile:t=>{for(let i=0;i<4;i++)noise(t+i*.08,.55,.18,350,'bandpass',3600,sfxg);tone(75,t,.35,'sine',.35,40,sfxg)},
boom:t=>{noise(t,1.4,.65,2600,'lowpass',45,sfxg);tone(110,t,1.2,'sine',.6,22,sfxg);noise(t+.02,.12,.3,4000,'highpass',0,sfxg)},
ui:t=>tone(1200,t,.07,'sine',.07,1900,sfxg),
braam:t=>{for(const f of[55,55.6,82.4,110])tone(f,t,2.6,'sawtooth',.14,0,sfxg,900,.2);noise(t,2.2,.18,220,'lowpass',0,sfxg)}};
function sfx(name){if(!AC||!CFG.fv)return;initAudio();sfxg.gain.value=CFG.fv;SFX[name](AC.currentTime)}
function snd(f,d=.1,type='square',v=.05,to=f/3){if(!AC||!CFG.fv)return;initAudio();sfxg.gain.value=CFG.fv;tone(f,AC.currentTime,d,type=='square'?'triangle':type,v,to,sfxg,2600)}
function boom(){sfx('boom')}
function say(text,pitch){if(!CFG.voice||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.pitch=pitch;u.rate=pitch<.5?.8:1;speechSynthesis.speak(u)}
const ROOT=[55,58.3,49,65.4,51.9,43.7,61.7,46.2,69.3,41.2],PROG=[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]],MEL=[12,0,15,14,0,12,10,0,7,0,10,12,0,15,19,0],semi=(f,k)=>f*2**(k/12);
setInterval(()=>{if(!AC||AC.state!='running')return;initAudio();if(state=='won'&&was!='won'&&CFG.fv)[1,1.26,1.5,2].forEach((m,i)=>tone(330*m,AC.currentTime+i*.14,1,'triangle',.18,0,sfxg));was=state;
mus.gain.value=CFG.mv;if(!CFG.mv){nextT=0;return}const mood=cine?'cine':state!='play'?'menu':E&&E.some(e=>e.boss)?'boss':'fight',step={menu:.19,cine:.19,boss:.108,fight:.125}[mood];if(nextT<AC.currentTime)nextT=AC.currentTime+.05;
while(nextT<AC.currentTime+.3){const t=nextT,s=seq%16,bar=seq/16|0,ch=PROG[bar%4],r=ROOT[state=='menu'?0:n];
if(s==0)for(const k of ch)for(const det of[1,1.006])tone(semi(r*4,k)*det,t,step*17,'sawtooth',.018,0,mus,1100,step*4);
if(mood=='fight'||mood=='boss'){if(s%4==0)tone(140,t,.22,'sine',.5,42,mus);if(s==4||s==12){noise(t,.18,.2,2200,'bandpass',0,mus);tone(200,t,.1,'triangle',.12,100,mus)}if(s%2==0||mood=='boss')noise(t,.035,s%4==2?.08:.035,9000,'highpass',0,mus);
if(s%4)tone(semi(r,ch[0]+(s%8==6?12:0)),t,step*.95,'sawtooth',.18,0,mus,450);if(bar%8>3&&MEL[s]){const f=semi(r*4,MEL[s]);tone(f,t,step*2,'square',.03,0,mus,2600);tone(f,t,step,'square',.02,0,dly,2000)}else if(s%2)tone(semi(r*8,ch[s%3]),t,step*.8,'triangle',.02,0,mus)}
else{if(s%8==0)tone(r,t,step*9,'sine',.22,0,mus,500,.1);if(s%2==0){const f=semi(r*8,ch[(s/2|0)%3]);tone(f,t,step*3,'triangle',.035,0,mus);tone(f,t,step*2,'sine',.025,0,dly)}if(mood=='cine'&&s==0){tone(75,t,1.5,'sine',.5,32,mus);noise(t,1.6,.11,320,'lowpass',0,mus)}}
seq++;nextT+=step}},100);
addEventListener('pointerdown',e=>{AC=AC||(window.AudioContext&&new AudioContext());AC&&AC.resume();if(e.target.closest&&e.target.closest('button'))sfx('ui')},true);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume();if(document.hidden&&window.speechSynthesis)speechSynthesis.cancel()});
