function make(o){const g=new V.Group;scene.add(g);
if(o.m||o.tg)missile(g);else if(o.from){if(o.big)glow(g,'#7fe0ff',1.1);if(o.m)glow(g,'#ff8a20',.9);const c=o.c||(o.from=='e'?'#ff3b30':'#38c8ff');if(o.blast)glow(g,c,1.6);mesh(g,bx(.34,.04,.04),mat('#000',0,1,c,3));glow(g,c,.4)}
else if(o.type){if(o.type=='med'){mesh(g,bx(.3,.2,.3),mat('#163',.5,.4,'#3f8'));glow(g,'#3f8',.8)}else{const w={laser:.14,crusher:1.2,bomb:1.2}[o.type]||2.2;g.warn=mesh(g,bx(w,.04,1.6),new V.MeshBasicMaterial({color:'#ff3322',transparent:true,opacity:.5}),0,.03);
g.act=o.type=='laser'?mesh(g,cy(.07,.07,7),mat('#000',0,1,'#ff2255',4),0,3.5):o.type=='crusher'?mesh(g,bx(1.2,.9,1.6),mat('#333b46'),0,4):o.type=='bomb'?mesh(g,cy(.15,.15,.6),mat('#222'),0,6):mesh(g,bx(2.2,.3,1.6),new V.MeshBasicMaterial({color:L[4],transparent:true,opacity:.45,blending:V.AdditiveBlending}),0,.15)}}
else if(o.k=='o'){mesh(g,cy(.45,.55,1.4),mat('#222c38'),0,.7);mesh(g,cy(.3,.3,.9),mat('#000',0,1,L[4],1.5),0,.9);for(const y of[.4,.9,1.4])mesh(g,tor(.5,.05),mat('#667'),0,y).rotation.x=1.57;glow(g,L[4],2,0,1)}
else if(o.k=='d'&&L[2]=='flight'){const b=battleship('#ff2a1e',o.big?2:1);b.rotation.y=Math.PI;b.position.y=.9;g.add(b);if(o.big)g.scale.setScalar(1.6)}
else if(o.k=='d'){const m=mat('#20252e');mesh(g,sp(.28),m,0,.9,0,1.3,.6,1);for(const q of[-1,1]){mesh(g,bx(.7,.04,.16),m,q*.55,.95);mesh(g,tor(.2,.025),m,q*.85,.95).rotation.x=1.57}glow(g,'#ff2a20',.6,0,.88,.3)}
else if(o.k=='core'){const m=mat('#1b0a24',.95,.2);g.eye=mesh(g,new V.IcosahedronGeometry(.8,1),mat('#220022',.6,.2,'#ff2ad4',1.2),0,2.6);g.rings=[1.3,1.7,2.1].map(r=>mesh(g,tor(r,.11),m,0,2.6));mesh(g,cy(.4,1.2,2,8),m,0,.8);glow(g,'#ff2ad4',5,0,2.6);const h=grp(g,0,2.6,.75);h.scale.setScalar(5.5);skull(h,m,'#ff2a40')}
else if(BEAST[o.k]){g.b=beast(o.boss?BOSS[n]:BEAST[o.k],o.boss?L[4]:'#ff2a1e');g.add(g.b.g);g.scale.setScalar(o.boss?1.25:(o.s||1)*.8)}
else{const ally=o.k==null,boss=o.boss;g.j=rig(ally?{ally:1,mat:mat('#142231'),plate:mat('#2c465c'),trim:'#4ad8ff'}:{mat:mat(o.k=='l'?'#030405':'#15171b',1,o.k=='l'?.06:.34),plate:mat(T[o.k][5],1,o.k=='l'?.08:.3),trim:boss?L[4]:o.k=='l'?'#7dffd8':'#ff2a1e',liquid:o.k=='l',k:o.k});g.add(g.j.root);g.scale.setScalar(ally?1:o.s);
if(boss||o.k=='h')for(const q of[-1,1]){mesh(g.j.torso,cy(.09,.14,.5,8),mat('#2a2f38'),q*.34,.72,-.12).rotation.z=-q*.5;glow(g.j.torso,L[4],.3,q*.46,.95,-.12)}}
return g}
