"use strict";
(()=>{
 const fmt=n=>String(Number(n.toFixed(10))).replace('.',','),num=v=>Number(String(v).replace(',','.'));
 const T=v=>Array.isArray(v)?v:[typeof v==='number'?fmt(v):String(v)];
 const F=(n,d)=>({num:T(n),den:T(d)}),R=n=>({rad:T(n)}),P=(n,p=2)=>({base:T(n),exp:T(p)});
 const deg=n=>fmt(n)+'°',rad=n=>n*Math.PI/180,acute=n=>Math.min(n,180-n),obtuse=n=>Math.max(n,180-n);
 const readDraw={139:[12,8,5],140:[3,7,4],141:[3,5,12],142:[3,8,4],143:[12,3,5],144:[5,5,12],145:[3,4,4],146:[3,2,4]},readTrap={193:[6,5,1],194:[15,5,-1],195:[7,5,1],196:[14,5,-1],197:[3,5,1]};
 function build(q){
  const str=q.parts.filter(p=>typeof p==='string').join(' '),[a,b,c]=(str.match(/\d+(?:,\d+)?/g)||[]).map(num),id=q.id,small=str.includes('меньш');
  const m=q.parts.find(p=>p.math)?.math;let answer,diagram,blocks=[];
  const note=text=>blocks.push({type:'note',text}),chain=(...v)=>blocks.push({type:'chain',rows:v.map(T)}),eq=(...v)=>blocks.push({type:'equation',rows:v.map(T)}),d=(kind,values={})=>diagram={kind,...values};
  const adjacent=(n,s,kind)=>{const k=180-n;answer=s?acute(n):obtuse(n);d(kind,{angle:n,other:k});note('Сумма соседних углов при '+(kind==='trap'||kind==='rightTrap'?'боковой стороне трапеции':'одной стороне четырёхугольника')+' равна 180°.');chain('180°−'+deg(n),deg(k));note((s?'Меньший':'Больший')+' угол — '+deg(answer)+'.');};
  if(id<=20)adjacent(a,small,id<=10?'parallelogram':'rhombus');
  else if(id<=30){answer=(180-a)/2;d('rhombAngle',{angle:180-a,given:a,target:'C'});note('Сумма соседних углов ромба равна 180°.');chain('∠BCD','180°−'+deg(a),deg(180-a));note('Диагональ AC делит угол C пополам.');chain('∠ACD',[F(deg(180-a),2)],deg(answer));}
  else if(id<=40){const x=a+b;answer=small?acute(x):obtuse(x);d('paraDiag',{a,b,x,bd:str.includes('BD')});note('Диагональ делит угол на две части.');chain(deg(a)+'+'+deg(b),deg(x));note('Соседний угол дополняет его до 180°.');chain('180°−'+deg(x),deg(180-x));note((small?'Меньший':'Больший')+' угол — '+deg(answer)+'.');}
  else if(id<=50){answer=acute(2*a);d('bisector',{angle:a});note('AD ∥ BC, поэтому угол между биссектрисой и AD равен '+deg(a)+' (накрест лежащие углы).');note('Биссектриса делит угол A пополам.');chain('∠A',deg(a)+'·2',deg(answer));}
  else if(id<=70){if(q.group.includes('сумма')){const x=a/2;answer=obtuse(x);d('trap',{angle:x,other:180-x});note('Сумма углов при боковой стороне равна 180°. Здесь сумма другая, значит, это два равных угла при одном основании.');chain([F(deg(a),2)],deg(x));chain('180°−'+deg(x),deg(180-x));note('Больший угол — '+deg(answer)+'.');}else adjacent(a,small,'trap');}
  else if(id<=80)adjacent(a,small,'rightTrap');
  else if(id<=90){const x=180-2*a;answer=acute(2*a);d('rectAngle',{angle:a,center:x});note('Диагонали прямоугольника равны и точкой пересечения делятся пополам.');eq('AO = BO');note('Треугольник AOB равнобедренный. Углы при основании равны.');chain('∠OAB','∠ABO',deg(a));chain('∠AOB','180°−'+deg(a)+'−'+deg(a),deg(x));if(x>90){note('Искомый острый угол смежный с углом AOB.');chain('∠BOC','180°−'+deg(x),deg(answer));}}
  else if(id<=100){const k=num(m[0]);answer=2*k;d('square',{side:fmt(k)+'√2'});note('Используем формулу диагонали квадрата:');eq(['d','=','a',R(2)]);note('Подставим значение стороны:');chain('d',[...m,'·',R(2)],`${fmt(k)}·2`,answer);}
  else if(id<=109){answer=2*a;d('rectDiag',{bo:a,ab:b});note('Диагонали прямоугольника равны и точкой пересечения делятся пополам.');chain('AC','BD','2·BO',`2·${fmt(a)}`,answer);}
  else if(id<=119){answer=b/2;d('paraHalves',{ac:a,bd:b,ab:c});note('Диагонали параллелограмма точкой пересечения делятся пополам.');chain('DO',[F('BD',2)],[F(b,2)],answer);}
  else if(id<=129){answer=(a+b)/2;d('trapMid',{a,b,h:c});chain('m',[F('a+b',2)],[F(`${fmt(a)}+${fmt(b)}`,2)],answer);}
  else if(id<=138){const lo=Math.min(a,b),hi=Math.max(a,b);answer=hi/2;d('trapSplit',{a:lo,b:hi});note('Диагональ делит среднюю линию на две средние линии треугольников — половины оснований трапеции.');chain([F(lo,2)],lo/2);chain([F(hi,2)],answer);}
  else if(id<=146){const [x,y,h]=readDraw[id];answer=(x+y)*h;d('paraArea',{x,y,h});chain('a',`${fmt(x)}+${fmt(y)}`,x+y);chain('S','ah',`${fmt(x+y)}·${fmt(h)}`,answer);}
  else if(id<=156){answer=(a+b)*c/2;d('trapArea',{a,b,h:c});chain('S',[F('a+b',2),'·h']);chain('S',[F(`${fmt(a)}+${fmt(b)}`,2),'·',fmt(c)],`${fmt((a+b)/2)}·${fmt(c)}`,answer);}
  else if(id<=162){const lo=Math.min(a,b),hi=Math.max(a,b),x=(hi-lo)/2;answer=(a+b)*x/2;d('trapHeights',{lo,hi,x,h:x,angle:c,mode:'area'});note('Проводим две высоты. Боковые отрезки большего основания равны.');chain('x',[F(`${fmt(hi)}−${fmt(lo)}`,2)],x);note('При угле 45° катеты прямоугольного треугольника равны.');chain('h','x',x);chain('S',[F('a+b',2),'·h']);chain('S',[F(`${fmt(a)}+${fmt(b)}`,2),'·',fmt(x)],answer);}
  else if(id<=172){const side=small?Math.max(b,c):Math.min(b,c);answer=a/side;d('paraHeights',{b,c,side,small});note((small?'Меньшая высота проведена к большей':'Большая высота проведена к меньшей')+' стороне.');chain('h',[F('S','a')],[F(a,side)],answer);}
  else if(id<=182){const side=a/4;answer=side*side/2;d('rhombHeight',{side,angle:b,area:true,perimeter:a});chain('a',[F('P',4)],[F(a,4)],side);eq(['S','=',P('a'),'·sin α']);chain('S',[P(side),'·sin '+deg(b)],[fmt(side*side),'·',F(1,2)],answer);}
  else if(id<=192){answer=a/2;d('rhombHeight',{side:a,angle:b});chain('h','a·sin α',`${fmt(a)}·sin ${deg(b)}`,[fmt(a),'·',F(1,2)],answer);}
  else if(id<=197){const [base,h,s]=readTrap[id];answer=base+s*2*h;d('trapHeights',{lo:s>0?base:answer,hi:s>0?answer:base,x:h,h,angle:45,mode:s>0?'long':'short'});note('Проводим вторую высоту. При угле 45° катеты равны; каждый боковой отрезок основания равен '+fmt(h)+'.');chain(s>0?'AD':'BC',`${fmt(base)}${s>0?'+':'−'}${fmt(h)}${s>0?'+':'−'}${fmt(h)}`,answer);}
  else if(id<=206){const lo=Math.min(a,b),hi=Math.max(a,b);answer=hi-lo;d('trapFoot',{x:lo,y:hi,base:answer});note('Проводим вторую высоту. Боковые отрезки основания равны, а отрезок между высотами равен BC.');chain('BC',`${fmt(hi)}−${fmt(lo)}`,answer);}
  else if(id<=217){answer=obtuse(a)/2;const x=180-a;d('rhombAltitudeAngle',{angle:x});chain('∠A','180°−'+deg(a),deg(x));note('Большая диагональ делит острый угол пополам.');chain('∠CAD',[F(deg(x),2)],deg(x/2));note('Высота BH перпендикулярна стороне AD. Искомый острый угол дополняет угол CAD до 90°.');chain('90°−'+deg(x/2),deg(answer));}
  else if(id<=227){const oc=a/2,ob=oc*b;answer=a*(2*ob)/2;d('rhombTangent',{ac:a,oc,ob,tan:b});note('Диагонали ромба перпендикулярны и делятся пополам.');chain('OC',[F('AC',2)],[F(a,2)],oc);eq(['tg∠BCA','=',F('OB','OC')]);chain('OB','OC·tg∠BCA',`${fmt(oc)}·${fmt(b)}`,ob);chain('BD','2·OB',`2·${fmt(ob)}`,2*ob);chain('S',[F('AC·BD',2)],[F(`${fmt(a)}·${fmt(2*ob)}`,2)],answer);}
  else if(id<=237){answer=acute(2*a);const x=90-a;d('rhombPerp',{angle:a});note('OH ⟂ BC, значит, треугольник BOH прямоугольный.');chain('∠OBC','90°−'+deg(a),deg(x));note('Диагональ BD делит угол B пополам.');chain('∠ABC',deg(x)+'·2',deg(2*x));chain('∠BCD','180°−'+deg(2*x),deg(answer));}
  else if(id<=247){answer=(180+a-b)/2;d('trapDiagAngles',{a,b,x:answer});note('Обозначим углы при большем основании за x. Тогда угол CAD равен x − '+deg(a)+'. Рассмотрим треугольник ACD.');eq(`(x−${deg(a)})+${deg(b)}+x=180°`,`2x+${deg(b-a)}=180°`,`2x=${deg(180+a-b)}`,`x=${deg(answer)}`);}
  else if(id<=250){answer=(180-a)/2;d('rhombShort',{angle:a});note('Угол B смежный по стороне с острым углом A.');chain('∠B','180°−'+deg(a),deg(180-a));note('Меньшая диагональ BD делит угол B пополам.');chain('∠ABD',[F(deg(180-a),2)],deg(answer));}
  else if(id<=253){const cd=str.includes('стороной CD');answer=cd?180-a-b:a-b;d('trapDiag',{angle:a,given:b,x:answer,cd});if(cd){note('Сумма углов при боковой стороне CD равна 180°.');chain('∠BCD','180°−'+deg(a),deg(180-a));chain('∠BCA','∠BCD−∠ACD',`${deg(180-a)}−${deg(b)}`,deg(answer));}else{note('Углы при большем основании равнобедренной трапеции равны.');chain('∠BAD','∠D',deg(a));chain('∠CAD',`${deg(a)}−${deg(b)}`,deg(answer));note('AD ∥ BC, поэтому углы CAD и BCA равны (накрест лежащие).');chain('∠BCA','∠CAD',deg(answer));}}
  else if(id<=256){answer=180-1.5*a;d('trapDiag',{angle:a,given:a/2,x:a/2,bisector:true});chain('∠BAD','∠D',deg(a));note('Диагональ AC — биссектриса угла BAD.');chain('∠CAD',[F(deg(a),2)],deg(a/2));note('Сумма углов треугольника ACD равна 180°.');chain('∠ACD',`180°−${deg(a)}−${deg(a/2)}`,deg(answer));}
  else if(id<=259){answer=(b+c)/2;const lo=Math.min(b,c),hi=Math.max(b,c),x=(hi-lo)/2;d('trapDiagonalHeight',{lo,hi,x,h:answer,angle:a});note('Опустим высоту из вершины C. Горизонтальная проекция диагонали равна половине суммы оснований.');chain('AH',[F('a+b',2)],[F(`${fmt(b)}+${fmt(c)}`,2)],answer);note('Угол CAD равен 45°, поэтому катеты AH и CH равны.');chain('h','AH',answer);}
  else throw Error('Unknown task '+id);
  if(!Number.isFinite(answer)||Math.abs(answer-num(q.answer))>1e-8)throw Error('Answer mismatch #'+id+': '+answer+' / '+q.answer);
  return {blocks,diagram,answer:fmt(answer)};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const feedback=document.getElementById('feedback17'),problem=document.getElementById('problem17');
 if(!feedback||!problem||document.getElementById('task17-help'))return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const sv=(tag,attrs,text)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e;};
 const mid=(p,q,t=.5)=>[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])],unit=(p,q)=>{const n=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[(q[0]-p[0])/n,(q[1]-p[1])/n];},plus=(p,v,t)=>[p[0]+v[0]*t,p[1]+v[1]*t];
 function draw(d){
  const svg=sv('svg',{viewBox:'0 0 360 245',class:'task17-diagram',role:'img','aria-label':'Чертёж к решению (схематично)'}),blue='var(--task17-accent)',ink='currentColor';
  const line=(p,q,on=false,dash=false)=>svg.append(sv('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:on?blue:ink,'stroke-width':on?2.5:1.75,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'5 4'}:{})}));
  const txt=(p,t,on=false)=>{if(t!==undefined&&t!=='')svg.append(sv('text',{x:p[0],y:p[1],fill:on?blue:ink,'text-anchor':'middle',class:'task17-label'},t));};
  const label=(p,q,t,off=15,on=false)=>{const u=unit(p,q);txt(plus(mid(p,q),[-u[1],u[0]],off),t,on);};
  const poly=(pts,fill=false)=>{if(fill)svg.append(sv('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:blue,'fill-opacity':'.09'}));pts.forEach((p,i)=>line(p,pts[(i+1)%pts.length]));};
  const names=(pts,names='ABCD')=>{const O=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]);pts.forEach((p,i)=>{const t=plus(p,unit(O,p),14);txt([t[0],t[1]+5],names[i]);});};
  const right=(p,q,r)=>{const u=unit(p,q),v=unit(p,r),a=plus(p,u,9),b=plus(p,v,9);line(a,plus(a,v,9));line(plus(a,v,9),b);};
  const arc=(p,q,r,t,on=false,rr=22,lr=40)=>{let a=Math.atan2(q[1]-p[1],q[0]-p[0]),b=Math.atan2(r[1]-p[1],r[0]-p[0]),diff=b-a;while(diff>Math.PI)diff-=2*Math.PI;while(diff<-Math.PI)diff+=2*Math.PI;const s=[p[0]+rr*Math.cos(a),p[1]+rr*Math.sin(a)],e=[p[0]+rr*Math.cos(b),p[1]+rr*Math.sin(b)];svg.append(sv('path',{d:`M${s.join(' ')} A${rr} ${rr} 0 0 ${diff>0?1:0} ${e.join(' ')}`,stroke:on?blue:ink,'stroke-width':on?2:1.3,fill:'none'}));if(t)txt([p[0]+lr*Math.cos(a+diff/2),p[1]+lr*Math.sin(a+diff/2)+4],t,on);};
  const dot=(p,t='O',offset=[0,17])=>{svg.append(sv('circle',{cx:p[0],cy:p[1],r:2.5,fill:blue}));txt([p[0]+offset[0],p[1]+offset[1]],t);};
  // Fit geometrically meaningful proportions to the canvas; extremely narrow shapes remain schematic.
  const fit=pts=>{const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),s=Math.min(265/(w||1),156/(h||1)),cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2;return pts.map(p=>[180+(p[0]-cx)*s,117+(p[1]-cy)*s]);};
  const para=(angle=62,side=95,base=180)=>fit([[0,0],[side*Math.cos(rad(angle)),-side*Math.sin(rad(angle))],[base+side*Math.cos(rad(angle)),-side*Math.sin(rad(angle))],[base,0]]);
  const rhomb=(angle=55)=>{angle=Math.max(24,Math.min(156,angle));return fit([[0,0],[Math.cos(rad(angle/2)),-Math.sin(rad(angle/2))],[2*Math.cos(rad(angle/2)),0],[Math.cos(rad(angle/2)),Math.sin(rad(angle/2))]]);};
  const trap=(angle=58,ratio=.55,rightSide=false)=>{const b=240,x=(b-b*ratio)/(rightSide?1:2),h=x*Math.tan(rad(angle));return fit([[0,0],[rightSide?0:x,-h],[b-x,-h],[b,0]]);};
  const trapExact=(lo,hi,h)=>fit([[0,0],[(hi-lo)/2,-h],[(hi+lo)/2,-h],[hi,0]]);
  const quad=pts=>{poly(pts);names(pts);return pts;};
  if(['parallelogram','rhombus','trap','rightTrap'].includes(d.kind)){
   const x=acute(d.angle);let A,B,C,D;if(d.kind==='parallelogram')[A,B,C,D]=quad(para(x));else if(d.kind==='rhombus')[A,B,C,D]=quad(rhomb(x));else [A,B,C,D]=quad(trap(x,.55,d.kind==='rightTrap'));
   if(d.kind==='rightTrap'){right(A,B,D);right(B,A,C);arc(D,A,C,deg(x));arc(C,B,D,deg(180-x),true);}
   else{arc(A,B,D,deg(x),d.angle===x);arc(B,A,C,deg(180-x),d.angle!==x);}
  }else if(d.kind==='rhombAngle'||d.kind==='rhombShort'){
   const x=d.kind==='rhombAngle'?d.angle:d.angle,[A,B,C,D]=quad(rhomb(x));
   if(d.kind==='rhombAngle'){line(A,C,true);arc(B,A,C,deg(d.given));arc(C,A,D,'?',true,21,39);}else{line(B,D,true);arc(A,B,D,deg(d.angle));arc(B,A,D,'?',true,22,41);}
  }else if(d.kind==='paraDiag'){
   // The two given angles meet at one endpoint of the diagonal.
   const base=1,angle=d.x,diag=base*Math.sin(rad(d.b))/Math.sin(rad(d.a+d.b))||.8;
   const A0=[0,0],D0=[1,0],C0=[diag*Math.cos(rad(d.a)),-diag*Math.sin(rad(d.a))],B0=[C0[0]-1,C0[1]];
   const pts=fit([A0,B0,C0,D0]);const [A,B,C,D]=pts;poly(pts);names(pts,d.bd?'BCDA':'ABCD');line(A,C,true);arc(A,D,C,deg(d.a),false,23,44);arc(A,C,B,deg(d.b),true,29,60);txt([180,224],`Сумма углов: ${deg(angle)}`,true);
  }else if(d.kind==='bisector'){
   const [A,B,C,D]=quad(para(2*d.angle,90,210)),u=unit(A,B),v=unit(A,D),w=[u[0]+v[0],u[1]+v[1]],t=(B[1]-A[1])/w[1],E=plus(A,w,t);line(A,E,true);dot(E,'E',[0,-7]);arc(E,A,B,deg(d.angle));arc(A,D,E,deg(d.angle),true,25,48);
  }else if(d.kind==='rectAngle'||d.kind==='rectDiag'||d.kind==='square'){
   let w=1,h=d.kind==='rectAngle'?Math.tan(rad(d.angle)):d.kind==='rectDiag'?Math.sqrt(Math.max(.02,4*d.bo*d.bo-d.ab*d.ab))/d.ab:1;h=Math.max(.45,Math.min(2.2,h));
   const [A,B,C,D]=quad(fit([[0,0],[w,0],[w,h],[0,h]])),O=mid(A,C);if(d.kind==='square'){line(A,C,true);label(D,C,d.side,19);label(A,C,'d = ?',-17,true);}else{if(d.kind==='rectAngle'){poly([A,B,O],true);line(A,C,true);line(B,D,true);dot(O,'O',[0,17]);arc(A,B,O,deg(d.angle),false,21,42);arc(B,A,O,deg(d.angle),false,21,42);if(d.center<=90)arc(O,A,B,'?',true,20,36);else arc(O,B,C,'?',true,20,36);}else{line(A,C,true);line(B,D);dot(O);label(B,O,fmt(d.bo),16);label(A,B,fmt(d.ab),-15);}}
  }else if(d.kind==='paraHalves'){
   const [A,B,C,D]=quad(para(63)),O=mid(A,C);line(A,C);line(B,D);line(O,D,true);dot(O);label(A,B,fmt(d.ab),-16);label(O,D,'?',-18,true);txt([180,225],`AC = ${fmt(d.ac)}, BD = ${fmt(d.bd)}`);
  }else if(d.kind==='trapMid'||d.kind==='trapSplit'||d.kind==='trapArea'){
   const lo=Math.min(d.a,d.b),hi=Math.max(d.a,d.b),[A,B,C,D]=quad(trapExact(lo,hi,d.h||hi*.46)),H=[B[0],A[1]];label(B,C,fmt(lo),-17);label(A,D,fmt(hi),20);
   if(d.kind==='trapArea'){line(B,H,true,true);right(H,D,B);label(B,H,fmt(d.h),-15,true);txt([190,135],'S = ?',true);}
   else{const M=mid(A,B),N=mid(C,D),K=mid(A,C);line(M,N,true);if(d.kind==='trapSplit'){line(A,C);dot(K,'K',[0,17]);label(M,K,fmt(lo/2),-10);label(K,N,'?',-12,true);}else{label(M,N,'m = ?',-12,true);line(B,H,false,true);right(H,D,B);label(B,H,fmt(d.h),-15);}}
  }else if(d.kind==='paraArea'){
   const [A,B,C,D]=quad(fit([[0,0],[d.x,-d.h],[2*d.x+d.y,-d.h],[d.x+d.y,0]])),H=[B[0],A[1]];line(B,H,true);right(H,D,B);label(A,H,fmt(d.x),18);label(H,D,fmt(d.y),18);label(B,H,fmt(d.h),-15,true);txt(mid(B,D),'S = ?',true);
  }else if(d.kind==='trapHeights'||d.kind==='trapFoot'||d.kind==='trapDiagonalHeight'){
   const foot=d.kind==='trapFoot',diag=d.kind==='trapDiagonalHeight',lo=foot?d.base:d.lo,hi=foot?d.x+d.y:d.hi,h=foot?Math.max(hi*.35,2):d.h,x=foot?d.x:d.x;
   const [A,B,C,D]=quad(trapExact(lo,hi,h)),K=[B[0],A[1]],H=[C[0],A[1]];line(B,K,true,true);line(C,H,true);right(K,D,B);right(H,A,C);
   if(foot){label(A,H,fmt(d.y),21);label(H,D,fmt(d.x),21);label(B,C,'?',-16,true);label(A,K,fmt(x),-12);}
   else if(diag){line(A,C,true);label(B,C,fmt(lo),-16);label(A,D,fmt(hi),23);label(C,H,'h = ?',-17,true);arc(A,D,C,'45°',false,25,44);txt([H[0],H[1]+15],'H');}
   else{label(B,C,d.mode==='short'?'?':fmt(lo),-16,d.mode==='short');label(A,D,d.mode==='long'?'?':fmt(hi),22,d.mode==='long');label(B,K,d.mode==='area'?'h = ?':fmt(h),-15,true);label(A,K,fmt(x),-12);label(H,D,fmt(x),-12);arc(A,D,B,'45°',false,20,38);}
  }else if(d.kind==='paraHeights'){
   const ratio=Math.max(.5,Math.min(2,d.b/d.c)),angle=Math.acos(.75*Math.min(ratio,1/ratio))*180/Math.PI,[A,B,C,D]=quad(para(angle,ratio,1)),H=[B[0],D[1]],u=unit(A,B),t=(D[0]-A[0])*u[0]+(D[1]-A[1])*u[1],K=plus(A,u,t);line(B,H,d.side===d.c,true);right(H,D,B);line(D,K,d.side===d.b,true);right(K,B,D);label(A,B,fmt(d.b),-16);label(A,D,fmt(d.c),20);txt([180,225],`h к стороне ${fmt(d.side)} = ?`,true);
  }else if(d.kind==='rhombHeight'){
   const [A,B,C,D]=quad(para(acute(d.angle),100,100)),H=[B[0],A[1]];line(B,H,true);right(H,D,B);label(A,B,fmt(d.side),15);label(B,H,'h = ?',-17,true);if(d.angle>90)arc(B,A,C,deg(d.angle));else arc(A,B,D,deg(d.angle));if(d.area)txt([180,226],`P = ${fmt(d.perimeter)}, S = ?`,true);
  }else if(d.kind==='rhombTangent'||d.kind==='rhombAltitudeAngle'||d.kind==='rhombPerp'){
   const angle=d.kind==='rhombTangent'?2*Math.atan(d.tan)*180/Math.PI:d.kind==='rhombPerp'?2*d.angle:d.angle,[A,B,C,D]=quad(rhomb(angle)),O=mid(A,C);line(A,C);line(B,D,true);dot(O,'O',[-12,16]);right(O,C,B);
   if(d.kind==='rhombTangent'){label(O,C,fmt(d.oc),17);label(B,O,'?',-16,true);arc(C,B,O,'α',false,20,40);txt([180,227],`tg α = ${fmt(d.tan)}`);}
   else{const perp=d.kind==='rhombPerp',start=perp?B:A,end=perp?C:D,u=unit(start,end),origin=perp?O:B,t=(origin[0]-start[0])*u[0]+(origin[1]-start[1])*u[1],H=plus(start,u,t);line(origin,H,true);right(H,start,origin);dot(H,'H',[perp?9:0,perp?-10:20]);if(perp){arc(O,B,H,deg(d.angle),true,23,42);}else{const E=mid(B,H,(A[1]-B[1])/(H[1]-B[1]));arc(E,A,B,'?',true,20,40);arc(A,C,D,deg(angle/2),false,21,40);}}
  }else if(d.kind==='trapDiagAngles'||d.kind==='trapDiag'){
   // Build the trapezoid from the angle at A and the angle made by AC with AD.
   const alpha=d.kind==='trapDiagAngles'?d.x:d.angle,theta=d.kind==='trapDiagAngles'?alpha-d.a:d.x;
   const height=1,shift=height/Math.tan(rad(alpha)),cx=height/Math.tan(rad(theta)),[A,B,C,D]=quad(fit([[0,0],[shift,-height],[cx,-height],[cx+shift,0]]));line(A,C,true);
   if(d.kind==='trapDiagAngles'){arc(A,B,C,deg(d.a),false,20,43);arc(C,A,D,deg(d.b),false,24,46);arc(D,C,A,'x',true,24,45);}
   else{arc(D,A,C,deg(alpha),false,23,40);if(d.bisector){arc(A,B,C,deg(d.given),false,22,45);arc(A,C,D,deg(d.given),false,32,63);arc(C,A,D,'?',true,25,45);}else if(d.cd){arc(C,A,D,deg(d.given),false,23,44);arc(C,B,A,'?',true,22,43);}else{arc(A,B,C,deg(d.given),false,21,41);arc(C,B,A,'?',true,23,45);}}
  }
  return svg;
 }
 const root=el('section','task6-help');root.id='task17-help';root.hidden=true;
 const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task17-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=panel.hidden?'Показать решение':'Скрыть решение';};controls.append(btn);root.append(controls,panel);feedback.after(root);
 const math=t=>{const m=renderMath8(t);m.setAttribute('display','inline');return m;};
 function row(b){const wrap=el('div',b.type==='equation'?'task17-equations':'task17-chain');for(const [i,t] of b.rows.entries()){const part=el('span','task17-part');part.append(math(i&&b.type==='chain'?['=',...t]:t));wrap.append(part);}return wrap;}
 function reset(){root.hidden=panel.hidden=true;btn.textContent='Показать решение';btn.setAttribute('aria-expanded','false');panel.replaceChildren();if(typeof sequence17==='undefined')return;const q=sequence17[index17];if(!q)return;try{const s=build(q);panel.append(el('h3','','Решение'),draw(s.diagram));s.blocks.forEach(b=>panel.append(b.type==='note'?el('p','task17-note',b.text):row(b)));panel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;}catch(e){console.warn('Task 17 solution unavailable',e.message);}}
 new MutationObserver(reset).observe(problem,{childList:true,characterData:true,subtree:true});reset();
})();
