$('#pa').onclick=()=>{state='pause';panel('Paused','Resume')};$('#ex').onclick=menu;$('#nx').onclick=()=>{if(state=='pause'){state='play';$('#msg').hidden=true}else go(lv<49?lv+1:0)};
for(const b of document.querySelectorAll('[data-k]')){const c=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();k[c]=hit[c]=1};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>delete k[c]}
{const pad=$('#pad');let id=null,x,y;const set=(c,v)=>{if(v&&!k[c])hit[c]=1;v?k[c]=1:delete k[c]},move=(dx,dy)=>{$('#stick s').style.transform=`translate(${cl(dx,-45,45)}px,${cl(dy,-45,45)}px)`;set('KeyW',dy<-45);set('KeyD',dx>12);set('KeyA',dx<-12);set('ShiftLeft',Math.abs(dx)>55);set('KeyS',dy>40)};
pad.onpointerdown=e=>{id=e.pointerId;x=e.clientX;y=e.clientY;pad.setPointerCapture(id)};pad.onpointermove=e=>{if(e.pointerId===id)move(e.clientX-x,e.clientY-y)};pad.onpointerup=pad.onpointercancel=()=>{id=null;move(0,0)}}
onkeydown=e=>{if(!e.repeat)hit[e.code]=1;k[e.code]=1};onkeyup=e=>delete k[e.code];onblur=()=>{k={}};
$('#cfg').onclick=()=>{$('#msg').hidden=true;$('#m').style.display='block';tab('Armoury')};
