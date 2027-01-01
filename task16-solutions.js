"use strict";
(()=>{
 const fmt=n=>String(Number(n.toFixed(10))).replace('.',',');
 const num=s=>Number(String(s).replace(',','.'));
 const T=v=>Array.isArray(v)?v:[typeof v==='number'?fmt(v):String(v)];
 const F=(n,d)=>({num:T(n),den:T(d)}),R=n=>({rad:T(n)}),P=(n,p=2)=>({base:T(n),exp:T(p)});
 const deg=n=>fmt(n)+'°';
 const mathValue=t=>T(t).reduce((a,v)=>a*(typeof v==='string'?num(v):v.rad?Math.sqrt(mathValue(v.rad)):v.num?mathValue(v.num)/mathValue(v.den):NaN),1);
 const plain=t=>T(t).map(v=>typeof v==='string'?v:v.rad?'√'+plain(v.rad):v.num?plain(v.num)+'/'+plain(v.den):'').join('');
 const coef=(n,r)=>n===1?[R(r)]:[fmt(n),R(r)];
 const rad=n=>n*Math.PI/180;
 function build(q){
   const ns=q.parts.filter(p=>typeof p==='string').join(' ').match(/\d+(?:,\d+)?/g)?.map(num)||[];
   const m=q.parts.find(p=>p.math)?.math,v=m?mathValue(m):undefined;
   const id=q.id,[a,b,c]=ns;let answer,diagram,blocks=[];
   const note=text=>blocks.push({type:'note',text});
   const chain=(...expressions)=>blocks.push({type:'chain',rows:expressions.map(T)});
   const eq=(...expressions)=>blocks.push({type:'equation',rows:expressions.map(T)});
   const d=(kind,values={})=>diagram={kind,...values};
   const sinValue=n=>Math.sin(rad(n));
   if(id<=14){answer=v*Math.sqrt(3)/6;const k=Math.round(v/Math.sqrt(3));d('equilateral',{inside:true,side:plain(m),radius:'?',focus:'r'});chain('r',[F(['a',R(3)],6)]);chain('r',[F([...m,'·',R(3)],6)],[F(k*3,6)],answer);}
   else if(id<=28){answer=2*v*Math.sqrt(3);const k=Math.round(v/Math.sqrt(3));d('equilateral',{inside:true,side:'?',radius:plain(m),focus:'side'});chain('a',['2r',R(3)],['2·',...m,'·',R(3)],2*k*3);}
   else if(id<=42){answer=a*c/2;d('triangleIn',{perimeter:a,side:b,radius:c});note('Полупериметр — половина периметра.');chain('p',[F('P',2)],[F(a,2)],a/2);chain('S','pr',`${fmt(a/2)}·${fmt(c)}`,answer);}
   else if(id<=56){const h=2*a,known=b,leg=Math.sqrt(h*h-known*known),target=id<=47?'BC':'AC',given=id<=47?'AC':'BC';answer=leg;d('rightCircle',{radius:fmt(a),ac:id<=47?fmt(b):'?',bc:id<=47?'?':fmt(b),angleA:id<=47?Math.acos(b/h)/rad(1):Math.asin(b/h)/rad(1),focus:id<=47?'BC':'AC'});note('AB — диаметр, поэтому ∠C = 90°.');chain('AB','2R',`2·${fmt(a)}`,h);chain([P(target)],[P('AB'),'−',P(given)],[P(h),'−',P(b)],`${fmt(h*h)}−${fmt(b*b)}`,h*h-b*b);chain(target,[R(h*h-b*b)],answer);}
   else if(id<=70){answer=90-a;d('rightCircle',{angleA:a,angleLeft:deg(a),angleRight:'?',focus:'angleB'});note('AB — диаметр, значит, ∠ACB = 90°.');chain('∠ABC',`90°−${deg(a)}`,deg(answer));}
   else if(id<=84){const side=m?v:b;answer=side/(2*sinValue(a));const s=a===30||a===150?F(1,2):a===45||a===135?F([R(2)],2):F([R(3)],2),sideT=m||T(b);d('inscribedAngle',{angle:a,chord:plain(sideT),radius:'?',mode:'sine'});chain([F('AB','sin C')],'2R');chain(`sin ${deg(a)}`,[s]);chain('R',[F('AB','2sin C')],[F(sideT,['2·',s])],answer);}
   else if(id<=98){answer=a/2;d('inscribedAngle',{angle:a/2,central:deg(a),mode:'central'});note('Вписанный угол равен половине центрального, опирающегося на ту же дугу.');chain('∠ACB',[F(deg(a),2)],deg(answer));}
   else if(id<=112){answer=v*Math.sqrt(3);d('equilateral',{inside:false,side:'?',radius:plain(m),focus:'side'});chain('a',['R',R(3)],[...m,'·',R(3)],answer);}
   else if(id<=126){answer=v*Math.sqrt(3)/3;d('equilateral',{inside:false,side:plain(m),radius:'?',focus:'R'});chain('R',[F(['a',R(3)],3)],[F([...m,'·',R(3)],3)],answer);}
   else if(id<=136){answer=2*v*Math.sqrt(3);d('equilateral',{inside:false,side:'?',radius:plain(m),focus:'distance'});note('Расстояние от центра до стороны равностороннего треугольника равно радиусу вписанной окружности.');chain('a',['2r',R(3)],['2·',...m,'·',R(3)],answer);}
   else if(id<=146){const h=Math.hypot(a,b);answer=h/2;d('rightCircle',{ac:fmt(a),bc:fmt(b),radius:'?',angleA:Math.acos(a/h)/rad(1),focus:'R'});note('В прямоугольном треугольнике гипотенуза — диаметр описанной окружности.');chain([P('AB')],[P(a),'+',P(b)],a*a+b*b);chain('AB',[R(a*a+b*b)],h);chain('R',[F('AB',2)],[F(h,2)],answer);}
   else if(id<=160){answer=a/2;d('square',{inside:true,side:fmt(a),radius:'?',focus:'r'});chain('r',[F('a',2)],[F(a,2)],answer);}
   else if(id<=174){answer=4*a*a;d('square',{inside:true,radius:fmt(a),side:'?',focus:'area'});chain('a','2r',`2·${fmt(a)}`,2*a);chain('S',[P('a')],[P(2*a)],answer);}
   else if(id<=184){const k=Math.round(v/Math.sqrt(2));answer=k*4;d('square',{inside:true,radius:plain(m),diagonal:'?',focus:'diag'});chain('a','2r',['2·',...m],coef(2*k,2));chain('d',['a',R(2)],[...coef(2*k,2),'·',R(2)],answer);}
   else if(id<=193){const t=m?v:b,oc=a/2,ob=oc*t,bc=Math.hypot(oc,ob);answer=oc*ob/bc;d('rhombus',{oc,ob,bc,tangent:m?plain(m):fmt(t)});note('Диагонали ромба пересекаются под прямым углом и делятся пополам.');chain('OC',[F('AC',2)],[F(a,2)],oc);chain('tg∠BCA',[F('OB','OC')]);chain('OB',['OC·tg∠BCA'],[fmt(oc),'·',...(m||T(t))],ob);chain([P('BC')],[P(oc),'+',P(ob)],oc*oc+ob*ob);chain('BC',[R(oc*oc+ob*ob)],bc);note('Дважды выражаем площадь треугольника BOC:');eq([F(['OB·OC'],2),'=',F(['BC·r'],2)]);chain('r',[F('OB·OC','BC')],[F([fmt(ob),'·',fmt(oc)],bc)],answer);}
   else if(id<=203){answer=v*Math.sqrt(2);d('square',{inside:false,radius:plain(m),side:'?',focus:'side'});chain('a',['R',R(2)],[...m,'·',R(2)],answer);}
   else if(id<=213){answer=v*Math.sqrt(2)/2;d('square',{inside:false,radius:'?',side:plain(m),focus:'R'});chain('R',[F(['a',R(2)],2)],[F([...m,'·',R(2)],2)],answer);}
   else if(id<=223){answer=180-2*a;d('diameters',{central:2*a,known:deg(a),focus:'AOD'});note('Вписанный угол ACB опирается на ту же дугу AB, что и центральный угол AOB.');chain('∠AOB',`${deg(a)}·2`,deg(a*2));chain('∠AOD',`180°−${deg(a*2)}`,deg(answer));}
   else if(id<=233){answer=(180-a)/2;d('diameters',{central:180-a,known:deg(a),focus:'ACB'});chain('∠AOB',`180°−${deg(a)}`,deg(180-a));note('Вписанный угол равен половине центрального угла над той же дугой.');chain('∠ACB',[F(deg(180-a),2)],deg(answer));}
   else if(id<=243){answer=90-a;d('diameterTwoPoints',{angle:a});note('Вписанный угол, опирающийся на диаметр AB, равен 90°.');chain('∠ANB','90°');chain('∠NAB',`90°−${deg(a)}`,deg(answer));note('Вписанные углы NMB и NAB опираются на одну дугу NB.');chain('∠NMB','∠NAB',deg(answer));}
   else if(id<=246){answer=a/2;d('tangents',{angle:a});note('Радиусы OA и OB перпендикулярны касательным в точках A и B.');chain('∠AOB',`360°−90°−90°−${deg(a)}`,deg(180-a));note('OA = OB — радиусы, поэтому треугольник AOB равнобедренный.');chain('∠ABO',[F(['180°−',deg(180-a)],2)],deg(answer));}
   else if(id<=256){answer=180-a;d('cyclicQuad',{angle:a,mode:'opposite'});note('Сумма противоположных углов вписанного четырёхугольника равна 180°.');chain('∠C',`180°−${deg(a)}`,deg(answer));}
   else if(id<=266){answer=a-b;d('cyclicQuad',{abd:answer,dbc:b,mode:'ABD',known:a});note('Вписанные углы DBC и CAD опираются на одну дугу CD.');chain('∠DBC','∠CAD',deg(b));chain('∠ABD',`∠ABC−∠DBC`,`${deg(a)}−${deg(b)}`,deg(answer));}
   else if(id<=276){answer=a+b;d('cyclicQuad',{abd:a,dbc:b,mode:'ABC'});note('Вписанные углы DBC и CAD опираются на одну дугу CD.');chain('∠DBC','∠CAD',deg(b));chain('∠ABC','∠ABD+∠DBC',`${deg(a)}+${deg(b)}`,deg(answer));}
   else if(id<=286){const t=m?v:b,leg=a*t,other=Math.sqrt(a*a-leg*leg);answer=leg*other;d('rectangle',{diagonal:a,sin:m?plain(m):fmt(t),leg,other});note('Диагональ вписанного прямоугольника — диаметр окружности.');chain('sin α',[F('a','d')]);chain('a','d·sin α',[fmt(a),'·',...(m||T(t))],leg);chain([P('b')],[P(a),'−',P(leg)],a*a-leg*leg);chain('b',[R(a*a-leg*leg)],other);chain('S','ab',`${fmt(leg)}·${fmt(other)}`,answer);}
   else if(id<=306){answer=180-a;const target=id<=296?'B':'C';d('cyclicTrap',{angle:a,target});note(target==='B'?'Углы при боковой стороне трапеции в сумме дают 180° (основания параллельны).':'Сумма противоположных углов вписанного четырёхугольника равна 180°.');chain('∠'+target,`180°−${deg(a)}`,deg(answer));}
   else if(id<=330){answer=a+c-b;d('tangentQuad',{trap:id>320,ab:a,bc:b,cd:c});note('У описанного четырёхугольника суммы противоположных сторон равны.');eq('AB+CD=BC+AD');chain('AD','AB+CD−BC',`${fmt(a)}+${fmt(c)}−${fmt(b)}`,answer);}
   else if(id<=368){answer=2*a;d('tangentTrap',{radius:a,shape:id<=340?'general':id<=354?'right':'isosceles'});note('Окружность касается обоих оснований. Высота равна диаметру вписанной окружности.');chain('h','2r',`2·${fmt(a)}`,answer);}
   else if(id<=380){const radius=m?v:a,rr=radius*radius;answer=4*rr/5;d('squareOffset',{radius:m?plain(m):fmt(a)});note('O — середина CD, значит, DO = a/2. Треугольник ADO прямоугольный.');eq([P('AD'),'+',P('DO'),'=',P('AO')]);eq([P('a'),'+',P(['(',F('a',2),')']),'=',P('R')]);chain([P('R')],[P(['(',...(m||T(a)),')'])],rr);eq([P('a'),'+',F([P('a')],4),'=',fmt(rr)]);eq([F(['5',P('a')],4),'=',fmt(rr)]);chain([P('a')],[F(['4·',fmt(rr)],5)],answer);chain('S',[P('a')],answer);}
   else throw Error('Unknown task '+id);
   if(!Number.isFinite(answer)||Math.abs(answer-num(q.answer))>1e-8)throw Error('Answer mismatch #'+id+': '+answer+' / '+q.answer);
   return {blocks,diagram,answer:fmt(answer)};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const feedback=document.getElementById('feedback16'),problem=document.getElementById('problem16');
 if(!feedback||!problem||document.getElementById('task16-help'))return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const svgNS='http://www.w3.org/2000/svg';
 const sv=(tag,attrs,text)=>{const e=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e;};
 const mid=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
 const unit=(p,q)=>{const len=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/len,(q[1]-p[1])/len];};
 const plus=(p,u,s)=>[p[0]+s*u[0],p[1]+s*u[1]];
 const polar=(O,r,angle)=>[O[0]+r*Math.cos(rad(angle)),O[1]+r*Math.sin(rad(angle))];
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function draw(d){
   const svg=sv('svg',{viewBox:'0 0 360 245',class:'task16-diagram',role:'img','aria-label':'Чертёж к решению'});
   const ink='currentColor',blue='var(--task16-accent)';
   const line=(p,q,active=false,dash=false)=>svg.append(sv('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:active?blue:ink,'stroke-width':active?2.7:1.75,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'5 4'}:{})}));
   const text=(p,v,active=false,anchor='middle')=>{if(v===undefined||v==='')return;svg.append(sv('text',{x:p[0],y:p[1],fill:active?blue:ink,'text-anchor':anchor,'font-weight':active?650:500,class:'task16-label'},v));};
   const label=(p,q,v,offset=15,active=false)=>{const u=unit(p,q),m=mid(p,q);text(plus(m,[-u[1],u[0]],offset),v,active);};
   const poly=(pts,fill=false)=>{if(fill)svg.append(sv('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:blue,'fill-opacity':'.065'}));pts.forEach((p,i)=>line(p,pts[(i+1)%pts.length]));};
   const circle=(O,r)=>svg.append(sv('circle',{cx:O[0],cy:O[1],r,stroke:ink,'stroke-width':1.7,fill:'none'}));
   const dot=(O,active=false)=>svg.append(sv('circle',{cx:O[0],cy:O[1],r:2.6,fill:active?blue:ink}));
   const center=(O,offset=[9,-7])=>{dot(O);text([O[0]+offset[0],O[1]+offset[1]],'O');};
   const right=(p,q,r)=>{const u=unit(p,q),v=unit(p,r),a=plus(p,u,10),b=plus(p,v,10),c=plus(a,v,10);line(a,c);line(c,b);};
   const arc=(p,q,r,value='',active=false,radius=22,labelRadius=40)=>{const u=unit(p,q),v=unit(p,r);let a=Math.atan2(u[1],u[0]),b=Math.atan2(v[1],v[0]),diff=b-a;while(diff>Math.PI)diff-=2*Math.PI;while(diff<-Math.PI)diff+=2*Math.PI;const s=plus(p,u,radius),e=plus(p,v,radius);svg.append(sv('path',{d:`M${s.join(' ')} A${radius} ${radius} 0 0 ${diff>0?1:0} ${e.join(' ')}`,stroke:active?blue:ink,'stroke-width':active?2.2:1.25,fill:'none'}));if(value)text([p[0]+labelRadius*Math.cos(a+diff/2),p[1]+labelRadius*Math.sin(a+diff/2)+4],value,active);};
   const ringArc=(O,r,a,b)=>{let diff=b-a;while(diff<0)diff+=360;const s=polar(O,r,a),e=polar(O,r,b);svg.append(sv('path',{d:`M${s.join(' ')} A${r} ${r} 0 ${diff>180?1:0} 1 ${e.join(' ')}`,stroke:blue,'stroke-width':2.8,fill:'none'}));};
   const names=(pts,origin,letters='ABCD')=>pts.forEach((p,i)=>{const u=unit(origin,p);const v=plus(p,u,14);text([v[0],v[1]+4],letters[i]);});
   const mark=(A,B,v,off=15,active=false)=>{if(v!==undefined&&v!=='')label(A,B,v,off,active);};
   let O=[180,120],r=89;
   if(d.kind==='equilateral'){
     // Center of an equilateral triangle is both incenter and circumcenter.
     O=[180,130];const R0=100,h=R0/2;
     // Put an upright triangle on a horizontal base.
     const top=[180,30],left=[180-Math.sqrt(3)*50,180],rightPt=[180+Math.sqrt(3)*50,180],H=[180,180];
     circle(O,d.inside?h:R0);poly([left,top,rightPt]);center(O,[11,-9]);line(O,d.focus==='R'||!d.inside&&d.focus==='side'?top:H,d.focus==='R'||d.focus==='distance'||d.focus==='r');
     if(d.focus==='distance'){line(O,H,true);right(H,left,O);mark(O,H,d.radius,15);}
     else if(d.inside){right(H,left,O);mark(O,H,d.radius,-18,d.focus==='r');}
     else mark(O,top,d.radius,19,d.focus==='R');
     if(d.focus==='side')line(left,rightPt,true);mark(left,rightPt,d.side,22,d.focus==='side');
     names([left,top,rightPt],O,'ABC');
   }else if(d.kind==='triangleIn'){
     const A=[44,193],B=[144,29],C=[308,193],a=dist(B,C),b=dist(A,C),c=dist(A,B),p=a+b+c;O=[(a*A[0]+b*B[0]+c*C[0])/p,(a*A[1]+b*B[1]+c*C[1])/p];r=193-O[1];const H=[O[0],193];poly([A,B,C],true);circle(O,r);center(O);line(O,H);right(H,A,O);mark(O,H,fmt(d.radius),-16);mark(A,C,fmt(d.side),15);text([278,34],`P = ${fmt(d.perimeter)}`);text([244,132],'S = ?',true);names([A,B,C],O,'ABC');
   }else if(d.kind==='rightCircle'){
     const A=polar(O,r,180),B=polar(O,r,0),C=polar(O,r,-2*d.angleA);circle(O,r);poly([A,C,B]);center(O);right(C,A,B);if(d.focus==='AC')line(A,C,true);if(d.focus==='BC')line(B,C,true);if(d.focus==='R')line(O,B,true);
     names([A,B,C],O,'ABC');mark(A,C,d.ac,-14,d.focus==='AC');mark(C,B,d.bc,-14,d.focus==='BC');mark(O,B,d.radius,18,d.focus==='R');if(d.angleLeft)arc(A,C,B,d.angleLeft,false,22,44);if(d.angleRight)arc(B,A,C,d.angleRight,true,22,42);
   }else if(d.kind==='inscribedAngle'){
     const minor=d.angle<=90?2*d.angle:360-2*d.angle,A=polar(O,r,90+minor/2),B=polar(O,r,90-minor/2),C=polar(O,r,d.angle<=90?270:90);circle(O,r);poly([A,C,B]);center(O);names([A,B,C],O,'ABC');
     if(d.mode==='central'){line(O,A);line(O,B);arc(O,B,A,d.central,false,26,47);ringArc(O,r,90-minor/2,90+minor/2);arc(C,A,B,'?',true,25,43);}
     else{line(O,B,true);mark(O,B,'R = ?',-17,true);mark(A,B,d.chord,d.angle<=90?17:-17);arc(C,A,B,deg(d.angle),false,23,41);}
   }else if(d.kind==='square'){
     const h=d.inside?63:63,A=[180-h,120-h],B=[180+h,120-h],C=[180+h,120+h],D=[180-h,120+h],H=[180,120+h];circle(O,d.inside?h:Math.SQRT2*h);poly([A,B,C,D],d.focus==='area');names([A,B,C,D],O);center(O);const radiusEnd=d.inside?H:C;line(O,radiusEnd,d.focus==='r'||d.focus==='R');if(d.inside)right(H,D,O);mark(O,radiusEnd,d.radius,d.inside?-18:-18,d.focus==='r'||d.focus==='R');if(d.focus==='side')line(A,B,true);mark(A,B,d.side,-17,d.focus==='side');if(d.focus==='diag'){line(A,C,true);mark(A,C,'?',-18,true);}if(d.focus==='area')text([210,145],'S = ?',true);
   }else if(d.kind==='rhombus'){
     let scale=Math.min(125/d.oc,87/d.ob);const x=d.oc*scale,y=d.ob*scale,A=[180-x,120],B=[180,120-y],C=[180+x,120],D=[180,120+y];r=x*y/Math.hypot(x,y);const t=((O[0]-B[0])*(C[0]-B[0])+(O[1]-B[1])*(C[1]-B[1]))/(dist(B,C)**2),H=mid(B,C,t);poly([A,B,C,D]);circle(O,r);line(A,C);line(B,D);line(O,H,true);right(H,B,O);right(O,C,B);names([A,B,C,D],O);center(O,[-11,14]);mark(O,C,fmt(d.oc),17);mark(B,O,fmt(d.ob),16);mark(B,C,fmt(d.bc),-15);mark(O,H,'r = ?',15,true);
   }else if(d.kind==='diameters'){
     const A=polar(O,r,180),C=polar(O,r,0),B=polar(O,r,180+d.central),D=polar(O,r,d.central);circle(O,r);line(A,C);line(B,D);line(C,B);center(O,[9,15]);names([A,B,C,D],O);ringArc(O,r,180,180+d.central);if(d.focus==='AOD'){arc(C,A,B,d.known,false,23,41);arc(O,A,D,'?',true,25,42);}else{arc(O,A,D,d.known,false,27,46);arc(C,A,B,'?',true,23,42);}
   }else if(d.kind==='diameterTwoPoints'){
     const A=polar(O,r,180),B=polar(O,r,0),N=polar(O,r,180+2*d.angle),M=polar(O,r,70);circle(O,r);line(A,B);line(N,A);line(N,B);line(M,N);line(M,B);right(N,A,B);names([A,B,N,M],O,'ABNM');arc(B,N,A,deg(d.angle),false,24,44);arc(M,N,B,'?',true,20,39);ringArc(O,r,180+2*d.angle,360);
   }else if(d.kind==='tangents'){
     r=70;O=[122,122];const theta=90-d.angle/2,A=polar(O,r,-theta),B=polar(O,r,theta),P0=[O[0]+r/Math.cos(rad(theta)),O[1]];
     // Fit the intersection for the smaller angles without changing the geometry.
     circle(O,r);line(A,P0);line(B,P0);line(O,A);line(O,B);line(A,B);right(A,O,P0);right(B,O,P0);center(O,[-12,4]);names([A,B],O,'AB');arc(P0,A,B,deg(d.angle),false,25,44);arc(B,A,O,'?',true,18,32);
   }else if(d.kind==='cyclicQuad'){
     let A,B,C,D;circle(O,r);
     if(d.mode==='opposite'){A=polar(O,r,160);const half=d.angle;B=polar(O,r,0-half);D=polar(O,r,half);C=polar(O,r,0);if(d.angle>90){A=polar(O,r,180);}poly([A,B,C,D]);names([A,B,C,D],O);arc(A,B,D,deg(d.angle),false,22,41);arc(C,B,D,'?',true,24,40);}
     else{const aAng=90+2*d.abd,cAng=90-2*d.dbc,bAng=(aAng+cAng+360)/2;A=polar(O,r,aAng);B=polar(O,r,bAng);C=polar(O,r,cAng);D=polar(O,r,90);poly([A,B,C,D]);names([A,B,C,D],O);line(B,D);line(A,C);ringArc(O,r,cAng,90);arc(A,C,D,deg(d.dbc),false,17,36);if(d.mode==='ABD'){arc(B,A,C,'',false,32);arc(B,A,D,'?',true,21,36);text([180,242],`∠ABC = ${deg(d.known)}`);}else{arc(B,A,D,deg(d.abd),false,22,40);arc(B,A,C,'?',true,36,55);}}
   }else if(d.kind==='rectangle'){
     const ratio=d.leg/d.other,w=2*r*ratio/Math.hypot(ratio,1),h=2*r/Math.hypot(ratio,1),A=[180-w/2,120-h/2],B=[180+w/2,120-h/2],C=[180+w/2,120+h/2],D=[180-w/2,120+h/2];circle(O,r);poly([A,B,C,D],true);line(A,C);mark(A,C,fmt(d.diagonal),-14);text([180,120+10],'S = ?',true);arc(A,D,C,'',false,21);text([180,231],`sin α = ${d.sin}`);text([A[0]+23,A[1]+28],'α');names([A,B,C,D],O);}
   else if(d.kind==='cyclicTrap'){
     // Equal y coordinates on each basis, with the given base angle.
     const lower=d.angle-65,upper=115-d.angle,A=polar(O,r,180-lower),D=polar(O,r,lower),B=polar(O,r,180+upper),C=polar(O,r,360-upper);
     circle(O,r);poly([A,B,C,D]);names([A,B,C,D],O);arc(A,B,D,deg(d.angle),false,23,39);if(d.target==='B')arc(B,A,C,'?',true,23,40);else arc(C,B,D,'?',true,23,40);
   }else if(d.kind==='tangentQuad'||d.kind==='tangentTrap'){
     O=[180,120];r=61;const shape=d.shape||(d.trap?'general':'quad'),lo=shape==='right'?61:shape==='isosceles'?36:44,ro=shape==='isosceles'?36:51;
     let A=[180-r*r/lo,181],B=[180-lo,59],C=[180+ro,59],D=[180+r*r/ro,181];
     if(shape==='quad'){const normal=[-160,-65,30,133],pts=normal.map((n,i)=>{let next=normal[(i+1)%4];if(next<n)next+=360;return polar(O,r/Math.cos(rad((next-n)/2)),(n+next)/2);});B=pts[0];C=pts[1];D=pts[2];A=pts[3];}
     circle(O,r);poly([A,B,C,D]);names([A,B,C,D],O);center(O);
     if(d.kind==='tangentTrap'){const H=[180,181],J=[180,59];line(J,H,true);right(H,A,J);mark(O,H,fmt(d.radius),-17);text([193,96],'h = ?',true);if(shape==='right')right(A,D,B);}
     else{mark(A,B,fmt(d.ab),-17);mark(B,C,fmt(d.bc),-17);mark(C,D,fmt(d.cd),-17);line(A,D,true);mark(A,D,'?',18,true);}
   }else if(d.kind==='squareOffset'){
     O=[180,137];r=100;const a=2*r/Math.sqrt(5),A=[180-a/2,137-a],B=[180+a/2,137-a],C=[180+a/2,137],D=[180-a/2,137];circle(O,r);poly([A,B,C,D],true);line(A,O,true);center(O,[9,14]);right(D,A,O);mark(A,O,d.radius,-13,true);mark(A,D,'a',15);mark(D,O,'a/2',-13);names([A,B,C,D],[180,137-a/2]);text([201,92],'S = ?',true);
   }
   return svg;
 }
 const root=el('section','task6-help');root.id='task16-help';root.hidden=true;
 const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task16-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=panel.hidden?'Показать решение':'Скрыть решение';};controls.append(btn);root.append(controls,panel);feedback.after(root);
 const math=t=>{const m=renderMath8(t);m.setAttribute('display','inline');return m;};
 function row(b){const wrap=el('div',b.type==='equation'?'task16-equations':'task16-chain');for(const [i,t] of b.rows.entries()){const part=el('span','task16-part');part.append(math(i&&b.type==='chain'?['=',...t]:t));wrap.append(part);}return wrap;}
 function reset(){root.hidden=panel.hidden=true;btn.textContent='Показать решение';btn.setAttribute('aria-expanded','false');panel.replaceChildren();if(typeof sequence16==='undefined')return;const q=sequence16[index16];if(!q)return;try{const s=build(q);panel.append(el('h3','','Решение'),draw(s.diagram));s.blocks.forEach(b=>panel.append(b.type==='note'?el('p','task16-note',b.text):row(b)));panel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;}catch(e){console.warn('Task 16 solution unavailable',e.message);}}
 new MutationObserver(reset).observe(problem,{childList:true,characterData:true,subtree:true});reset();
})();
