"use strict";
(()=>{
 const fmt=n=>String(Number(n.toFixed(10))).replace('.',','),num=v=>Number(String(v).replace(',','.'));
 const T=v=>Array.isArray(v)?v:[typeof v==='number'?fmt(v):String(v)];
 const F=(n,d)=>({num:T(n),den:T(d)}),R=n=>({rad:T(n)}),P=(n,p=2)=>({base:T(n),exp:T(p)});
 // Grid size and vertices read from each individual original image, in cells.
 // Triangles: left base, apex, right base; quads: A, B, C, D.
 const figures=[null,
 [6,7,[[1,6],[4,1],[5,6]]], [9,6,[[1,5],[3,1],[8,5]]], [10,11,[[1,10],[8,1],[9,10]]], [8,5,[[1,4],[2,1],[7,4]]], [6,5,[[1,4],[4,1],[5,4]]], [9,8,[[1,7],[2,1],[8,7]]], [7,12,[[1,11],[4,1],[6,11]]],
 [11,5,[[1,4],[4,1],[10,1],[7,4]]], [11,4,[[1,3],[5,1],[10,1],[6,3]]], [10,8,[[1,7],[2,1],[9,1],[8,7]]], [10,8,[[1,7],[3,1],[9,1],[7,7]]], [11,7,[[1,6],[5,1],[10,1],[6,6]]], [7,9,[[1,8],[3,1],[6,1],[4,8]]],
 [10,5,[[1,4],[4,1],[8,1],[9,4]]], [9,7,[[1,6],[4,1],[7,1],[8,6]]], [9,6,[[1,5],[2,1],[5,1],[8,5]]], [8,5,[[1,4],[2,1],[4,1],[7,4]]], [9,8,[[1,7],[4,1],[7,1],[8,7]]],
 [10,6,[[1,3],[5,1],[9,3],[5,5]]], [6,8,[[1,4],[3,1],[5,4],[3,7]]], [10,8,[[1,4],[5,1],[9,4],[5,7]]], [12,8,[[1,4],[6,1],[11,4],[6,7]]], [4,10,[[1,5],[2,1],[3,5],[2,9]]],
 [9,8,[[1,7],[1,1],[8,7]]], [10,8,[[1,7],[1,1],[9,7]]], [11,6,[[1,5],[1,1],[10,5]]], [11,7,[[1,6],[1,1],[10,6]]], [8,10,[[1,1],[7,1],[1,9]]],
 [10,8,[[1,4],[5,1],[9,4],[5,7]]], [8,4,[[1,2],[4,1],[7,2],[4,3]]], [10,4,[[1,2],[5,1],[9,2],[5,3]]], [10,6,[[1,3],[5,1],[9,3],[5,5]]], [8,10,[[1,5],[4,1],[7,5],[4,9]]],
 [8,9,[[1,8],[2,1],[7,8]]], [12,5,[[1,4],[4,1],[11,4]]], [10,9,[[1,8],[4,1],[9,8]]], [10,5,[[1,4],[3,1],[9,4]]], [12,7,[[1,6],[7,1],[11,6]]],
 [12,9,[[1,8],[3,1],[7,1],[11,8]]], [12,7,[[1,6],[4,1],[10,1],[11,6]]], [11,5,[[1,4],[5,1],[9,1],[10,4]]], [10,9,[[1,8],[5,1],[7,1],[9,8]]], [11,9,[[1,8],[3,1],[6,1],[10,8]]],
 [6,5,[[1,4],[5,1]]], [5,6,[[1,1],[4,5]]], [10,8,[[1,1],[9,7]]], [8,10,[[1,9],[7,1]]], [5,6,[[1,5],[4,1]]],
 // Unclosed triangle: endpoints on same grid line, apex, endpoints; parallel cut t of full height.
 [5,8,[[1,7],[3.2,1],[4,7]],.5], [5,5,[[1,1],[2.3,4],[4,1]],1/3], [8,8,[[7,1],[1,2.2],[7,7]],5/6], [6,6,[[1,5],[2.3,1],[5,5]],.5], [7,8,[[1,1],[4.4,7],[6,1]],.5],
 // A, B, C; M lies on AB (or AC for image 58), fraction measured from A.
 [8,7,[[1,5],[3,1],[7,6]],.25], [8,8,[[1,6],[3,1],[7,7]],.2], [8,6,[[1,4],[3,1],[7,5]],1/3], [8,8,[[1,6],[3,1],[7,7]],.4], [8,8,[[1,1],[1,7],[6,3]],.6],
 // Circles: center x, center y, squared radius, horizontal/vertical integral radius components.
 [9,6,[[3,3,4,2,0],[7,2,1,1,0]]], [11,8,[[4,4,9,3,0],[9,2,1,1,0]]], [13,8,[[4,4,9,3,0],[10,3,4,2,0]]], [15,10,[[5,5,16,4,0],[12,3,4,2,0]]], [13,10,[[5,5,16,4,0],[11,2,1,1,0]]],
 [13,8,[[4,4,5,2,1],[10,3,4,2,0]]], [17,10,[[5,5,16,4,0],[13,4,5,2,1]]], [15,8,[[4,4,9,3,0],[11,4,5,2,1]]], [13,8,[[4,4,9,3,0],[10,3,2,1,1]]], [13,10,[[5,5,10,3,1],[11,2,1,1,0]]]
 ];
 const mid=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 function build(q){
  const image=Number(q.image.match(/image(\d+)/)?.[1]),f=figures[image];if(!f)throw Error('Missing source geometry '+q.image);
  const [w,h,pts,t]=f,[A,B,C,D]=pts,blocks=[],lines=[],labels=[],dots=[],rights=[];let answer;
  const note=text=>blocks.push({type:'note',text}),chain=(...v)=>blocks.push({type:'chain',rows:v.map(T)}),eq=(...v)=>blocks.push({type:'equation',rows:v.map(T)});
  const l=(p,r,text='',offset=-12,active=true,dash=false)=>{lines.push({p,r,active,dash});if(text!=='')labels.push({p,r,text:String(text),offset,active});};
  const point=(p,text='',offset=[0,-10])=>dots.push({p,text,offset});
  const base=(p,r,text)=>l(p,r,text,15);
  const height=(p,r,text)=>{l(p,r,text,13,true,true);rights.push([r,[r[0]-1,r[1]],p]);};
  const cells=(a,b)=>note(`По клеткам: ${a}, ${b}.`);
  const area=(formula,...v)=>{eq(formula);chain('S',...v,answer);};
  if(q.id<=8){const a=dist(A,C),v=Math.abs(A[1]-B[1]),H=[B[0],A[1]];answer=a*v/2;base(A,C,fmt(a));height(B,H,fmt(v));cells(`основание a = ${fmt(a)}`,`высота h = ${fmt(v)}`);area(['S','=',F('ah',2)],[F(`${fmt(a)}·${fmt(v)}`,2)]);}
  else if(q.id<=14){const a=dist(A,D),v=Math.abs(A[1]-B[1]),H=[B[0],A[1]];answer=a*v;base(A,D,fmt(a));height(B,H,fmt(v));cells(`основание a = ${fmt(a)}`,`высота h = ${fmt(v)}`);area('S=ah',`${fmt(a)}·${fmt(v)}`);}
  else if(q.id<=19){const a=dist(B,C),b=dist(A,D),v=Math.abs(A[1]-B[1]),H=[B[0],A[1]];answer=(a+b)*v/2;l(B,C,fmt(a),-14);base(A,D,fmt(b));height(B,H,fmt(v));note(`По клеткам: основания ${fmt(a)} и ${fmt(b)}, высота ${fmt(v)}.`);area(['S','=',F('a+b',2),'·h'],[F(`${fmt(a)}+${fmt(b)}`,2),'·',fmt(v)]);}
  else if(q.id<=24){const a=dist(A,C),b=dist(B,D);answer=a*b/2;l(A,C,fmt(a),-12);l(B,D,fmt(b),-12);note('Проводим диагонали и считаем клетки.');eq('d₁='+fmt(a));eq('d₂='+fmt(b));area(['S','=',F('d₁d₂',2)],[F(`${fmt(a)}·${fmt(b)}`,2)]);}
  else if(q.id<=29){const a=dist(A,B),b=dist(A,C);answer=Math.max(a,b);l(A,B,fmt(a),a>b?-12:12,a===answer);l(A,C,fmt(b),15,b===answer);rights.push([A,B,C]);cells(`первый катет ${fmt(a)}`,`второй катет ${fmt(b)}`);note(`Больший катет равен ${fmt(answer)}.`);chain('a',answer);}
  else if(q.id<=34){const a=dist(A,C),b=dist(B,D);answer=Math.max(a,b);l(A,C,fmt(a),-13,a===answer);l(B,D,fmt(b),-13,b===answer);note('Проводим обе диагонали и считаем клетки.');eq('d₁='+fmt(a));eq('d₂='+fmt(b));note(`Большая диагональ равна ${fmt(answer)}.`);chain('d',answer);}
  else if(q.id<=39){const a=dist(A,C),M=mid(A,B),N=mid(B,C);answer=a/2;base(A,C,fmt(a));l(M,N,'m = ?',-12);note(`По клеткам AC = ${fmt(a)}. Средняя линия равна половине стороны, которой она параллельна.`);chain('m',[F('AC',2)],[F(a,2)],answer);}
  else if(q.id<=44){const a=dist(B,C),b=dist(A,D),M=mid(A,B),N=mid(C,D);answer=(a+b)/2;l(B,C,fmt(a),-13);base(A,D,fmt(b));l(M,N,'m = ?',-13);cells(`меньшее основание ${fmt(a)}`,`большее основание ${fmt(b)}`);chain('m',[F('a+b',2)],[F(`${fmt(a)}+${fmt(b)}`,2)],answer);}
  else if(q.id<=49){const H=[B[0],A[1]],a=Math.abs(B[0]-A[0]),b=Math.abs(B[1]-A[1]);answer=Math.hypot(a,b);l(A,B,'?',-13);l(A,H,fmt(a),A[1]>B[1]?15:-12,true,true);l(H,B,fmt(b),B[1]<A[1]?12:-12,true,true);rights.push([H,A,B]);point(A);point(B);note('Достраиваем прямоугольный треугольник. Считаем клетки вдоль катетов.');eq([P('c'),'=',P('a'),'+',P('b')]);chain('c',[R([P(a),'+',P(b)])],[R(a*a+b*b)],answer);}
  else if(q.id<=54){const M=mid(B,A,t),N=mid(B,C,t),v=A[1]===C[1]?1:0,full=Math.abs(A[v]-B[v]),part=full*t,a=dist(A,C);answer=a*t;l(A,C,fmt(a),v===1?(A[1]>B[1]?16:-12):-13,true,true);l(M,N,'',-12);point(M,'A',v===1?[-14,4]:[-10,-10]);point(N,'B',v===1?[14,4]:[-10,16]);const H= v===1?[B[0],A[1]]:[A[0],B[1]],K=mid(B,H,t);l(B,H,fmt(full),v===1?-15:15,true,true);l(B,K,fmt(part),v===1?14:-13,true);if(t===.5){note(`Соединяем концы сторон. Основание равно ${fmt(a)}, высота большого треугольника — ${fmt(full)}, малого — ${fmt(part)}. Значит, AB — средняя линия.`);chain('AB',[F(a,2)],answer);}else{note('Соединяем концы сторон и получаем подобные треугольники: AB параллелен основанию.');eq([F('AB',a),'=',F(part,full)]);chain('AB',[fmt(a),'·',F(part,full)],answer);}}
  else if(q.id<=59){const last=q.id===59,E=last?C:B,M=mid(A,E,t),v=last?0:1,whole=Math.abs(E[v]-A[v]),am=whole*t,me=whole-am,ratio=last?am/me:me/am;answer=ratio; l(A,M,'',-12,true);l(M,E,'',-12,true);point(M,'M',last?[0,-13]:[-14,2]);const proj=(p,r,val)=>{const H=v===1?[p[0],r[1]]:[r[0],p[1]];l(p,H,fmt(val),v===1?12:-12,true,true);l(H,r,'',-12,true,true);};proj(A,M,am);proj(M,E,me);note('Отрезки лежат на одной прямой. Их длины относятся как длины '+(last?'горизонтальных':'вертикальных')+' проекций.');chain([F(last?'AM':'BM',last?'CM':'AM')],[F(last?am:me,last?me:am)],answer);}
  else{const [big,small]=pts;const rr=big[2],ss=small[2],raw=rr/ss;answer=q.id===65?Number(raw.toFixed(2)):q.id>=66&&q.id<=68?Number(raw.toFixed(1)):q.id===69?Math.round(raw):raw;
   for(const [i,p] of pts.entries()){const O=p.slice(0,2),[x,y]=O,dx=p[3],dy=p[4],E=[x+dx,y-dy],H=[x+dx,y];point(O);l(O,E,dy?'':fmt(dx),-12);if(dy){l(O,H,fmt(dx),15,true,true);l(H,E,fmt(dy),12,true,true);rights.push([H,O,E]);}if(q.id>=65){if(dy){note(`Радиус ${i===0?'большего':'меньшего'} круга находим через теорему Пифагора.`);chain([P('R'+(i+1))],[P(dx),'+',P(dy)],p[2]);}else chain([P('R'+(i+1))],[P(dx)],p[2]);}}
   if(q.id<=64){note(`По клеткам: R₁ = ${fmt(Math.sqrt(rr))}, R₂ = ${fmt(Math.sqrt(ss))}.`);eq(['S','=','π',P('R')]);chain([F('S₁','S₂')],[F(['π',P(Math.sqrt(rr))],['π',P(Math.sqrt(ss))])],[F(rr,ss)],answer);}
   else{note('Площади кругов относятся как квадраты радиусов. π сокращается.');const expr=[F([P('R₁')],[P('R₂')])];chain([F('S₁','S₂')],expr,[F(rr,ss)],raw===answer?answer:fmt(raw));if(raw!==answer)note('Округляем по условию: '+fmt(answer)+'.');}}
  if(!Number.isFinite(answer)||Math.abs(answer-num(q.answer))>1e-8)throw Error('Answer mismatch #'+q.id+': '+answer+' / '+q.answer);
  return {answer:fmt(answer),blocks,diagram:{w,h,pts,lines,labels,dots,rights,image,id:q.id}};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build,figures};return;}
 const feedback=document.getElementById('feedback18'),problem=document.getElementById('problem18');if(!feedback||!problem||document.getElementById('task18-help'))return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const sv=(tag,attrs,text)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e;};
 function draw(d){
  const {w,h,pts,id,image}=d,cell=Math.min(31,290/w,225/h),width=Math.max(150,w*cell+48),height=h*cell+44,ox=(width-w*cell)/2,oy=21;
  const svg=sv('svg',{viewBox:`0 0 ${width} ${height}`,class:'task18-diagram',role:'img','aria-label':`Рисунок к задаче ${id} по исходной клетчатой сетке`,'data-task':id,'data-source-image':image}),blue='var(--task18-accent)',ink='currentColor',grid='var(--task18-grid)';
  const pXY=([x,y])=>[ox+x*cell,oy+y*cell];
  const line=(p,q,color=ink,size=2,dash=false)=>{const [x1,y1]=pXY(p),[x2,y2]=pXY(q);svg.append(sv('line',{x1,y1,x2,y2,stroke:color,'stroke-width':size,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'4 3'}:{})}));};
  const text=(x,y,v,color=ink,size=13)=>svg.append(sv('text',{x:Math.max(9,Math.min(width-9,x)),y:Math.max(12,Math.min(height-4,y)),fill:color,'text-anchor':'middle','font-size':size,class:'task18-label'},v));
  const dot=(p,color=ink,r=3.1)=>{const[x,y]=pXY(p);svg.append(sv('circle',{cx:x,cy:y,r,fill:color}));};
  const tag=(p,t,dx,dy,color=ink)=>{const [x,y]=pXY(p);text(x+dx,y+dy,t,color);};
  for(let i=0;i<=w;i++)line([i,0],[i,h],grid,.8);
  for(let j=0;j<=h;j++)line([0,j],[w,j],grid,.8);
  if(id>=60){for(const [x,y,r] of pts){const [cx,cy]=pXY([x,y]);svg.append(sv('circle',{cx,cy,r:Math.sqrt(r)*cell,stroke:ink,'stroke-width':2.4,fill:'none'}));}}
  else if(id>=45&&id<=49){pts.forEach(p=>dot(p));}
  else if(id>=50&&id<=54){line(pts[0],pts[1]);line(pts[1],pts[2]);}
  else{svg.append(sv('polygon',{points:pts.map(p=>pXY(p).join(',')).join(' '),fill:'none',stroke:ink,'stroke-width':2.3,'stroke-linejoin':'round'}));if(id>=35&&id<=39||id>=55&&id<=59){const center=pts.reduce((a,p)=>[a[0]+p[0]/3,a[1]+p[1]/3],[0,0]);pts.forEach((p,i)=>{const dx=p[0]-center[0],dy=p[1]-center[1],n=Math.hypot(dx,dy)||1;tag(p,'ABC'[i],dx/n*14,dy/n*14+4);});}}
  for(const z of d.lines)line(z.p,z.r,z.active?blue:ink,z.active?2.45:1.75,z.dash);
  for(const [p,q,r] of d.rights){const u=[q[0]-p[0],q[1]-p[1]],v=[r[0]-p[0],r[1]-p[1]],a=Math.hypot(...u)||1,b=Math.hypot(...v)||1,k=8/cell,X=[p[0]+u[0]/a*k,p[1]+u[1]/a*k],Y=[p[0]+v[0]/b*k,p[1]+v[1]/b*k],Z=[X[0]+v[0]/b*k,X[1]+v[1]/b*k];line(X,Z,blue,1.3);line(Y,Z,blue,1.3);}
  for(const z of d.labels){const [x,y]=pXY(z.p),[X,Y]=pXY(z.r),n=Math.hypot(X-x,Y-y)||1;let a=(x+X)/2-(Y-y)/n*z.offset,b=(y+Y)/2+(X-x)/n*z.offset+4;text(a,b,z.text,z.active?blue:ink);}
  for(const z of d.dots){dot(z.p,id>=60?blue:ink);if(z.text)tag(z.p,z.text,...z.offset);}
  return svg;
 }
 const root=el('section','task6-help');root.id='task18-help';root.hidden=true;
 const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task18-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=panel.hidden?'Показать решение':'Скрыть решение';};controls.append(btn);root.append(controls,panel);feedback.after(root);
 const math=t=>{const m=renderMath8(t);m.setAttribute('display','inline');return m;};
 function row(b){const wrap=el('div',b.type==='equation'?'task18-equations':'task18-chain');for(const [i,t] of b.rows.entries()){const part=el('span','task18-part');part.append(math(i&&b.type==='chain'?['=',...t]:t));wrap.append(part);}return wrap;}
 function reset(){root.hidden=panel.hidden=true;btn.textContent='Показать решение';btn.setAttribute('aria-expanded','false');panel.replaceChildren();if(typeof sequence18==='undefined')return;const q=sequence18[index18];if(!q)return;try{const s=build(q);panel.append(el('h3','','Решение'),draw(s.diagram));s.blocks.forEach(b=>panel.append(b.type==='note'?el('p','task18-note',b.text):row(b)));panel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;}catch(e){console.warn('Task 18 solution unavailable',e.message);}}
 new MutationObserver(reset).observe(problem,{childList:true,characterData:true,subtree:true});reset();
})();
