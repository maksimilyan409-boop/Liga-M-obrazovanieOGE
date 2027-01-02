"use strict";
(()=>{
 const problem=document.getElementById('problem19'),feedback=document.getElementById('feedback19');
 if(!problem||!feedback||document.getElementById('task19-help'))return;
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 const sv=(tag,attrs,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt!==undefined)e.textContent=txt;return e;};
 const blue='var(--t19-blue)',orange='var(--t19-orange)',ink='currentColor';
 function diagram(kind,task,position){
  if(!kind)return null;
  const s=sv('svg',{viewBox:'0 0 300 150',class:'task19-diagram',role:'img','aria-label':`Рисунок к утверждению ${position} задачи ${task}`,'data-task':task,'data-statement':position});
  const p=(x,y)=>[x,y],add=(tag,attrs,txt)=>s.append(sv(tag,attrs,txt));
  const l=(a,b,c=ink,dash=false)=>add('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:c,'stroke-width':2,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'5 4'}:{})});
  const poly=(pts,c=ink,fill='none',opacity=1)=>add('polygon',{points:pts.map(a=>a.join(',')).join(' '),stroke:c,'stroke-width':2,'stroke-linejoin':'round',fill,'fill-opacity':opacity});
  const circ=(a,r,c=ink)=>add('circle',{cx:a[0],cy:a[1],r,stroke:c,'stroke-width':1.8,fill:'none'});
  const dot=(a,c=ink)=>add('circle',{cx:a[0],cy:a[1],r:3,fill:c});
  const label=(a,t,c=ink)=>add('text',{x:a[0],y:a[1],fill:c,'text-anchor':'middle','font-size':13},t);
  const right=(a,u,v,c=blue)=>{const n=Math.hypot(u[0],u[1]),m=Math.hypot(v[0],v[1]),x=[u[0]*9/n,u[1]*9/n],y=[v[0]*9/m,v[1]*9/m];const b=[a[0]+x[0],a[1]+x[1]],z=[b[0]+y[0],b[1]+y[1]],d=[a[0]+y[0],a[1]+y[1]];l(b,z,c);l(z,d,c);};
  const rect=[[65,35],[225,35],[225,115],[65,115]],sq=[[105,22],[205,22],[205,122],[105,122]],rh=[[55,75],[150,20],[245,75],[150,130]],pa=[[70,118],[230,118],[185,40],[25,40]],trap=[[40,115],[256,115],[162,43],[54,43]],iso=[[42,115],[258,115],[204,43],[96,43]],rt=[[65,115],[65,35],[225,115]],eq=[[95,125],[155,21.077],[215,125]],obt=[[50,118],[150,60.265],[250,118]];
  const [A,B,C,D]=rect;
  switch(kind){
   case 'square':case 'squareDiagonal':poly(sq);if(kind==='squareDiagonal'){l(sq[0],sq[2],blue);l(sq[1],sq[3],blue);right([155,72],[1,1],[-1,1]);}else{label([155,15],'a');label([219,76],'a');right(sq[3],[1,0],[0,-1]);}break;
   case 'rectangle':case 'rectDiagonals':case 'rectCirc':case 'rectNoIncircle':
    if(kind==='rectCirc'){const r=[[86,43],[214,43],[214,107],[86,107]];circ([150,75],Math.hypot(64,32),blue);poly(r);l(r[0],r[2],blue);l(r[1],r[3],blue);dot([150,75]);label([150,69],'O');break;}
    poly(rect);label([145,133],'8');label([239,78],'4');if(kind==='rectDiagonals'){l(A,C,blue);l(B,D,blue);dot([145,75],blue);}if(kind==='rectNoIncircle'){circ([145,75],40,blue);l([105,75],[65,75],orange,true);l([185,75],[225,75],orange,true);}break;
   case 'trapDiagonal':case 'isoTrapDiagonal':case 'trapCross':case 'trapMid':case 'trapHeight':case 'trap':case 'isoTrap':case 'isoTrapDiagonalBoth':{
    const t=kind.startsWith('iso')?iso:trap,[a,b,c,d]=t;poly(t);label([(a[0]+b[0])/2,133],'12');label([(c[0]+d[0])/2,34],'6');
    if(kind.endsWith('Diagonal')){poly([a,b,c],blue,blue,.12);poly([a,c,d],orange,orange,.13);l(a,c,blue);label([140,102],'S₁',blue);label([91,63],'S₂',orange);}
    else if(kind==='trapCross'||kind==='isoTrapDiagonalBoth'){l(a,c,blue);l(b,d,blue);if(kind==='trapCross'){const O=[a[0]+2*(c[0]-a[0])/3,a[1]+2*(c[1]-a[1])/3];dot(O,blue);label([O[0]+13,O[1]-5],'O');}}
    else if(kind==='trapMid'){const m=[(a[0]+d[0])/2,79],n=[(b[0]+c[0])/2,79];l(m,n,blue);dot(m,blue);dot(n,blue);label([(m[0]+n[0])/2,72],'m = 9',blue);}
    else if(kind==='trapHeight'){l(c,[c[0],115],blue,true);right([c[0],115],[-1,0],[0,-1]);label([c[0]+10,85],'h',blue);}
    else if(kind==='isoTrap'){label([60,80],'=',blue);label([239,80],'=',blue);}break;}
   case 'rightTrap':{const t=[[70,115],[190,115],[130,35],[70,35]];poly(t);l(t[0],t[2],blue);l(t[1],t[3],orange);right(t[0],[1,0],[0,-1]);right(t[3],[1,0],[0,1]);label([130,133],'12');label([100,27],'6');label([56,79],'8');break;}
   case 'rhombus':case 'rhombusDiagonals':case 'rhombusHeight':case 'rhombusIncircle':{
    const r=kind==='rhombus' ? [[52,118],[182,118],[247,5.417],[117,5.417]] : kind==='rhombusDiagonals'?[[70,75],[150,15],[230,75],[150,135]]:rh;
    poly(r);if(kind==='rhombus'){label([80,108],'60°');label([169,100],'120°');label([219,28],'60°');label([132,28],'120°');}
    if(kind==='rhombusDiagonals'){l(r[0],r[2],blue);l(r[1],r[3],blue);right([150,75],[1,0],[0,-1]);label([92,64],'d₁ = 8',blue);label([184,42],'d₂ = 6',blue);}
    if(kind==='rhombusHeight'){const t=[[60,117],[180,117],[240,13.077],[120,13.077]];s.replaceChildren();poly(t);l(t[3],[120,117],blue,true);right([120,117],[1,0],[0,-1]);label([131,68],'h',blue);label([120,135],'a');}
    if(kind==='rhombusIncircle'){const O=[150,75];circ(O,95*55/Math.hypot(95,55),blue);l(r[0],r[2],blue,true);l(r[1],r[3],blue,true);dot(O);label([160,69],'O');}break;}
   case 'squareRhombus': poly([[20,39],[100,39],[100,119],[20,119]]);poly([[151,119],[231,119],[271,49.718],[191,49.718]]);label([60,133],'a');label([191,133],'a');label([60,61],'90°');label([177,109],'60°');break;
   case 'twoSquares':poly([[35,62],[95,62],[95,122],[35,122]]);poly([[167,32],[257,32],[257,122],[167,122]]);label([65,140],'2');label([212,140],'3');label([65,98],'S = 4',blue);label([212,80],'S = 9',blue);break;
   case 'parallelogram':case 'paraDiagonals':case 'paraHeight':case 'paraSplit':case 'quadSplit':{
    const t=kind==='quadSplit'?[[48,113],[232,123],[264,41],[110,26]]:pa;poly(t);if(kind==='paraDiagonals'){l(t[0],t[2],blue);l(t[1],t[3],orange);}
    else if(kind==='paraHeight'){l(t[2],[t[2][0],118],blue,true);right([t[2][0],118],[-1,0],[0,-1]);label([194,80],'h',blue);label([150,136],'a');}
    else if(kind==='paraSplit'||kind==='quadSplit'){poly([t[0],t[1],t[2]],blue,blue,.12);poly([t[0],t[2],t[3]],orange,orange,.12);l(t[0],t[2],blue);}
    else{label([58,50],'60°');label([198,108],'60°');}break;}
   case 'rightTriangle':case 'trig':poly(rt);right(rt[0],[1,0],[0,-1]);if(kind==='trig'){label([49,78],'a');label([145,132],'b');label([155,66],'c');label([198,108],'α',blue);}else{label([93,57],'α');label([195,107],'β');}break;
   case 'triangleHeight':{const t=[[40,119],[140,28],[260,119]];poly(t);l(t[1],[140,119],blue,true);right([140,119],[1,0],[0,-1]);label([150,137],'a');label([151,80],'h',blue);break;}
   case 'obtuse':poly(obt);label([150,84],'120°');label([77,111],'30°');label([223,111],'30°');break;
   case 'equilateral':{poly(eq);const mids=[[185,73.0385],[155,125],[125,73.0385]];eq.forEach((v,i)=>l(v,mids[i],blue,true));label([155,53],'60°');label([116,115],'60°');label([194,115],'60°');break;}
   case 'sas':{const a=[32,117],b=[122,117],c=[77,39.058];poly([a,b,c]);const d=[171,117],e=[261,117],f=[215.999,117-77.942]; // second triangle uses an included angle of 90° instead
     poly([d,e,[171,27]]);label([77,133],'5');label([50,72],'5');label([216,133],'5');label([160,71],'5');break;}
   case 'ssa':{const a=[48,123],b=[148,123],u=[Math.cos(Math.PI/6),-0.5],r=65,h=100*.5,t=100*u[0],d=Math.sqrt(r*r-h*h),c1=[a[0]+(t-d)*u[0],a[1]+(t-d)*u[1]],c2=[a[0]+(t+d)*u[0],a[1]+(t+d)*u[1]];l(a,b);l(a,c2,blue);l(b,c1,orange);l(b,c2,orange);dot(c1);dot(c2);label([72,115],'30°');label([98,140],'10');label([(b[0]+c1[0])/2+7,(b[1]+c1[1])/2],'6,5',orange);label([(b[0]+c2[0])/2+12,(b[1]+c2[1])/2],'6,5',orange);break;}
   case 'median':case 'bisector':case 'isoBisector':{const a=kind==='isoBisector'?[50,120]:[35,120],b=kind==='isoBisector'?[150,24]:[92,24],c=[250,120];poly([a,b,c]);if(kind==='isoBisector'){const len=Math.hypot(b[0]-a[0],b[1]-a[1]),t=len/(len+200),d=[b[0]+t*(c[0]-b[0]),b[1]+t*(c[1]-b[1])];l(a,d,blue);l(a,[(b[0]+c[0])/2,(b[1]+c[1])/2],orange,true);dot(d,blue);label([100,95],'бисс.',blue);}
    else{const len1=Math.hypot(b[0]-a[0],b[1]-a[1]),len2=Math.hypot(b[0]-c[0],b[1]-c[1]),m=[(a[0]+c[0])/2,120],d=[a[0]+(c[0]-a[0])*len1/(len1+len2),120];l(b,m,orange,true);l(b,d,blue);dot(m,orange);dot(d,blue);label([m[0]+4,140],'M',orange);label([d[0]-6,140],'K',blue);}break;}
   case 'incenter':{const a=[52,119],b=[152,24],c=[248,119],la=Math.hypot(b[0]-c[0],b[1]-c[1]),lb=196,lc=Math.hypot(a[0]-b[0],a[1]-b[1]),sum=la+lb+lc,o=[(la*a[0]+lb*b[0]+lc*c[0])/sum,(la*a[1]+lb*b[1]+lc*c[1])/sum];poly([a,b,c]);circ(o,119-o[1],blue);for(const v of [a,b,c])l(v,o,blue,true);dot(o);label([o[0]+11,o[1]-6],'O');break;}
   case 'rightCirc':case 'inscribedRight':{const o=[150,75],a=[90,75],b=[150,15],c=[210,75];circ(o,60);poly([a,b,c]);l(a,c,blue);right(b,[-1,1],[1,1]);dot(o,blue);label([150,93],'O',blue);break;}
   case 'radii':case 'diameters':case 'chords':{const o=[150,75];circ(o,58);dot(o);label([150,90],'O');if(kind==='radii'){for(const k of [-Math.PI/2,0,Math.PI*.78])l(o,[o[0]+58*Math.cos(k),o[1]+58*Math.sin(k)],blue);label([177,68],'R',blue);}else if(kind==='diameters'){l([92,75],[208,75],blue);l([150,17],[150,133],blue);}else{l([92,75],[208,75],blue);const w=Math.sqrt(58**2-32**2);l([150-w,43],[150+w,43],orange);label([150,35],'хорда',orange);label([150,67],'диаметр',blue);}break;}
   case 'tangent':case 'tangents':{const o=[105,75],a=[264,75],r=52,dx=r*r/(a[0]-o[0]),dy=Math.sqrt(r*r-dx*dx);circ(o,r);const pts=kind==='tangent'?[[o[0]+dx,o[1]-dy]]:[[o[0]+dx,o[1]-dy],[o[0]+dx,o[1]+dy]];for(const t of pts){l(o,t,blue);l(t,a,blue);right(t,[o[0]-t[0],o[1]-t[1]],[a[0]-t[0],a[1]-t[1]]);dot(t);}dot(o);dot(a);label([95,87],'O');label([275,79],'A');break;}
   case 'separateCircles':circ([80,75],48);circ([225,75],29);l([80,75],[128,75],blue);l([225,75],[254,75],orange);dot([80,75]);dot([225,75]);break;
   case 'crossCircles':{circ([115,75],53);circ([177,75],38);const x=(53**2-38**2+62**2)/(2*62),y=Math.sqrt(53**2-x*x),t=[115+x,75-y];l([115,75],t,blue);l([177,75],t,orange);dot(t);dot([115,75]);dot([177,75]);label([128,53],'R',blue);label([181,54],'r',orange);break;}
   case 'central':{const o=[150,75],r=58,a=[150+r*Math.cos(-Math.PI/6),46],b=[150,133],c=[150-r,75];circ(o,r);l(o,a,blue);l(o,b,blue);l(c,a,orange);l(c,b,orange);dot(o);label([165,97],'120°',blue);label([111,82],'60°',orange);break;}
   case 'vertical':l([36,32],[264,118]);l([36,118],[264,32]);label([195,76],'α',blue);label([105,76],'α',blue);break;
   case 'adjRight':l([30,111],[270,111]);l([150,111],[150,22]);right([150,111],[-1,0],[0,-1]);right([150,111],[1,0],[0,-1]);label([101,98],'90°');label([198,98],'90°');break;
   case 'adjacent':l([30,118],[270,118]);l([150,118],[200,31.397]);label([200,108],'60°');label([112,104],'120°');break;
   case 'parallel':case 'parallelPoint':{for(const y of kind==='parallel'?[36,75,114]:[45,103])l([35,y],[265,y],y===45?blue:ink);if(kind==='parallelPoint'){dot([140,45],blue);label([140,34],'A',blue);}break;}
   case 'perpendicular':case 'perpendicularPair':l([35,115],[265,115]);for(const x of kind==='perpendicular'?[150]:[90,210]){l([x,22],[x,115],blue);right([x,115],[1,0],[0,-1]);if(kind==='perpendicular'){dot([x,30],blue);label([x+13,32],'A');}}break;
   case 'manyLines':for(const a of [0,.5,1.3,2.1]){const v=[65*Math.cos(a),65*Math.sin(a)];l([150-v[0],75-v[1]],[150+v[0],75+v[1]],a===0?blue:ink);}dot([150,75]);break;
   case 'midPerp':l([50,118],[250,118]);l([150,17],[150,118],blue,true);l([150,27],[50,118],blue);l([150,27],[250,118],blue);right([150,118],[1,0],[0,-1]);label([50,136],'A');label([250,136],'B');label([150,16],'P');break;
   case 'angleBisector':{const a=[35,75],u=[Math.cos(Math.PI/6),Math.sin(Math.PI/6)],b=[35+230*u[0],75-230*u[1]],c=[35+230*u[0],75+230*u[1]],o=[155,75]; // shorten rays to fit view
    b[0]=156;b[1]=5.14;c[0]=156;c[1]=144.86;l(a,b);l(a,c);l(a,o,blue);const h1=[125,75-120*Math.cos(Math.PI/6)*Math.sin(Math.PI/6)],h2=[125,75+120*Math.cos(Math.PI/6)*Math.sin(Math.PI/6)];l(o,h1,blue,true);l(o,h2,blue,true);right(h1,[o[0]-h1[0],o[1]-h1[1]],[a[0]-h1[0],a[1]-h1[1]]);right(h2,[o[0]-h2[0],o[1]-h2[1]],[a[0]-h2[0],a[1]-h2[1]]);dot(o,blue);label([166,69],'P',blue);break;}
   case 'opposite':{const t=[[45,120],[115,23],[250,120]];poly(t);l(t[0],t[2],blue);label([148,139],'большая сторона',blue);label([116,46],'больший ∠',blue);break;}
   case 'external':{const t=[[45,118],[135,40],[210,118]];poly(t);l(t[2],[273,118],orange);label([78,109],'α');label([135,62],'β');label([245,107],'α + β',orange);break;}
   case 'kite':{const t=[[150,20],[210,65],[150,140],[90,65]];poly(t);l(t[0],t[2],blue);l(t[1],t[3],blue);right([150,65],[1,0],[0,1]);label([113,57],'d₁ = 12',blue);label([188,105],'d₂ = 12',blue);break;}
   default:throw Error('Unknown diagram '+kind);
  }return s;
 }
 const root=el('section','task6-help');root.id='task19-help';root.hidden=true;
 const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task19-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=panel.hidden?'Показать решение':'Скрыть решение';};controls.append(btn);root.append(controls,panel);feedback.after(root);
 function reset(){root.hidden=panel.hidden=true;btn.textContent='Показать решение';btn.setAttribute('aria-expanded','false');panel.replaceChildren();if(typeof sequence19==='undefined')return;const q=sequence19[index19];if(!q)return;
   const rows=q.options.map(t=>TASK19_EXPLANATIONS[t]);if(rows.some(r=>!r)||rows.map((r,i)=>r[0]?i+1:'').join('')!==q.answer)return;
   panel.append(el('h3','','Решение'));
   rows.forEach(([ok,kind,explanation],i)=>{const item=el('div','task19-assertion');item.dataset.verdict=ok?'true':'false';const head=el('div','task19-verdict '+(ok?'task19-correct':'task19-incorrect'));head.append(el('span','task19-mark',ok?'✓':'×'),el('strong','',`${i+1}. ${ok?'Верно':'Неверно'}`));item.append(head,el('p','task19-statement',q.options[i]),el('p','task19-explanation',explanation));const drawing=diagram(kind,q.id,i+1);if(drawing)item.append(drawing);panel.append(item);});
   panel.append(el('div','task6-final','Ответ: '+q.answer));root.hidden=false;
 }
 new MutationObserver(reset).observe(problem,{childList:true,characterData:true,subtree:true});reset();
})();
