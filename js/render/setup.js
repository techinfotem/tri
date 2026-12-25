const ren=new V.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));
ren.outputEncoding=V.sRGBEncoding;ren.toneMapping=V.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.toneMappingExposure=.62;
const cam3=new V.PerspectiveCamera(40,2,.1,120),studio=new V.Scene;
for(const[c,x,y,z]of[['#cfe8ff',0,5,3],['#19b8ff',-5,1,-2],['#ff7a30',5,0,-3]])mesh(studio,bx(3,3,.2),new V.MeshBasicMaterial({color:c}),x,y,z).lookAt(0,0,0);
const ENV=new V.PMREMGenerator(ren).fromScene(studio).texture;
const rp=new V.RenderPass(new V.Scene,cam3),comp=new V.EffectComposer(ren),bloom=new V.UnrealBloomPass(new V.Vector2(512,256),.7,.5,.8);
comp.addPass(rp);comp.addPass(bloom);comp.addPass(new V.ShaderPass(V.GammaCorrectionShader));
let au,halo,disc,hist=[],camX=6,stop=0;const dmg0=dmg;dmg=(...a)=>{const e=a[0];if(a[2]&&!(p.beam>0))stop=.04;if(e.hp>0&&e.hp<=a[1]&&!e.lives)p.src=Math.min(100,p.src+17);hits=t<until?hits+1:1;until=t+1.8;dmg0(...a)};
function aura(x,y,t,pw){const q=au.geometry.attributes.position;for(let i=0;i<90;i++){const h=(t*(.55+i%5*.08)+i*.137)%1,an=i*2.4+t*1.8,r=.44-.2*h;q.setXYZ(i,x+Math.cos(an)*r,y+h*2.1,Math.sin(an)*r)}q.needsUpdate=true;
halo.position.set(x,y+1.15,-.5);halo.scale.set(1.7+pw+Math.sin(t*7)*.08,2.7+pw+Math.sin(t*5)*.14,1);disc.position.set(x,y+.02,0);disc.scale.setScalar(1+Math.sin(t*4)*.08)}
let scene,sun,hero,rain,sparks,ring,arc,M3=new Map,unlocked=0,shown=0,lastHp=100,last=0;
