const CFG={god:false,key:'',diff:1,quality:1,vol:1,vib:1,suit:0,w1:0,w2:1,team:1,sky:0,keep:0,open:0};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('tri2')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('tri2',JSON.stringify(CFG))}catch(e){}};
// atmosphere: name, sky, neon
const ATM=[null,['Neon Night','#0a1038','#19d8ff'],['Nuclear Red','#3a0c04','#ff6a1a'],['Toxic Storm','#08200c','#7dff3a'],['Frozen Void','#101c30','#bfe8ff']];
