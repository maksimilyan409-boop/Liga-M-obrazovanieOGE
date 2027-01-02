(() => {
'use strict';
const EPS=1e-8, near=(a,b)=>Math.abs(a-b)<EPS*Math.max(1,Math.abs(a),Math.abs(b)), uniq=a=>a.filter(Number.isFinite).sort((a,b)=>a-b).filter((x,i,z)=>!i||!near(x,z[i-1]));
const N=x=>String(+x.toFixed(8)).replace('-', '−').replace('.',','), F=x=>{for(let d=1;d<=10000;d++){let n=Math.round(x*d);if(Math.abs(x-n/d)<1e-10){if(d===1||[2,4,5,8,10,16,20,25,40,50,80,100,125,200,250,500,1000,10000].includes(d))return N(x);return N(n)+'/'+d;}}return N(x);};
const flat=t=>t.map(v=>typeof v==='string'?v.replace(/,/g,'.'):v.base?'x²':v.num?'('+flat(v.num)+')/('+flat(v.den)+')':'').join('').replace(/\s+/g,'').replace(/^y=/,'');
function poly(s){let c=[0,0,0];for(const term of s.match(/[+-]?[^+-]+/g)||[]){let deg=term.includes('²')?2:term.includes('x')?1:0, v=term.replace(/x²?/,'');c[deg]+=v===''||v==='+'?1:v==='-'?-1:Number(v);}if(c.some(x=>!Number.isFinite(x)))throw Error('Polynomial '+s);return c;}
function expr(c){let s='';for(let i=2;i>=0;i--){let a=c[i];if(!a)continue;s+=(a<0?'−':s?'+':'')+(i&&Math.abs(a)===1?'':F(Math.abs(a)))+(i===2?'x²':i===1?'x':'');}return s||'0';}
const P=(c,l=-Infinity,r=Infinity,lc=false,rc=false)=>({c,l,r,lc,rc}), R=(a,b,l=-Infinity,r=Infinity,lc=false,rc=false)=>({a,b,l,r,lc,rc});
const value=(p,x)=>p.c?p.c[0]+p.c[1]*x+p.c[2]*x*x:p.b+p.a/x;
const inside=(p,x)=>(x>p.l&&!near(x,p.l)||p.l===-Infinity||p.lc&&near(x,p.l))&&(x<p.r&&!near(x,p.r)||p.r===Infinity||p.rc&&near(x,p.r));
const label=p=>p.c?expr(p.c):(p.b?F(p.b)+(p.a<0?'−':'+'):(p.a<0?'−':''))+F(Math.abs(p.a))+'/x';
function domain(p){if(!Number.isFinite(p.l)&&!Number.isFinite(p.r))return 'все x';if(!Number.isFinite(p.l))return 'x '+(p.rc?'≤':'<')+' '+F(p.r);if(!Number.isFinite(p.r))return 'x '+(p.lc?'≥':'>')+' '+F(p.l);return F(p.l)+' '+(p.lc?'≤':'<')+' x '+(p.rc?'≤':'<')+' '+F(p.r);}
function roots(a,b,c){if(Math.abs(a)<1e-13)return Math.abs(b)<1e-13?[]:[-c/b];let D=b*b-4*a*c;if(D< -1e-10)return [];if(Math.abs(D)<1e-10)return [-b/(2*a)];const s=Math.sqrt(D);return [(-b-s)/(2*a),(-b+s)/(2*a)];}
function build(q){
 let id=q.id, t=q.tokens.slice(1), s=flat(q.tokens), parts=[],holes=[],notes=[],mode=id>=102&&id<=121||id>=132&&id<=139?'k':'m',target=id<=10||id>=21&&id<=40||id>=61&&id<=80?[2]:id<=18?[1,2]:id<=20?[1]:id<=60?[3]:id<=100?[0]:id<=121?[1]:id<=139?[0]:id<=149?[4]:[1];
 if(id<=40){for(const [f,d] of t[0].piecewise){const cond=flat(d).replace('при','');let l=-Infinity,r=Infinity,lc=false,rc=false;let m=cond.match(/^(-?[\d.]+)(≤|<)x(≤|<)(-?[\d.]+)$/);if(m){l=+m[1];r=+m[4];lc=m[2]==='≤';rc=m[3]==='≤';}else{m=cond.match(/^x([<>≤≥])(-?[\d.]+)$/);if(!m)throw Error(cond);if('>≥'.includes(m[1])){l=+m[2];lc=m[1]==='≥';}else{r=+m[2];rc=m[1]==='≤';}}const rec=f.find(v=>v.num);parts.push(rec?R((f[0]==='-'?-1:1)*Number(flat(rec.num)),0,l,r,lc,rc):P(poly(flat(f)),l,r,lc,rc));}
 notes.push('Строим каждую часть только на указанном промежутке. Граничную точку включаем при знаке ≤ или ≥; при строгом неравенстве она выколота.');
 }else if(id<=60){
 const m=s.match(/([+-]?\d*(?:\.\d+)?)\|([^|]+)\|/), a=m[1]===''||m[1]==='+'?1:m[1]==='-'?-1:+m[1],v=poly(m[2]),base=poly(s.replace(m[0],'')),h=-v[0]/v[1];
 parts=[P(base.map((x,i)=>x-a*v[i]),-Infinity,h,false,false),P(base.map((x,i)=>x+a*v[i]),h,Infinity,true,false)];notes.push('Раскрываем модуль: |'+expr(v)+'| = −('+expr(v)+') при x < '+F(h)+' и '+expr(v)+' при x ≥ '+F(h)+'.'); 
 }else if(id<=80){let b,d;if(id<=70){const m=s.match(/\|x\|·\(x([+-][\d]+)\)([+-]\d+)x/);b=+m[1];d=+m[2];}else{const m=s.match(/x\|x\|([+-]\d*)\|x\|([+-]\d+)x/);b=m[1]==='+'?1:m[1]==='-'?-1:+m[1];d=+m[2];}notes.push('Раскрываем модуль: |x| = −x при x < 0 и |x| = x при x ≥ 0. Раскрываем скобки и приводим подобные слагаемые.');parts=[P([0,d-b,-1],-Infinity,0,false,false),P([0,d+b,1],0,Infinity,true,false)];
 }else if(id<=100){const f=t[0],den=poly(flat(f.den)),h=-den[0]/den[1],a=poly(flat(f.num).match(/^\((.*?)\)/)[1])[2]/den[1];holes=[h];notes.push('ОДЗ: x ≠ '+F(h)+'. Выносим x и общий множитель ('+expr(den)+') в числителе, сокращаем дробь: y = '+(a===1?'':F(a)+'·')+'x|x|. Исключённое значение сохраняем. Раскрываем |x| при x < 0 и x ≥ 0.');parts=[P([0,0,-a],-Infinity,0,false,false),P([0,0,a],0,Infinity,true,false)];
 }else if(id<=111){const f=t[0],den=poly(flat(f.den)),h=-den[0]/den[1],p=poly(flat(f.num).match(/^\((.*?)\)/)[1]).map(v=>v/den[1]);holes=[h];notes.push('ОДЗ: x ≠ '+F(h)+'. Знаменатель равен противоположному множителю числителя. Сокращаем дробь, сохраняя знак минус: y = '+expr(p)+'.');notes.push('Для пересечений с y = kx получаем уравнение '+expr(p.map(v=>-v))+' + kx = 0. Ровно один корень возможен при D = k² − '+F(-4*p[0])+' = 0 или при исключении одного из двух корней из ОДЗ.');parts=[P(p)];
 }else if(id<=121){const f=t[0],den=poly(flat(f.num)),h=-den[0]/den[1];holes=[h];parts=[R(1,0,-Infinity,0),R(1,0,0,Infinity)];notes.push('Разложим знаменатель: x·('+expr(den)+'). ОДЗ: x ≠ 0, x ≠ '+F(h)+'. Сокращаем общий множитель: y = 1/x.');notes.push('Из 1/x = kx следует kx² = 1. При k ≤ 0 решений нет, при k > 0 обычно два корня. Ровно один останется, когда один корень равен '+F(h)+': k = 1/('+F(h)+')² = '+F(1/(h*h))+'.');
 }else if(id<=131){const f=t.find(v=>v.num),h=-poly(flat(f.num))[0],b=parseFloat(t[0]);holes=[h];parts=[R(-1,b,-Infinity,0),R(-1,b,0,Infinity)];notes.push('Раскладываем знаменатель: x·('+flat(f.num)+'). ОДЗ: x ≠ 0, x ≠ '+F(h)+'. После сокращения y = '+label(parts[0])+'.');notes.push('Горизонтальная асимптота y = '+F(b)+' не пересекает график. Ещё одна прямая проходит только через выколотую точку: y = '+F(b-1/h)+'.');
 }else if(id<=139){const f=t[0],a=Number(flat(f.num).split('|')[0]||1),h=1/a;holes=[-h,h];parts=[R(1,0,-Infinity,0),R(-1,0,0,Infinity)];notes.push('Используем x² = |x|². Знаменатель: |x|·(1 − '+F(a)+'|x|). ОДЗ: x ≠ 0, x ≠ ±'+F(h)+'. Сокращаем множитель, учитывая противоположные знаки: y = −1/|x|.');notes.push('При k = 0 пересечений нет. При k > 0 корень лежит слева, при k < 0 — справа. Он исчезает, когда x = ±'+F(h)+', то есть k = ±'+F(a*a)+'.');
 }else if(id<=149){const c=poly(s.replace(/\|/g,'')),[l,r]=roots(c[2],c[1],c[0]).sort((a,b)=>a-b);parts=[P(c,-Infinity,l,false,false),P(c.map(v=>-v),l,r,true,true),P(c,r,Infinity,false,false)];notes.push('Найдём нули подмодульного выражения: '+expr(c)+' = 0; x₁ = '+F(l)+', x₂ = '+F(r)+'. Часть параболы ниже Ox отражаем относительно оси Ox.');notes.push('Вершина отражённой части имеет ординату '+F(value(parts[1],-c[1]/(2*c[2])))+'. Горизонтальная прямая между уровнем 0 и этой вершиной пересекает график в четырёх точках.');
 }else{const a=Number(flat(t.filter(v=>v.num)[1].den));parts=[R(a,0,-Infinity,-a,false,false),P([0,1/a,0],-a,0,true,false),R(a,0,0,a,false,false),P([0,1/a,0],a,Infinity,true,false)];notes.push('ОДЗ: x ≠ 0. Используем равенство (|u−v|+u+v)/2 = max(u,v), где u = x/'+F(a)+', v = '+F(a)+'/x. Приравниваем выражения: x² = '+F(a*a)+', x = ±'+F(a)+'. На каждом промежутке выбираем большее выражение.');notes.push('Две ветви встречаются в точках ('+F(-a)+'; −1) и ('+F(a)+'; 1). Только на уровнях ±1 горизонтальная прямая имеет ровно одну общую точку.');}
 // Split at removable holes so curves never bridge a missing point.
 for(const h of holes){parts=parts.flatMap(p=>inside(p,h)?[{...p,r:h,rc:false},{...p,l:h,lc:false}]:[p]);}
 const points=param=>uniq(parts.flatMap(p=>{let xs=p.c?roots(p.c[2],p.c[1]-(mode==='k'?param:0),p.c[0]-(mode==='m'?param:0)):roots(mode==='k'?param:0,(mode==='m'?param:0)-p.b,-p.a);return xs.filter(x=>inside(p,x)&&!holes.some(h=>near(h,x))&&(p.c||!near(x,0)));})).map(x=>[x,mode==='k'?param*x:param]);
 let marks=[],levels=[];
 for(const p of parts){for(const [x,closed] of [[p.l,p.lc],[p.r,p.rc]])if(Number.isFinite(x)&&Number.isFinite(value(p,x))){let y=value(p,x);marks.push({x,y,closed});if(mode==='m')levels.push(y);else if(x!==0)levels.push(y/x);}
 if(p.c&&p.c[2]){const x=-p.c[1]/(2*p.c[2]);if(inside(p,x)){marks.push({x,y:value(p,x),closed:true,vertex:true});if(mode==='m')levels.push(value(p,x));}if(mode==='k'&&p.c[0]/p.c[2]>0){let a=Math.sqrt(p.c[0]/p.c[2]);for(const x of [-a,a])if(inside(p,x)||holes.some(h=>near(x,h)))levels.push(value(p,x)/x);}}
 if(!p.c)levels.push(mode==='m'?p.b:0);}
 levels=uniq(levels);const span=Math.max(1,...levels.map(Math.abs)),sample=(a,b)=>!Number.isFinite(a)?b-span-1:!Number.isFinite(b)?a+span+1:(a+b)/2;
 const cells=[];for(let i=0;i<=levels.length;i++){let a=levels[i-1]??-Infinity,b=levels[i]??Infinity;cells.push({a,b,point:false,n:points(sample(a,b)).length});if(i<levels.length)cells.push({a:b,b,point:true,n:points(b).length});}
 const good=cells.filter(c=>target.includes(c.n)),groups=[];for(const c of cells){if(!target.includes(c.n))continue;let g=groups.at(-1),idx=cells.indexOf(c);if(g&&g.end===idx-1){g.b=c.b;g.rc=c.point;g.end=idx;}else groups.push({a:c.a,b:c.b,lc:c.point,rc:c.point,end:idx});}
 const bound=x=>Number.isFinite(x)?F(x):x<0?'−∞':'+∞',fmt=g=>g.a===g.b?'{'+F(g.a)+'}':(g.lc?'[':'(')+bound(g.a)+'; '+bound(g.b)+(g.rc?']':')');
 const answer=id>=140&&id<=149?String(Math.max(...cells.map(c=>c.n))):groups.every(g=>g.a===g.b)?groups.map(g=>F(g.a)).join('; '):groups.map(fmt).join(' ∪ ');
 const start=good.length?(good.find(c=>c.point)?.a??sample(good[0].a,good[0].b)):0;
 return {id,parts,holes,notes,mode,target,marks,levels,cells,answer,points,start,fmt,sample};
}
if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
const by=id=>document.getElementById(id),labelNode=by('label22'),answerBtn=by('showAnswer22'),reveal=by('revealAnswer22');
if(!labelNode||!answerBtn||by('task22-help'))return;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
const sv=(tag,attrs,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!==undefined)e.textContent=txt;return e;};
const actions=el('div','task22-actions'),btn=el('button','secondary','Показать решение'),panel=el('section','task6-solution task22-solution'),root=el('section','task6-help');
root.id='task22-help';panel.id='task22-solution';btn.id='showSolution22';btn.type='button';btn.setAttribute('aria-controls',panel.id);answerBtn.before(actions);actions.append(answerBtn,btn);reveal.after(root);root.append(panel);
function toggle(open){panel.hidden=!open;btn.textContent=open?'Скрыть решение':'Показать решение';btn.setAttribute('aria-expanded',String(open));}
btn.onclick=()=>toggle(panel.hidden);
function table(headers,rows){const t=el('table','task22-table'),head=el('thead'),hr=el('tr');headers.forEach(x=>{const c=el('th','',x);c.scope='col';hr.append(c);});head.append(hr);t.append(head);const body=el('tbody');rows.forEach(row=>{const tr=el('tr');row.forEach((v,i)=>{const c=el(i===0?'th':'td','',v);if(!i)c.scope='row';tr.append(c);});body.append(tr);});t.append(body);return t;}
function graph(s){
 const wrap=el('section','task22-graph'),head=el('div','task22-graph-head'),hide=el('button','secondary','Скрыть график'),body=el('div','task22-graph-body');hide.type='button';body.id='task22-graph-body';hide.setAttribute('aria-controls',body.id);hide.setAttribute('aria-expanded','true');head.append(el('strong','','График функции'),hide);wrap.append(head,body);hide.onclick=()=>{body.hidden=!body.hidden;hide.textContent=body.hidden?'Показать график':'Скрыть график';hide.setAttribute('aria-expanded',String(!body.hidden));};
 const svg=sv('svg',{viewBox:'0 0 480 420',class:'task22-plot',role:'img','aria-label':'Координатная сетка с графиком и подвижной прямой','data-task':s.id});
 const legend=el('div','task22-legend');legend.append(el('span','task22-curve-key','График функции'),el('span','task22-line-key',s.mode==='m'?'Прямая y = m':'Прямая y = kx'),el('span','task22-dot-key','Пересечения'));
 const control=el('div','task22-control'),status=el('div','task22-status'),current=el('strong','task22-current'),count=el('span','task22-count'),input=el('input','task22-slider'),special=el('div','task22-special'),zoom=el('div','task22-zoom'),zoomIn=el('button','secondary','+'),zoomOut=el('button','secondary','−'),zoomReset=el('button','secondary','Автомасштаб');
 status.append(current,count);input.type='range';input.setAttribute('aria-label',s.mode==='m'?'Положение горизонтальной прямой m':'Наклон прямой k');count.setAttribute('aria-live','polite');zoomIn.type=zoomOut.type=zoomReset.type='button';zoomIn.setAttribute('aria-label','Увеличить график');zoomOut.setAttribute('aria-label','Уменьшить график');zoom.append(zoomOut,zoomIn,zoomReset);control.append(status,input,special);body.append(svg,legend,zoom,control);
 const min=Math.min(0,...s.levels),max=Math.max(0,...s.levels),margin=Math.max((max-min)*.22,Math.max(Math.abs(min),Math.abs(max))*.1,.5),rawStep=(max-min+2*margin)/300,stepPow=10**Math.floor(Math.log10(rawStep)),sliderStep=[1,2,5,10].map(v=>v*stepPow).find(v=>v>=rawStep),lo=Math.floor((min-margin)/sliderStep)*sliderStep,hi=Math.ceil((max+margin)/sliderStep)*sliderStep;
 input.min=lo;input.max=hi;input.step=sliderStep;let param=s.start,zoomFactor=1,fitScale;
 const visibleMarks=s.marks.filter(m=>Number.isFinite(m.x)&&Number.isFinite(m.y));let ax=[0,-2,2,...visibleMarks.map(m=>m.x)],ay=[0,-2,2,...visibleMarks.map(m=>m.y)];for(const p of s.parts)if(p.c&&p.c[2]){const x=-p.c[1]/(2*p.c[2]);if(inside(p,x)){ax.push(x);ay.push(value(p,x));}}
 const xMin=Math.min(...ax),xMax=Math.max(...ax),yMin=Math.min(...ay),yMax=Math.max(...ay),cx=(xMin+xMax)/2,cy=(yMin+yMax)/2,base=Math.max((xMax-xMin+3)/440,(yMax-yMin+3)/380,0.015);
 function draw(){
  const intersections=s.points(param), W=480,H=420,L=24,T=14,Rt=462,B=396;
  const auto=Math.max(base,...intersections.map(([x,y])=>Math.max(Math.abs(x-cx)/195,Math.abs(y-cy)/168)),s.mode==='m'?Math.abs(param-cy)/168:0);
  // A finite plotting window; actual count is analytic, including points beyond a manually zoomed view.
  if(fitScale===undefined)fitScale=auto;const scale=fitScale*zoomFactor,x0=cx-(Rt-L)*scale/2,x1=cx+(Rt-L)*scale/2,y0=cy-(B-T)*scale/2,y1=cy+(B-T)*scale/2,X=x=>L+(x-x0)/scale,Y=y=>B-(y-y0)/scale;
  const step0=scale*30,pow=10**Math.floor(Math.log10(step0)),step=[1,2,2.5,5,10].map(v=>v*pow).find(v=>v>=step0)||10*pow,fmt=x=>N(Math.abs(x)<step*1e-8?0:x);
  svg.replaceChildren();let defs=sv('defs',{}),clip=sv('clipPath',{id:'task22-clip'});clip.append(sv('rect',{x:L,y:T,width:Rt-L,height:B-T}));defs.append(clip);svg.append(defs);
  svg.append(sv('rect',{x:L,y:T,width:Rt-L,height:B-T,fill:'var(--task22-bg)',stroke:'var(--task22-grid)'}));
  const line=(parent,x1,y1,x2,y2,stroke,w=1,dash)=>parent.append(sv('line',{x1,y1,x2,y2,stroke,'stroke-width':w,...(dash?{'stroke-dasharray':dash}:{})}));
  const text=(x,y,t,anchor='middle')=>svg.append(sv('text',{x,y,fill:'currentColor','font-size':12,'font-family':'system-ui, sans-serif','text-anchor':anchor},t));
  let gx=Math.min(Rt-3,Math.max(L+3,X(0))),gy=Math.min(B-4,Math.max(T+12,Y(0)));
  for(let i=Math.ceil(x0/step);i<=Math.floor(x1/step);i++){let x=i*step;line(svg,X(x),T,X(x),B,'var(--task22-grid)');if(i!==0)text(X(x),Math.min(B+14,gy+15),fmt(x));}
  for(let i=Math.ceil(y0/step);i<=Math.floor(y1/step);i++){let y=i*step;line(svg,L,Y(y),Rt,Y(y),'var(--task22-grid)');if(i!==0)text(gx>Rt-38?gx-5:gx+5,Y(y)-4,fmt(y),gx>Rt-38?'end':'start');}
  if(x0<=0&&x1>=0){line(svg,X(0),T,X(0),B,'currentColor',1.45);svg.append(sv('path',{d:'M'+(X(0)-4)+' '+(T+7)+' L'+X(0)+' '+T+' L'+(X(0)+4)+' '+(T+7),fill:'none',stroke:'currentColor'}));text(X(0)+10,T+10,'y');}
  if(y0<=0&&y1>=0){line(svg,L,Y(0),Rt,Y(0),'currentColor',1.45);svg.append(sv('path',{d:'M'+(Rt-7)+' '+(Y(0)-4)+' L'+Rt+' '+Y(0)+' L'+(Rt-7)+' '+(Y(0)+4),fill:'none',stroke:'currentColor'}));text(Rt-8,Y(0)-9,'x');}
  if(x0<=0&&x1>=0&&y0<=0&&y1>=0)text(X(0)-7,Y(0)+14,'0');
  const g=sv('g',{'clip-path':'url(#task22-clip)'});svg.append(g);
  for(const p of s.parts){let a=Math.max(x0,p.l),b=Math.min(x1,p.r);if(a>=b)continue;let d='',pen=false;for(let i=0;i<=400;i++){let x=a+(b-a)*i/400,y=value(p,x);if(!Number.isFinite(y)){pen=false;continue;}y=Math.max(y0-4*(y1-y0),Math.min(y1+4*(y1-y0),y));d+=(pen?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2)+' ';pen=true;}g.append(sv('path',{d,fill:'none',stroke:'var(--task22-curve)','stroke-width':2.6,'stroke-linejoin':'round','stroke-linecap':'round'}));}
  line(g,X(x0),Y(s.mode==='m'?param:param*x0),X(x1),Y(s.mode==='m'?param:param*x1),'var(--task22-line)',2,'7 4');
  const markers=visibleMarks.filter(m=>!m.vertex);
  for(const m of markers){if(m.closed||markers.some(n=>n.closed&&near(m.x,n.x)&&near(m.y,n.y)))continue;g.append(sv('circle',{cx:X(m.x),cy:Y(m.y),r:4.7,fill:'var(--task22-bg)',stroke:'var(--task22-curve)','stroke-width':2}));}
  for(const m of markers.filter(m=>m.closed))g.append(sv('circle',{cx:X(m.x),cy:Y(m.y),r:3.3,fill:'var(--task22-curve)'}));
  for(const [x,y] of intersections)g.append(sv('circle',{cx:X(x),cy:Y(y),r:4.8,fill:'var(--task22-dot)',stroke:'var(--task22-bg)','stroke-width':1.4}));
  const exact=s.levels.some(v=>near(v,param));current.textContent=s.mode+' = '+(exact?F(param):N(param));const outside=intersections.filter(([x,y])=>x<x0||x>x1||y<y0||y>y1).length;count.textContent='Общих точек: '+intersections.length+(outside?' ('+outside+' вне области рисунка)':'');count.dataset.match=String(s.target.includes(intersections.length));count.dataset.count=intersections.length;input.value=String(param);input.setAttribute('aria-valuetext',exact?F(param):N(param));for(const b of special.querySelectorAll('button'))b.setAttribute('aria-pressed',String(near(+b.dataset.level,param)));
 }
 input.addEventListener('input',()=>{param=+input.value;draw();});
 for(const v of uniq([0,...s.levels,...(s.id>=140&&s.id<=149?[s.start]:[])])){const b=el('button','secondary',s.mode+' = '+F(v));b.type='button';b.dataset.level=v;b.onclick=()=>{param=v;draw();};special.append(b);}
 zoomIn.onclick=()=>{zoomFactor=Math.max(.2,zoomFactor/1.35);draw();};zoomOut.onclick=()=>{zoomFactor=Math.min(6,zoomFactor*1.35);draw();};zoomReset.onclick=()=>{zoomFactor=1;fitScale=undefined;draw();};draw();return wrap;
}
function reset(){toggle(false);panel.replaceChildren();root.hidden=btn.hidden=true;if(typeof sequence22==='undefined')return;const q=sequence22[index22];if(!q)return;try{
 const s=build(q);panel.append(el('h3','','Решение'),el('h4','','1. Преобразуем функцию'));for(const n of s.notes.slice(0,1))panel.append(el('p','task22-note',n));
 const formulas=el('div','task22-formulas');for(const p of s.parts){const row=el('div','task22-formula'),formula=el('strong');const tokens=['y','='];if(p.c){tokens.push(...answerTokens22(label(p)).flatMap((v,i,a)=>v==='²'?[]:v==='x'&&a[i+1]==='²'?[{base:['x'],sup:['2']}]:[v]));}else{if(p.b)tokens.push(F(p.b),p.a<0?'−':'+');else if(p.a<0)tokens.push('−');tokens.push({num:answerTokens22(F(Math.abs(p.a))),den:['x']});}const math=renderMath8(tokens);math.setAttribute('display','inline');formula.append(math);row.append(formula,el('span','',domain(p)));formulas.append(row);}panel.append(formulas);
 if(s.holes.length){const holes=s.holes.map(x=>{const p=s.parts.find(p=>near(x,p.l)||near(x,p.r));return '('+F(x)+'; '+F(value(p,x))+')';});panel.append(el('p','task22-note','Выколотые точки: '+holes.join(', ')+'. Они не принадлежат графику.'));}
 const vertices=s.marks.filter(m=>m.vertex);if(vertices.length)panel.append(el('p','task22-note','Вершины парабол: '+vertices.map(m=>'('+F(m.x)+'; '+F(m.y)+')').join(', ')+'.'));
 panel.append(el('h4','','2. Построим график по точкам'));
 // Each original formula has a small table of valid points, including a vertex when available.
 const rows=[];for(const p of s.parts){const candidates=uniq([...(p.c&&p.c[2]?[-p.c[1]/(2*p.c[2])]:[]),...(Number.isFinite(p.l)?[p.l,p.l+.5,p.l+1,p.l+2]:[]),...(Number.isFinite(p.r)?[p.r,p.r-.5,p.r-1,p.r-2]:[]),-3,-2,-1,-.5,0,.5,1,2,3]).filter(x=>inside(p,x)&&(p.c||x!==0)&&!s.holes.some(h=>near(h,x)));let mid=(Number.isFinite(p.l)&&Number.isFinite(p.r))?(p.l+p.r)/2:Number.isFinite(p.l)?p.l+1:Number.isFinite(p.r)?p.r-1:0;const picks=candidates.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid)).slice(0,3).sort((a,b)=>a-b);for(const x of picks)rows.push([F(x),F(value(p,x))]);}if(rows.length)panel.append(table(['x','y'],rows));
 panel.append(graph(s),el('h4','','3. Ответим на дополнительный вопрос'));for(const n of s.notes.slice(1))panel.append(el('p','task22-note',n));
 panel.append(el('p','task22-note',s.mode==='m'?'Перемещаем прямую y = m параллельно оси Ox. Число общих точек меняется на следующих уровнях.':'Меняем наклон прямой y = kx. Учитываем касания и выколотые точки.'));
 panel.append(table([s.mode==='m'?'Значения m':'Значения k','Общих точек'],s.cells.map(c=>[c.point?F(c.a):s.fmt({...c,lc:false,rc:false}),String(c.n)])));
 const final=el('div','task6-final task22-final');final.append(el('strong','','Ответ:'),el('span','',s.answer+(q.id>=140&&q.id<=149?' точки.':'')));panel.append(final);root.hidden=btn.hidden=false;
 }catch(e){console.warn('Task 22 solution unavailable',q.id,e.message);}}
new MutationObserver(reset).observe(labelNode,{childList:true,characterData:true,subtree:true});reset();
})();
