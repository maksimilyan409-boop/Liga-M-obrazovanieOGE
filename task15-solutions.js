"use strict";
(()=>{
 const fmt=n=>String(Number(n.toFixed(10))).replace('.',',');
 const F=(n,d)=>({num:Array.isArray(n)?n:[String(n)],den:Array.isArray(d)?d:[String(d)]});
 const R=n=>({rad:Array.isArray(n)?n:[String(n)]});
 const P=n=>({base:[String(n)],exp:["2"]});
 const deg=n=>fmt(n)+"°";
 const toTokens=v=>Array.isArray(v)?v:[typeof v==='number'?fmt(v):v];
 function build(q){
   const ns=q.parts.filter(p=>typeof p==='string').join(' ').match(/\d+(?:,\d+)?/g)?.map(s=>Number(s.replace(',','.')))||[];
   const math=q.parts.find(p=>p.math)?.math;
   const id=q.id, [a,b,c]=ns;let answer,diagram,blocks=[];
   const note=text=>blocks.push({type:'note',text});
   const chain=(...expressions)=>blocks.push({type:'chain',rows:expressions.map(toTokens)});
   const equation=(...expressions)=>blocks.push({type:'equation',rows:expressions.map(toTokens)});
   const d=(kind,values={})=>diagram={kind,...values};
   if(id<=12){answer=180-a-b;d('angles',{a,b});note('Сумма углов треугольника равна 180°.');chain(`${deg(180)}−${deg(a)}−${deg(b)}`,deg(answer));}
   else if(id<=22){answer=180-a;d('outside',{a});note('Внутренний и внешний углы при вершине C — смежные.');chain(`180°−${deg(a)}`,deg(answer));}
   else if(id<=34){answer=b/2;d('median',{a,b});note('Медиана делит сторону пополам.');chain('AM = MC');chain('AM', [F('AC',2)],[F(b,2)],answer);}
   else if(id<=44){answer=90-a;d('medianAngle',{a});note('BM = AM = MC. Треугольники ABM и BCM равнобедренные.');chain('∠ABM = ∠A, ∠MBC = ∠C');note('Поэтому ∠B = ∠A + ∠C. Из суммы углов треугольника следует, что ∠B = 90°.');chain('∠A',`90°−${deg(a)}`,deg(answer));}
   else if(id<=56){answer=a/2;d('bisector',{a});note('Биссектриса делит угол пополам.');chain('∠BAD',[F(deg(a),2)],deg(answer));}
   else if(id<=66){answer=180-3*a;d('equalBisector',{a});note('AK = CK, поэтому треугольник AKC равнобедренный.');chain('∠KAC','∠C',deg(a));note('AK — биссектриса.');chain('∠BAC',`${deg(a)}·2`,deg(a*2));chain('∠B',`180°−${deg(a*2)}−${deg(a)}`,deg(answer));}
   else if(id<=76){answer=90-a;d('heightAngle',{a});note('BH — высота, значит, ∠AHB = 90°.');chain('∠ABH',`90°−${deg(a)}`,deg(answer));}
   else if(id<=88){answer=c/2;d('midline',{a,b,c});note('Средняя линия треугольника равна половине третьей стороны.');chain('MN',[F('AC',2)],[F(c,2)],answer);}
   else if(id<=100){answer=(180-a)/2;d('isosceles',{a});note('AB = BC, значит, ∠A = ∠C.');chain('∠C',[F(['180°−',deg(a)],2)],deg(answer));}
   else if(id<=110){answer=a*b/2;d('areaHeight',{a,b});chain('S',[F('ah',2)]);chain('S',[F([fmt(a),'·',fmt(b)],2)],answer);}
   else if(id<=120){const n=Number(math[0].num[0]),m=Number(math[0].den[0]);answer=a*b*n/(2*m);d('areaSin',{a,b,n,m});chain('S',[F(1,2),'·ab·sin B']);chain('S',[F(1,2),'·',fmt(a),'·',fmt(b),'·',F(n,m)],answer);}
   else if(id<=132){answer=Math.sqrt(b*b-a*a);d('right',{horizontal:a,vertical:'?',hyp:b,focus:'vertical',bare:true});chain([P('b'),'=',P('c'),'−',P('a')]);chain([P('b')],[P(b),'−',P(a)],`${b*b}−${a*a}`,b*b-a*a);chain('b',[R(b*b-a*a)],answer);}
   else if(id<=144){answer=Math.hypot(a,b);d('right',{horizontal:b,vertical:a,hyp:'?',focus:'hyp',bare:true});chain([P('c'),'=',P('a'),'+',P('b')]);chain([P('c')],[P(a),'+',P(b)],`${a*a}+${b*b}`,a*a+b*b);chain('c',[R(a*a+b*b)],answer);}
   else if(id<=156){answer=a*b/2;d('right',{horizontal:b,vertical:a,hyp:'',bare:true,focus:'area'});chain('S',[F('ab',2)]);chain('S',[F([fmt(a),'·',fmt(b)],2)],answer);}
   else if(id<=168){answer=90-a;d('right',{angle:deg(a),other:'?',focus:'other',bare:true});note('Сумма острых углов прямоугольного треугольника равна 90°.');chain(`90°−${deg(a)}`,deg(answer));}
   else if(id<=198){const sin=id<=178,cos=id>178&&id<=188;const fn=sin?'sin':cos?'cos':'tg';const numerator=sin||cos?b:c,denominator=sin||cos?c:b;answer=numerator/denominator;d('right',{vertical:sin?b:cos?'':c,horizontal:sin?'':b,hyp:sin||cos?c:'',angle:'B',focus:'angle',highlight:sin?['vertical','hyp']:cos?['horizontal','hyp']:['vertical','horizontal']});chain(`${fn} B`,[F(sin||!cos?'AC':'BC',sin||cos?'AB':'BC')],[F(numerator,denominator)],answer);}
   else if(id<=228){const n=Number(math[0].num[0]),m=Number(math[0].den[0]),sin=id<=208,tan=id>208&&id<=218,fn=sin?'sin':tan?'tg':'cos',target=sin||tan?'AC':'BC',given=tan?'BC':'AB';answer=b*n/m;d('right',{vertical:sin||tan?'?':'',horizontal:tan?b:sin?'':'?',hyp:tan?'':b,angle:'B',focus:sin||tan?'vertical':'horizontal'});chain(`${fn} B`,[F(target,given)]);equation([F(n,m),'=',F(target,b)]);chain(target,[F([fmt(n),'·',fmt(b)],m)],answer);}
   else if(id<=252){const k=Number(math[0]),reverse=(id>=233&&id<=236)||(id>=241&&id<=244)||id>=249,letter=id<=236?'h':id<=244?'m':'l';answer=reverse?2*k:k*3/2;d('equilateral',{side:reverse?'?':`${k}√3`,height:reverse?`${k}√3`:'?',letter,reverse});note('В равностороннем треугольнике высота, медиана и биссектриса совпадают.');chain('h = m = l',[F(['a',R(3)],2)]);if(reverse){chain('a',[F(['2·',letter],[R(3)])]);chain('a',[F(['2·',fmt(k),R(3)],[R(3)])],answer);}else chain(letter,[F([fmt(k),R(3),'·',R(3)],2)],[F(k*3,2)],answer);}
   else throw Error('Unknown task '+id);
   if(!Number.isFinite(answer)||Math.abs(answer-Number(q.answer.replace(',','.')))>1e-8)throw Error('Answer mismatch #'+id+': '+answer+' / '+q.answer);
   return {blocks,diagram,answer:fmt(answer)};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const feedback=document.getElementById('feedback15'),problem=document.getElementById('problem15');
 if(!feedback||!problem||document.getElementById('task15-help'))return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const svgNS='http://www.w3.org/2000/svg';
 const sv=(tag,attrs,text)=>{const e=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e;};
 const mid=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
 const unit=(p,q)=>{const len=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/len,(q[1]-p[1])/len];};
 const plus=(p,u,s)=>[p[0]+s*u[0],p[1]+s*u[1]];
 const rad=n=>n*Math.PI/180;
 function draw(d){
   const svg=sv('svg',{viewBox:'0 0 360 224',class:'task15-diagram',role:'img','aria-label':'Чертёж к решению'});
   const ink='currentColor',blue='var(--task15-accent)';
   const line=(p,q,active=false,dash=false)=>svg.append(sv('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:active?blue:ink,'stroke-width':active?2.8:1.9,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'5 4'}:{})}));
   const text=(p,v,active=false,anchor='middle')=>{if(v===undefined||v==='')return;svg.append(sv('text',{x:p[0],y:p[1],fill:active?blue:ink,'text-anchor':anchor,'font-weight':active?650:500,class:'task15-label'},v));};
   const label=(p,q,v,offset=15,active=false)=>{const u=unit(p,q),m=mid(p,q);text(plus(m,[-u[1],u[0]],offset),v,active);};
   let top=0;
   const triangle=(A,B,C,fill=false)=>{top=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1])-28));if(fill)svg.append(sv('polygon',{points:[A,B,C].map(p=>p.join(',')).join(' '),fill:blue,'fill-opacity':'.09'}));line(A,B);line(B,C);line(C,A);};
   const tick=(p,q,count=1)=>{const u=unit(p,q),perp=[-u[1],u[0]];for(let i=0;i<count;i++){const m=plus(mid(p,q),u,(i-(count-1)/2)*5);line(plus(m,perp,-5),plus(m,perp,5));}};
   const right=(p,q,r)=>{const u=unit(p,q),v=unit(p,r),a=plus(p,u,12),b=plus(p,v,12),c=plus(a,v,12);line(a,c);line(c,b);};
   const arc=(p,q,r,value='',active=false,radius=23,labelRadius=40)=>{const u=unit(p,q),v=unit(p,r);let a=Math.atan2(u[1],u[0]),b=Math.atan2(v[1],v[0]),diff=b-a;while(diff>Math.PI)diff-=2*Math.PI;while(diff<-Math.PI)diff+=2*Math.PI;const s=plus(p,u,radius),e=plus(p,v,radius);svg.append(sv('path',{d:`M${s.join(' ')} A${radius} ${radius} 0 0 ${diff>0?1:0} ${e.join(' ')}`,stroke:active?blue:ink,'stroke-width':active?2.2:1.3,fill:'none'}));if(value)text([p[0]+labelRadius*Math.cos(a+diff/2),p[1]+labelRadius*Math.sin(a+diff/2)+4],value,active);};
   const names=(A,B,C)=>{text([A[0]-10,A[1]+17],'A');text([B[0],B[1]-10],'B');text([C[0]+11,C[1]+17],'C');};
   // Fit triangles defined by the actual two base angles, retaining their true shape.
   function baseAngles(a,c){const x=Math.sin(rad(c))*Math.cos(rad(a))/Math.sin(rad(a+c)),y=Math.sin(rad(c))*Math.sin(rad(a))/Math.sin(rad(a+c));const raw=[[0,0],[x,-y],[1,0]],xmin=Math.min(0,x),xmax=Math.max(1,x),scale=Math.min(272/(xmax-xmin),145/y),offX=180-scale*(xmin+xmax)/2,base=190;return raw.map(p=>[offX+p[0]*scale,base+p[1]*scale]);}
   let A=[45,185],B=[140,35],C=[315,185];
   if(d.kind==='angles'){[A,B,C]=baseAngles(d.a,d.b);triangle(A,B,C);names(A,B,C);arc(A,B,C,deg(d.a));arc(C,A,B,deg(d.b));arc(B,A,C,'?',true,19,32);}
   else if(d.kind==='outside'){A=[35,185];C=[205,185];const angle=rad(Math.max(28,180-d.a));B=[C[0]+111*Math.cos(angle),C[1]-111*Math.sin(angle)];triangle(A,B,C);names(A,B,C);const E=[333,185];line(C,E);arc(C,A,B,deg(d.a),false,29,53);arc(C,B,E,'?',true,26,47);}
   else if(d.kind==='median'){const M=mid(A,C);triangle(A,B,C);names(A,B,C);line(B,M);tick(A,M);tick(M,C);text([M[0],M[1]+18],'M');label(B,M,fmt(d.a),-15);text([mid(A,M)[0],A[1]-15],'?',true);line([A[0],207],[C[0],207]);line([A[0],203],[A[0],211]);line([C[0],203],[C[0],211]);text([180,220],fmt(d.b));}
   else if(d.kind==='medianAngle'){[A,B,C]=baseAngles(90-d.a,d.a);const M=mid(A,C);triangle(A,B,C);names(A,B,C);line(B,M);tick(A,M);tick(M,C);tick(B,M);right(B,A,C);text([M[0],M[1]+18],'M');arc(A,B,C,'?',true,20,45);arc(C,A,B,deg(d.a),false,20,43);}
   else if(d.kind==='bisector'){[A,B,C]=baseAngles(Math.max(24,d.a),45);const t=Math.hypot(B[0]-A[0],B[1]-A[1])/(Math.hypot(B[0]-A[0],B[1]-A[1])+Math.hypot(C[0]-A[0],C[1]-A[1]));const D=mid(B,C,t);triangle(A,B,C);names(A,B,C);line(A,D);text([D[0]+13,D[1]-6],'D');arc(A,B,D,'?',true,22,52);arc(A,D,C,'',false,22);text([A[0]+13,A[1]+31],`∠BAC = ${deg(d.a)}`);}
   else if(d.kind==='equalBisector'){[A,B,C]=baseAngles(2*d.a,d.a);const K=mid(B,C,Math.hypot(B[0]-A[0],B[1]-A[1])/(Math.hypot(B[0]-A[0],B[1]-A[1])+Math.hypot(C[0]-A[0],C[1]-A[1])));triangle(A,B,C);names(A,B,C);line(A,K);tick(A,K);tick(K,C);text([K[0]+7,K[1]-10],'K');arc(A,B,K,'',false,22);arc(A,K,C,'',false,22);arc(B,A,C,'',true,16);text([B[0]-20,B[1]+4],'?',true);arc(C,A,K,'',false,25);text([C[0]-48,C[1]-12],deg(d.a));}
   else if(d.kind==='heightAngle'||d.kind==='areaHeight'){B=[153,32];const H=[B[0],A[1]];triangle(A,B,C,d.kind==='areaHeight');line(B,H);right(H,A,B);names(A,B,C);text([H[0],H[1]+18],'H');if(d.kind==='heightAngle'){arc(A,B,C,deg(d.a));arc(B,A,H,'?',true,24,44);}else{label(H,B,fmt(d.b),16);label(A,C,fmt(d.a),22);text([211,120],'S = ?',true);}}
   else if(d.kind==='midline'){const M=mid(A,B),N=mid(B,C);triangle(A,B,C);names(A,B,C);line(M,N,true);tick(A,M);tick(M,B);tick(B,N,2);tick(N,C,2);text([M[0]-16,M[1]],'M');text([N[0]+16,N[1]],'N');label(A,B,fmt(d.a),-25);label(B,C,fmt(d.b),-24);label(A,C,fmt(d.c),22);text([mid(M,N)[0],mid(M,N)[1]-10],'?',true);}
   else if(d.kind==='isosceles'){[A,B,C]=baseAngles((180-d.a)/2,(180-d.a)/2);triangle(A,B,C);names(A,B,C);tick(A,B);tick(B,C);arc(B,A,C,deg(d.a),false,20,34);arc(A,B,C,'',false,23);arc(C,A,B,'?',true,23,49);}
   else if(d.kind==='areaSin'){A=[58,171];B=[115,35];C=[305,171];triangle(A,B,C,true);names(A,B,C);label(A,B,fmt(d.a),-17);label(B,C,fmt(d.b),-17);arc(B,A,C,'',false,28);text([B[0]+42,B[1]+64],`sin B = ${d.n}/${d.m}`);text([190,148],'S = ?',true);}
   else if(d.kind==='right'){
     let w=Number(d.horizontal),h=Number(d.vertical),hyp=Number(d.hyp);
     if(!(h>0)&&w>0&&hyp>w)h=Math.sqrt(hyp*hyp-w*w);
     if(!(w>0)&&h>0&&hyp>h)w=Math.sqrt(hyp*hyp-h*h);
     if(!(w>0&&h>0)&&typeof d.angle==='string'&&d.angle.endsWith('°')){w=1;h=Math.tan(rad(parseFloat(d.angle)));}
     if(!(w>0&&h>0)){w=240;h=140;}
     const scale=Math.min(240/w,145/h);w=Math.max(55,w*scale);h=Math.max(55,h*scale);
     C=[Math.max(60,180-w/2),180];A=[C[0],180-h];B=[C[0]+w,180];
     triangle(A,B,C,d.focus==='area');right(C,A,B);
     const active=name=>d.focus===name||d.highlight?.includes(name);
     if(active('vertical'))line(C,A,true);if(active('horizontal'))line(C,B,true);if(active('hyp'))line(A,B,true);
     if(!d.bare){text([A[0],A[1]-12],'A');text([C[0]-10,C[1]+16],'C');text([B[0]+13,B[1]+16],'B');}
     label(A,C,d.vertical,19,active('vertical'));label(C,B,d.horizontal,21,active('horizontal'));label(A,B,d.hyp,-17,active('hyp'));
     if(d.angle)arc(B,A,C,d.angle==='B'?'':d.angle,active('angle'),27,48);
     if(d.other)arc(A,C,B,d.other,true,24,43);
     if(d.focus==='area')text([126,146],'S = ?',true);
   }else if(d.kind==='equilateral'){A=[92,185];B=[180,33];C=[268,185];const H=mid(A,C);triangle(A,B,C);names(A,B,C);line(B,H,!d.reverse);right(H,B,C);tick(A,B);tick(B,C);tick(A,C);text([H[0],H[1]+17],'H');label(A,B,d.side,-20,d.reverse);label(B,H,d.height,-25,!d.reverse);if(d.reverse){line(A,B,true);line(B,C,true);line(C,A,true);}}
   svg.setAttribute('viewBox',`0 ${top} 360 ${224-top}`);return svg;
 }
 const root=el('section','task6-help');root.id='task15-help';root.hidden=true;
 const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task15-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=panel.hidden?'Показать решение':'Скрыть решение';};controls.append(btn);root.append(controls,panel);feedback.after(root);
 const math=t=>{const m=renderMath8(t);m.setAttribute('display','inline');return m;};
 function row(b){const wrap=el('div',b.type==='equation'?'task15-equations':'task15-chain');for(const [i,t] of b.rows.entries()){const part=el('span','task15-part');part.append(math(i&&b.type==='chain'?['=',...t]:t));wrap.append(part);}return wrap;}
 function reset(){root.hidden=panel.hidden=true;btn.textContent='Показать решение';btn.setAttribute('aria-expanded','false');panel.replaceChildren();if(typeof sequence15==='undefined')return;const q=sequence15[index15];if(!q)return;try{const s=build(q);panel.append(el('h3','','Решение'),draw(s.diagram));s.blocks.forEach(b=>panel.append(b.type==='note'?el('p','task15-note',b.text):row(b)));panel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;}catch(e){console.warn('Task 15 solution unavailable',e.message);}}
 new MutationObserver(reset).observe(problem,{childList:true,characterData:true,subtree:true});reset();
})();
