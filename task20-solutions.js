"use strict";
(()=>{
 const flat=t=>t.map(v=>typeof v==='string'?v:v.base?flat(v.base)+({'2':'²','3':'³','4':'⁴'}[flat(v.sup)]):v.rad?'√'+flat(v.rad):v.num?'('+flat(v.num)+')/('+flat(v.den)+')':v.system?v.system.map(flat).join(';'): '').join('');
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1;
 const frac=(a,b=1)=>{if(!b)throw Error('Zero denominator');if(b<0){a=-a;b=-b;}const g=gcd(a,b);a/=g;b/=g;return b===1?String(a):`${a}/${b}`;};
 const cp=(n,s)=>n===0?'':(n<0?'-':'+')+(Math.abs(n)===1&&s?'':Math.abs(n))+s;
 const poly=(a,b,c,v='x')=>(cp(a,v+'²')+cp(b,v)+cp(c,'')).replace(/^\+/,'')||'0';
 const lin=(a,b,v='x')=>(cp(a,v)+cp(b,'')).replace(/^\+/,'')||'0';
 const shift=(n,v='x')=>lin(1,-n,v),factor=(n,v='x')=>'('+shift(n,v)+')';
 const parsePoly=(s,v='x')=>{let a=0,b=0,c=0;for(const term of s.match(/[+-]?[^+-]+/g)||[]){let sign=term[0]==='-'?-1:1,t=term.replace(/^[+-]/,'');if(t.endsWith(v+'²'))a+=sign*Number(t.slice(0,-2)||1);else if(t.endsWith(v))b+=sign*Number(t.slice(0,-1)||1);else c+=sign*Number(t);}if(![a,b,c].every(Number.isFinite))throw Error('Bad polynomial '+s);return [a,b,c];};
 const parseLinearAB=s=>{let a=0,b=0,c=0;for(const term of s.match(/[+-]?[^+-]+/g)||[]){let k=term[0]==='-'?-1:1,t=term.replace(/^[+-]/,'');if(t.endsWith('a'))a+=k*Number(t.slice(0,-1)||1);else if(t.endsWith('b'))b+=k*Number(t.slice(0,-1)||1);else c+=k*Number(t);}return [a,b,c];};
 const ab=(a,b,c)=>(cp(a,'a')+cp(b,'b')+cp(c,'')).replace(/^\+/,'')||'0';
 const value=s=>{s=String(s).replace(/−/g,'-');let m=s.match(/^([+-]?\d+)?([+-]?)√(\d+)$/);if(m)return Number(m[1]||0)+(m[2]==='-'?-1:1)*Math.sqrt(+m[3]);if(s.startsWith('-√'))return -Math.sqrt(+s.slice(2));if(s.includes('/')){let[a,b]=s.split('/').map(Number);return a/b;}return Number(s);};
 const ordered=a=>[...new Set(a)].sort((a,b)=>value(a)-value(b));
 const radical=(n)=>Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):'√'+n;
 const radPair=(c,n)=>{let r=radical(n);return r.startsWith('√')?[`${c||''}-${r}`,`${c?c+'+':''}${r}`]:[String(c-Number(r)),String(c+Number(r))];};
 const roots=(a,b,c)=>{const d=b*b-4*a*c;if(d<0)return [];let r=Math.sqrt(d);if(!Number.isInteger(r))throw Error('Unexpected nonrational polynomial roots '+[a,b,c]);return ordered([frac(-b-r,2*a),frac(-b+r,2*a)]);};
 const asRoots=a=>ordered(a).join('; ');
 const points=(a,b)=>a.map((x,i)=>({text:String(x),v:value(x),num:b?.[i]?.num??1,den:b?.[i]?.den??0}));
 const clean=s=>s.replace(/-/g,'−');
 function build(q){
  const {id,tokens}=q,s=flat(tokens),blocks=[];let answer;
  const note=text=>blocks.push({type:'note',text});
  const math=(...rows)=>rows.forEach(text=>blocks.push({type:'math',text:String(text)}));
  const original=()=>blocks.push({type:'tokens',tokens});
  const dom=(...rows)=>{note('ОДЗ:');math(...new Set(rows));};
  const rootRows=(rr,v='x')=>rr.forEach((r,i)=>math(`${v}${rr.length>1?'₁₂₃'[i]:''}=${r}`));
  function solveQuadratic(a,b,c,v='x',print=true){
   const rr=roots(a,b,c);if(print)math(poly(a,b,c,v)+'=0');
   if(a===1&&rr.every(r=>!r.includes('/'))&&rr.length===2){math(rr.map(r=>factor(+r,v)).join('')+'=0');note('Хотя бы один из множителей равен нулю:');rr.forEach(r=>math(shift(+r,v)+'=0'));note('Получаем корни:');rootRows(rr,v);}
   else{const D=b*b-4*a*c;math(`a=${a}`,`b=${b}`,`c=${c}`,'D=b²-4ac',`D=(${b})²-4·(${a})·(${c})`, `D=${D}`);if(rr.length){math(`${v}=(-b±√D)/(2a)`,`${v}=(${-b}±√${D})/(2·${a})`);rootRows(rr,v);}else note('D < 0, действительных корней нет.');}
   return rr;
  }
  function factorQuadratic(a,b,c,v='x'){
   const rr=roots(a,b,c);if(rr.length===1){const r=Number(rr[0]);if(!Number.isFinite(r))throw Error('noninteger repeated root');return (a===1?'':String(a))+factor(r,v)+'²';}
   if(rr.length!==2||rr.some(t=>t.includes('/')))throw Error('Unexpected factorization');return (a===1?'':String(a))+rr.map(r=>factor(+r,v)).join('');
  }
  function factorSteps(a,b,c){const rr=roots(a,b,c);math(poly(a,b,c)+'=0');if(a===1&&rr.length===2){math(rr.map(r=>factor(+r)).join('')+'=0');rootRows(rr);}else if(rr.length===1){math(factorQuadratic(a,b,c)+'=0',shift(+rr[0])+'=0',`x=${rr[0]}`);}else solveQuadratic(a,b,c,'x',false);return rr;}
  function interval(ps,leading,rel){
   const map=new Map();for(const p of ps){const old=map.get(p.v);if(old){old.num+=p.num;old.den+=p.den;}else map.set(p.v,{...p});}
   const p=[...map.values()].sort((a,b)=>a.v-b.v),strict=rel==='<'||rel==='>',want=rel.includes('≥')||rel==='>'?1:-1;
   const signs=Array(p.length+1);signs[p.length]=Math.sign(leading);for(let i=p.length-1;i>=0;i--)signs[i]=signs[i+1]*((p[i].num+p[i].den)%2?-1:1);
   const selected=signs.map(v=>v===want),closed=p.map(r=>!strict&&r.num>0&&r.den===0),bounds=[{text:'-∞',v:-Infinity},...p,{text:'+∞',v:Infinity}],sets=[];
   // Join neighboring selected intervals only when their shared endpoint is included.
   for(let i=0;i<selected.length;i++)if(selected[i]){const l=bounds[i],r=bounds[i+1],lc=i>0&&closed[i-1],rc=i<p.length&&closed[i],last=sets.at(-1);if(last&&last.r.v===l.v&&lc){last.r=r;last.rc=rc;}else sets.push({l,r,lc,rc});}
   for(let i=0;i<p.length;i++)if(closed[i]&&!selected[i]&&!selected[i+1])sets.push({l:p[i],r:p[i],lc:true,rc:true});
   sets.sort((a,b)=>a.l.v-b.l.v);answer=sets.map(t=>t.l.v===t.r.v?`{${t.l.text}}`:`${t.lc?'[':'('}${t.l.text}; ${t.r.text}${t.rc?']':')'}`).join(' ∪ ');
   if(p.some(r=>r.den))note('Точки, в которых знаменатель равен нулю, выколоты.');
   if(p.some(r=>(r.num+r.den)%2===0))note('При переходе через точку чётной кратности знак не меняется.');
   note('Решим методом интервалов.');blocks.push({type:'line',points:p,signs,selected,closed,answer,id});
   const clauses=sets.map(t=>t.l.v===t.r.v?'x='+t.l.text:t.l.v===-Infinity?'x'+(t.rc?'≤':'<')+t.r.text:t.r.v===Infinity?'x'+(t.lc?'≥':'>')+t.l.text:`${t.l.text}${t.lc?'≤':'<'}x${t.rc?'≤':'<'}${t.r.text}`);
   note('Получаем:');math(...clauses);
  }
  if(id<=15){
   const den=flat(tokens[0].den),rel=tokens[1][0],pole=[];let p;
   if(den.startsWith('(')){const m=den.match(/^\(x([+-]\d+)\)²-(\d+)$/),c=-Number(m[1]),n=Number(m[2]);p=radPair(c,n);dom(den+'≠0');note('Найдём нули знаменателя:');math(den+'=0',factor(c)+'²='+n,shift(c)+'=±'+radical(n));rootRows(p);}
   else {const [a,b,c]=parsePoly(den);dom(den+'≠0');note('Найдём нули знаменателя:');p=solveQuadratic(a,b,c);math(`(${flat(tokens[0].num)})/(${factorQuadratic(a,b,c)})${tokens[1]}`);}
   note('Числитель отрицателен. Знак дроби на каждом интервале определяем по знаку знаменателя.');interval(points(p,p.map(()=>({num:0,den:1}))),-1,rel);
  }else if(id<=30){
   const m=s.match(/^\(x-(\d+)\)²<√(\d+)\(x-\d+\)$/),a=+m[1],n=+m[2],f=factor(a),v=`${a}+√${n}`;
   math(`${f}²-√${n}${f}<0`,`${f}(${shift(a)}-√${n})<0`);note('Найдём нули множителей:');math(shift(a)+'=0','x₁='+a,shift(a)+'-√'+n+'=0','x₂='+v);interval(points([String(a),v]),1,'<');
  }else if(id<=53){
   if(s.startsWith('x⁴=')){const m=s.match(/^x⁴=\((.*)\)²$/),u=m[1],[,b,c]=parsePoly(u),p1=poly(1,-b,-c),p2=poly(1,b,c);math(`x⁴-(${u})²=0`,`(${p1})(${p2})=0`);note('Произведение равно нулю, если хотя бы один множитель равен нулю.');note('Первое уравнение:');const r1=solveQuadratic(1,-b,-c);note('Второе уравнение:');const r2=solveQuadratic(1,b,c);answer=asRoots([...r1,...r2]);}
   else{const m=s.match(/^\(x([+-]\d+)\)⁴([+-]\d*)\(x[+-]\d+\)²([+-]\d+)=0$/),c=-Number(m[1]),b=m[2]==='+'?1:m[2]==='-'?-1:+m[2],k=+m[3],f=factor(c);note('Введём замену переменной:');math(`t=${f}²`,'t≥0');const rr=solveQuadratic(1,b,k,'t');const valid=rr.filter(r=>value(r)>=0);for(const r of rr.filter(r=>value(r)<0))note(`t = ${clean(r)} не удовлетворяет условию t ≥ 0.`);note('Выполним обратную замену:');const res=[];for(const r of valid){math(`${f}²=${r}`,`${shift(c)}=±${radical(+r)}`);const pair=radPair(c,+r);rootRows(pair);res.push(...pair);}answer=asRoots(res);}
  }else if(id<=74){
   const m=s.match(/^x³\+(\d+)x²(?:=|\-)(\d*)x[+-](\d+)(?:=0)?$/),a=+m[1],b=Number(m[2]||1),c=+m[3];if(c!==a*b)throw Error('Grouping mismatch');const r=Math.sqrt(b),f=factor(-a);math(`x³+${a}x²${cp(-b,'x')}-${c}=0`,`x²${f}-${b}${f}=0`,`${f}(x²-${b})=0`,`${f}${factor(r)}${factor(-r)}=0`);note('Приравняем каждый множитель к нулю:');const rr=ordered([String(-a),String(-r),String(r)]);rr.forEach(t=>math(shift(+t)+'=0'));rootRows(rr);answer=asRoots(rr);
  }else if(id<=86){
   // Radical content is represented as its original token, not interpreted as an ordinary subtraction.
   const [,b]=parsePoly(tokens[0].base?flat(tokens.slice(0,2)).replace(/\+$/,''):s.split('+√')[0]);const a=Number(flat(tokens.find(t=>t.rad).rad).split('-')[0]),k=Number(tokens.at(-1).replace('+',''));
   dom(`${a}-x≥0`,`x≤${a}`);note('Вычтем одинаковые корни из обеих частей уравнения:');math(`${poly(1,b,0)}=${k}`);const rr=solveQuadratic(1,b,-k);const valid=rr.filter(r=>value(r)<=a);for(const r of rr.filter(r=>value(r)>a))note(`Корень ${clean(r)} не удовлетворяет ОДЗ.`);answer=asRoots(valid);
  }else if(id<=98){
   const m=s.match(/^(x|\(x-\d+\))\(x²\+(\d+)x\+(\d+)\)=(\d+)\(x\+(\d+)\)$/),u=m[1]==='x'?0:-Number(m[1].slice(3,-1)),a=+m[5],k=+m[4];if(+m[2]!==2*a||+m[3]!==a*a)throw Error('Square mismatch');const f=factor(-a),left=u?factor(-u):'x',b=a+u,c=u*a-k,rr=roots(1,b,c);math(`${left}${f}²=${k}${f}`,`${left}${f}²-${k}${f}=0`,`${f}(${left}${f}-${k})=0`,`${f}(${poly(1,b,c)})=0`,f+factorQuadratic(1,b,c)+'=0');note('Найдём нули всех множителей:');const all=ordered([String(-a),...rr]);all.forEach(r=>math(shift(+r)+'=0'));rootRows(all);answer=asRoots(all);
  }else if(id<=131){
   const [e1,e2]=tokens[0].system.map(flat);
   if(/\+y=\d+$/.test(e1)&&/-y=\d+$/.test(e2)){const m=e1.match(/^(\d*)x²\+y=(\d+)$/),n=e2.match(/^(\d*)x²-y=(\d+)$/),a=+(m[1]||1),c=+m[2],b=+(n[1]||1),d=+n[2],z=(c+d)/(a+b),r=Math.sqrt(z),y=c-a*z;note('Сложим уравнения системы:');math(`${a+b}x²=${c+d}`,`x²=${z}`,`x₁=-${r}`,`x₂=${r}`);note('Из первого уравнения выразим y:');math(`y=${c}-${a===1?'':a}x²`,`y=${c}-${a}·${z}`,`y=${y}`);answer=`(-${r}; ${y}); (${r}; ${y})`;}
   else if(e2.endsWith('x')){const m=e1.match(/^(\d*)x²\+(\d*)y²=(\d+)$/),n=e2.match(/^(\d*)x²\+(\d*)y²=(\d+)x$/),a=+(m[1]||1),b=+(m[2]||1),c=+m[3],k=+(n[1]||1)/a;note(`Умножим первое уравнение на ${k}.`);math(`${lin(a*k,0,'x²')}+${lin(b*k,0,'y²')}=${k*c}`);note('Левые части уравнений равны, значит:');math(`${k*c}=${c}x`,`x=${k}`);note('Подставим x в первое уравнение:');const z=(c-a*k*k)/b;math(`${a}·${k}²+${b}y²=${c}`,`${b}y²=${c-a*k*k}`,`y²=${z}`,`y₁=-${radical(z)}`,`y₂=${radical(z)}`);answer=`(${k}; -${radical(z)}); (${k}; ${radical(z)})`;}
   else{const m=e1.match(/^(\d*)x²-(\d*)x=y$/),n=e2.match(/^(\d*)x-(\d+)=y$/),a=+(m[1]||1),b=+(m[2]||1),c=+(n[1]||1),d=+n[2];note('Приравняем выражения для y:');math(`${poly(a,-b,0)}=${lin(c,-d)}`);const rr=solveQuadratic(a,-b-c,d);note('Подставим каждый корень во второе уравнение:');const pairs=[];rr.forEach((r,i)=>{const [num,den=1]=r.split('/').map(Number),y=frac(c*num-d*den,den);math(`x${'₁₂'[i]}=${r}`,`y${'₁₂'[i]}=${c}·(${r})-${d}`,`y${'₁₂'[i]}=${y}`);pairs.push(`(${r}; ${y})`);});answer=pairs.join('; ');}
  }else if(id<=143){
   const [p1,p2]=tokens.filter(t=>t.base).map(t=>flat(t.base).slice(1,-1)),[a,b,c]=parsePoly(p1),[d,e,f]=parsePoly(p2);note('Сумма квадратов равна нулю только тогда, когда каждое слагаемое равно нулю.');blocks.push({type:'system',rows:[p1+'=0',p2+'=0']});note('Решим первое уравнение:');const r1=solveQuadratic(a,b,c);note('Решим второе уравнение:');const r2=solveQuadratic(d,e,f);const rr=r1.filter(x=>r2.includes(x));note('Общий корень системы:');math(...rr.map(r=>'x='+r));answer=asRoots(rr);
  }else if(id<=155){
   const den=flat(tokens.find(t=>t.num&&flat(t.den).endsWith('²')).den),dt=den==='x²'?'x':den.slice(1,-2),c=dt==='x'?0:-Number(dt.slice(1)),m=s.match(/\)([+-])\((\d+)\)\/\([^)]+\)([+-]\d+)=0$/),b=(m[1]==='-'?-1:1)*+m[2],k=+m[3],f=shift(c);
   dom(`${f}≠0`,`x≠${c}`);note('Введём замену переменной:');math(`t=1/(${f})`,'t≠0');const rr=solveQuadratic(1,b,k,'t');note('Выполним обратную замену:');const res=[];rr.forEach((r,i)=>{const n=Number(r);math(`1/(${f})=${r}`,`${f}=1/(${r})`);const out=frac(c*n+1,n);math(`x${'₁₂'[i]}=${out}`);res.push(out);});note('Оба корня удовлетворяют ОДЗ.');answer=asRoots(res);
  }else if(id<=167){
   const expr=tokens[0],rat=tokens.find(t=>t.num),m=Number(tokens.at(-1).replace('=','')),u=flat(rat.num),v=flat(rat.den),a=parseLinearAB(u),b=parseLinearAB(v),tar=parseLinearAB(expr),co=[m*b[0]-a[0],m*b[1]-a[1]],val=a[2]-m*b[2];if(co[0]!==tar[0]||co[1]!==tar[1])throw Error('Expression mismatch');note('По условию знаменатель отличен от нуля:');math(v+'≠0');note('Умножим обе части равенства на знаменатель:');math(`${u}=${m}(${v})`,`${u}=${ab(...b.map(x=>m*x))}`,`${ab(...co,0)}=${val}`);note('Найдём значение выражения:');math(`${expr}=${lin(0,val)+cp(tar[2],'')}`,`${expr}=${val+tar[2]}`);answer=String(val+tar[2]);
  }else if(id<=173||id>=222){
   const m=s.match(/^\((\d+)-x\)\((.*)\)≥0$/),a=+m[1],[p,b,c]=parsePoly(m[2]),rr=roots(p,b,c);note('Разложим квадратный трёхчлен на множители:');factorSteps(p,b,c);math(`(${a}-x)${factorQuadratic(p,b,c)}≥0`);const other=Number(rr.find(r=>+r!==a));math(`-${factor(a)}²${factor(other)}≥0`);interval([...points(rr),...points([String(a)])],-1,'≥');
  }else if(id<=191){
   const m=s.match(/^\((.*?)\)\((.*?)\)([≤≥])0$/),p=parsePoly(m[1]),r=parsePoly(m[2]);note('Разложим первый квадратный трёхчлен на множители:');const a=factorSteps(...p);note('Разложим второй квадратный трёхчлен на множители:');const b=factorSteps(...r);math(factorQuadratic(...p)+factorQuadratic(...r)+m[3]+'0');interval([...points(a),...points(b)],p[0]*r[0],m[3]);
  }else if(id<=197){
   const k=+flat(tokens[1].num),r=Math.sqrt(k);dom('x≠0');math(`x-${k}/x≤0`,`(x²-${k})/x≤0`,`(${factor(r)}${factor(-r)})/x≤0`);note('Нули числителя:');math(`x₁=-${r}`,`x₂=${r}`);interval([...points([String(-r),String(r)]),...points(['0'],[{num:0,den:1}])],1,'≤');
  }else if(id<=209){
   const n=flat(tokens[0].num),d=flat(tokens[0].den),p=parsePoly(n),pole=-parsePoly(d)[2];dom(`${d}≠0`,`x≠${pole}`);note('Разложим числитель на множители:');const rr=factorSteps(...p);math(`(${factorQuadratic(...p)})/(${d})≤0`);const pts=rr.length===1?points(rr,[{num:2,den:0}]):points(rr);interval([...pts,...points([String(pole)],[{num:0,den:1}])],p[0],'≤');
  }else if(id<=215){
   const d=flat(tokens[2].den),a=-parsePoly(d)[2];dom('x≠0',`x≠${a}`);math(`1/x-1/(${d})≥0`,`(${d}-x)/(x(${d}))≥0`,`(-${a})/(x(${d}))≥0`);interval(points(['0',String(a)],[{num:0,den:1},{num:0,den:1}]),-1,'≥');
  }else if(id<=221){
   const d=flat(tokens[0].den),a=-parsePoly(d)[2];dom(`${d}≠0`,`x≠${a}`);math(`x²/(${d})-x≤0`,`(x²-x(${d}))/(${d})≤0`,`(${a}x)/(${d})≤0`);note('Нуль числителя: x = 0.');interval(points(['0',String(a)],[{num:1,den:0},{num:0,den:1}]),1,'≤');
  }else throw Error('Unknown task '+id);
  if(!answer)throw Error('No answer '+id);return {answer:clean(answer),blocks};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const label=document.getElementById('label20'),reveal=document.getElementById('revealAnswer20'),answerBtn=document.getElementById('showAnswer20');if(!label||!reveal||!answerBtn||document.getElementById('task20-help'))return;
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 const svgEl=(tag,attrs,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!==undefined)e.textContent=txt;return e;};
 const root=el('section','task6-help');root.id='task20-help';root.hidden=true;const controls=el('div','task20-actions'),btn=el('button','secondary','Показать решение'),panel=el('div','task6-solution');panel.id='task20-solution';panel.hidden=true;btn.id='showSolution20';btn.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 answerBtn.before(controls);controls.append(answerBtn,btn);root.append(panel);reveal.after(root);
 function fitPanel(){if(panel.hidden||root.hidden)return;for(const e of panel.querySelectorAll('.task20-equation,.task20-answer-part')){e.style.fontSize='';const w=e.clientWidth,m=e.querySelector('math');if(!w||!m)continue;const size=parseFloat(getComputedStyle(e).fontSize),actual=m.getBoundingClientRect().width;if(actual>w){e.style.fontSize=Math.max(12.5,size*(w-2)/actual)+'px';if(e.scrollWidth>w+1)e.style.fontSize=Math.max(12.5,parseFloat(e.style.fontSize)*(w-2)/e.scrollWidth)+'px';}}}
 function toggle(open){panel.hidden=!open;btn.textContent=open?'Скрыть решение':'Показать решение';btn.setAttribute('aria-expanded',String(open));if(open)fitPanel();}btn.onclick=()=>toggle(panel.hidden);window.addEventListener('resize',fitPanel,{passive:true});
 const parse=s=>{
  const enrich=ts=>{const out=[];for(let i=0;i<ts.length;i++){const t=ts[i];if(typeof t==='string'&&t==='√'&&ts[i+1]==='D'){out.push({rad:['D']});i++;}else if(typeof t==='string'&&/^[₁₂₃]$/.test(t)&&typeof out.at(-1)==='string'){out.push({base:[out.pop()],sub:[String('₁₂₃'.indexOf(t)+1)]});}else if(typeof t==='object'){const o={};for(const [k,v] of Object.entries(t))o[k]=Array.isArray(v)?enrich(v):v;out.push(o);}else out.push(t);}return out;};
  return enrich(solutionTokens20(clean(s)));
 };
 function mathNode(t){const ts=Array.isArray(t)?t:parse(t),m=ts[0]?.system?renderMath13(ts):renderMath8(ts);m.setAttribute('display','inline');return m;}
 function row(t){const e=el('div','task20-equation');e.append(mathNode(t));return e;}
 function numberLine(b){
  const n=b.points.length,w=420,h=94,left=18,right=399,y=48,x=i=>left+(right-left)*(i+1)/(n+1),blue='var(--task20-blue)',ink='currentColor',surface='var(--task20-surface)',svg=svgEl('svg',{viewBox:`0 0 ${w} ${h}`,class:'task20-numberline',role:'img','aria-label':'Метод интервалов: '+b.answer,'data-task':b.id});
  const add=(tag,attrs,txt)=>svg.append(svgEl(tag,attrs,txt));
  const line=(x1,y1,x2,y2,c=ink,width=1.6)=>add('line',{x1,y1,x2,y2,stroke:c,'stroke-width':width,'stroke-linecap':'round'});
  const txt=(x,y,t,c=ink,size=16)=>add('text',{x,y,fill:c,'font-size':size,'text-anchor':'middle','font-family':'system-ui, sans-serif'},clean(t));
  line(left,y,right,y);add('path',{d:`M${right-7} ${y-4} L${right} ${y} L${right-7} ${y+4}`,stroke:ink,'stroke-width':1.6,fill:'none'});txt(410,y+5,'x',ink,15);
  for(let i=0;i<=n;i++){const a=i===0?left:x(i-1),c=i===n?right:x(i);if(b.selected[i]){const d=[];for(let p=a+1;p<c-1;p+=9){const dx=Math.min(8,c-p);d.push(`M${p} ${y} l${dx} ${-1.6*dx}`);}add('path',{d:d.join(' '),stroke:blue,'stroke-width':1.3,fill:'none'});line(a,y,c,y,blue,2.1);}txt((a+c)/2,21,b.signs[i]>0?'+':'−',b.selected[i]?blue:ink,19);}
  b.points.forEach((p,i)=>{add('circle',{cx:x(i),cy:y,r:5,stroke:blue,'stroke-width':2,fill:b.closed[i]?blue:surface});txt(x(i),76,p.text,ink,16);});return svg;
 }
 function reset(){root.hidden=true;btn.hidden=true;toggle(false);panel.replaceChildren();if(typeof sequence20==='undefined'||typeof solutionTokens20!=='function')return;const q=sequence20[index20];if(!q)return;try{const s=build(q);if(!equal20(normalize20(s.answer,q.kind),normalize20(q.answer,q.kind)))throw Error('Key mismatch: '+s.answer+' / '+q.answer);
  panel.append(el('h3','','Решение'));for(const b of s.blocks){if(b.type==='note')panel.append(el('p','task20-note',b.text));else if(b.type==='line')panel.append(numberLine(b));else if(b.type==='system')panel.append(row([{system:b.rows.map(parse)}]));else panel.append(row(b.type==='tokens'?b.tokens:b.text));}
  const final=el('div','task6-final task20-final');final.append(el('strong','','Ответ:'),...s.answer.split(' ∪ ').map((v,i)=>{const span=el('span','task20-answer-part');span.append(mathNode((i?'∪ ':'')+v));return span;}));panel.append(final);root.hidden=false;btn.hidden=false;
 }catch(e){console.warn('Task 20 solution unavailable',q.id,e.message);}}
 new MutationObserver(reset).observe(label,{childList:true,characterData:true,subtree:true});reset();
})();
