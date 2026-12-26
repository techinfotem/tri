const VK=['a','h','colossus','g','l','a','s','titan','h','core'],VN=['Night Stalker','Iron Butcher','Tide Colossus','Sky Reaper','Liquid Wraith','Death Runner','Dead Eye','Titan War Engine','Orbital Butcher','The Command Core'];
let intro=0,vil,hits=0,until=0;
const IC={KeyJ:'M12 7a5 5 0 1 0 .1 0M12 1v3M20 4l-2 2M23 12h-3M20 20l-2-2M4 4l2 2',KeyF:'M12 2l9 5v10l-9 5-9-5V7zM12 8a4 4 0 1 0 .1 0',KeyL:'M12 5a7 7 0 1 0 .1 0M12 2v6M12 16v6M2 12h6M16 12h6',Space:'M4 6l6 6-6 6M13 6l6 6-6 6',KeyW:'M5 12l7-7 7 7M5 19l7-7 7 7',KeyK:'M3 9h5v6H3zM8 10h13M8 14h13M8 12h14',KeyE:'M5 20l5-5M9 11l7-7 4-1-1 4-7 7zM4 14l3-1M10 20l1-3',KeyQ:'M4 8h14l-4-4M20 16H6l4 4',pa:'M8 5v14M16 5v14'};
const svg=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
function quality(){ren.setPixelRatio(CFG.quality?Math.min(window.devicePixelRatio||1,1.5):1);bloom.enabled=!!CFG.quality;ren.shadowMap.enabled=!!CFG.quality;size()}
const tall=window.matchMedia?matchMedia('(orientation:portrait) and (pointer:coarse)'):{};
function go(i){hits=0;until=0;booms=[];start(i);camX=4.5;AC&&AC.resume&&AC.resume();shown=0;k={};$('#h').hidden=false;$('#msg').hidden=true;world();deploy();try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
function menu(){state='menu';cine=null;$('#intro').hidden=true;$('#m').style.display='block';$('#h').hidden=true;$('#msg').hidden=true;tab('Map');world()}
