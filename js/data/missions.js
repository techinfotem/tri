// land: name, sky, neon, hazard, enemy mix, chapter story, boss name, boss type, mission names
const LANDS=[
['Ruined Metropolis','#07122a','#19b8ff','laser','ggga','The bombs fell on the city first.','Warden Kraken','colossus','Nightfall,Broken Avenue,Last Siren,Skyline Hunt'],
['Iron District','#1a0f0a','#ff8a2a','crusher','ghgs','The factories never stop building Termins.','Forge Tyrant','titan','Rust Gate,Assembly Line,Furnace Watch,Smoke Run'],
['Toxic Harbour','#031418','#14e0c0','floor','labx','The sea glows where the reactors sank.','Abyss Octon','colossus','Black Tide,Drowned Docks,Acid Surge,Storm Flight'],
['Sky Bridges','#101838','#8aa8ff','wind','ddxg','Above the fallout, the bridges still stand.','Cloud Reaper','titan','High Road,Relay Towers,Swarm Line,Jet Stream'],
['Ghost Labs','#06140c','#5dff9a','gas','baxb','Here the machines learned to grow arms.','Doctor Hydra','colossus','Silent Ward,Gene Vats,Lockdown,Vent Escape'],
['Ash Wastes','#1c0808','#ff4a4a','bomb','ghxad','Nothing but craters and walking giants remain.','Colossus Rex','titan','Fallout,Silo Field,Deadline,Ash Wings'],
['Frozen Array','#0a101c','#9ae8ff','laser','gsxhs','The signal hides under the ice.','The Frost Mind','colossus','Whiteout,Dish Break,Cold Siege,Aurora Run'],
['Titan Forge','#1d0b03','#ffb02a','crusher','hhxg','The greatest war machines wake here.','Titan Prime','titan','Molten Path,Anvil Cores,Hammerfall,Ember Sky'],
['Orbital Ring','#02020c','#b48aff','wind','dsxhl','Team-Index takes the war to orbit.','Void Leviathan','colossus','Ascent,Array Strike,Hull Breach,Star Fleet'],
['Dark Core','#09000f','#ff2ad4','floor','lxbsd','The mind behind every Termin is awake.','The Command Core','core','Threshold,Memory Vaults,Final Stand,Event Horizon']];
const KINDS=[['kill','Clear the zone','Sweep it clean and reach the portal.'],['destroy','Destroy 3 machine cores','Team-Index found three cores. Break them all.'],['survive','Survive 60 seconds','You are surrounded. Hold until extraction.'],['flight','Battleship: down the fleet','Board the battleship and own the sky.']];
const EN={b:'Bio-Horror',g:'Reaper Trooper',a:'Night Stalker',h:'Iron Butcher',s:'Dead Eye',l:'Liquid Wraith',x:'Octo Ripper'};
const LV=LANDS.flatMap(([land,sky,neon,hz,mix,story,boss,type,names])=>[...names.split(','),boss].map((name,i)=>{const b=i==4,[mode,obj,line]=b?[type,'Destroy '+boss,boss+' rules this land. End it.']:KINDS[i],v=b?type:[...mix].filter(c=>c!='d')[i%3]||'g';return[name,obj,mode,sky,neon,mix,hz,land+'. '+story+' '+line,v,b?boss:EN[v]]}));
