"use strict";
(()=>{
 const fmt=x=>String(Object.is(x,-0)?0:x).replace('-', '−').replace('.', ',');
 const number=x=>Number(String(x).replace(/−/g,'-').replace(',','.'));
 const pow=(base,exp=2)=>({base:[base],exp:[String(exp)]}),sub=i=>({base:['x'],sub:[String(i)]}),rad=n=>({rad:[fmt(n)]}),frac=(n,d)=>({num:n,den:d});
 const row=(...parts)=>parts, xterm=v=>(Math.abs(v)===1?'':fmt(Math.abs(v)))+'x';
 function termsText(terms){let s='';for(const {kind,v} of terms){if(!v)continue;const t=kind==='x'?xterm(v):fmt(Math.abs(v));s+=(v<0?'−':s?'+':'')+t;}return s||'0';}
 function parseTerms(side){const terms=[];let i=0,expanded=false;const re=/([+-]?)(?:(\d*)\(x([+-]\d+)\)|(\d*)x|(\d+))/y;
  while(i<side.length){re.lastIndex=i;const m=re.exec(side);if(!m||m.index!==i||(i>0&&!m[1]))throw Error('Unsupported linear term '+side.slice(i));const sign=m[1]==='-'?-1:1;
   if(m[2]!==undefined){const a=sign*Number(m[2]||1);terms.push({kind:'x',v:a},{kind:'c',v:a*Number(m[3])});expanded=true;}
   else if(m[4]!==undefined)terms.push({kind:'x',v:sign*Number(m[4]||1)});else terms.push({kind:'c',v:sign*Number(m[5])});i=re.lastIndex;
  }return {terms,expanded};}
 const sum=(terms,kind)=>terms.filter(t=>t.kind===kind).reduce((a,t)=>a+t.v,0);
 const combine=terms=>[{kind:'x',v:sum(terms,'x')},{kind:'c',v:sum(terms,'c')}];
 const negate=terms=>terms.map(t=>({...t,v:-t.v}));
 const equation=(l,r)=>termsText(l)+'='+termsText(r);
 function build(q){const source=q.tokens.map(t=>typeof t==='string'?t:t.base?.join('')+'^'+t.exp?.join('')).join('').replace(/\s/g,'').replace(/−/g,'-');let rows=[q.tokens],answer,method='',choice='',coefficients=null;
  const add=(...t)=>{if(JSON.stringify(rows.at(-1))!==JSON.stringify(t))rows.push(t);};
  if(q.direction==='single'){
   const sides=source.split('=');if(sides.length!==2)throw Error('Invalid equation');let L=parseTerms(sides[0]),R=parseTerms(sides[1]);let l=L.terms,r=R.terms;
   if(L.expanded||R.expanded){add(equation(l,r));const lc=combine(l),rc=combine(r);if(equation(l,r)!==equation(lc,rc))add(equation(lc,rc));l=lc;r=rc;}
   const left=[...l.filter(t=>t.kind==='x'),...negate(r.filter(t=>t.kind==='x'))],right=[...r.filter(t=>t.kind==='c'),...negate(l.filter(t=>t.kind==='c'))];const a=sum(left,'x'),b=sum(right,'c');if(!a)throw Error('Not a unique solution');
   add(equation(left,right));add(equation([{kind:'x',v:a}],[{kind:'c',v:b}]));answer=b/a;add('x='+fmt(answer));
   if(Math.abs((sum(L.terms,'x')*answer+sum(L.terms,'c'))-(sum(R.terms,'x')*answer+sum(R.terms,'c')))>1e-8)throw Error('Invalid linear result');
  }else if(['min','max'].includes(q.direction)){
   let roots,match;
   if(match=/^x\^2-(\d+)=0$/.exec(source)){const n=Number(match[1]),r=Math.sqrt(n);if(!Number.isInteger(r))throw Error('Unexpected root');add(pow('x'),'='+fmt(n));add('x=±',rad(n));roots=[-r,r];}
   else if(match=/^(\d*)x\^2=(\d+)x$/.exec(source)){const a=Number(match[1]||1),b=Number(match[2]),r=b/a;if(!Number.isInteger(r))throw Error('Unexpected factor');const aText=a===1?'':fmt(a);add(aText,pow('x'),'−'+fmt(b)+'x=0');add(aText+'x(x−'+fmt(r)+')=0');add(aText+'x=0 или x−'+fmt(r)+'=0');roots=[0,r];}
   else if(match=/^(\d*)x\^2([+-]\d+)x([+-]\d+)=0$/.exec(source)){
    const a=Number(match[1]||1),b=Number(match[2]),c=Number(match[3]),D=b*b-4*a*c,d=Math.sqrt(D);if(D<0||!Number.isInteger(d))throw Error('Unexpected discriminant');roots=[(-b-d)/(2*a),(-b+d)/(2*a)];
    if(a===1){method='Теорема Виета';add(sub(1),'+',sub(2),'='+fmt(-b));add(sub(1),sub(2),'='+fmt(c));}
    else{method='Дискриминант';coefficients={a,b,c};add('D=',pow('b'),'−4ac');add('D=',pow('('+fmt(b)+')'),'−4·'+fmt(a)+'·'+fmt(c)+'='+fmt(D));add(sub(1),'=',frac([fmt(-b)+'−'+fmt(d)],[fmt(2*a)]),'='+fmt(roots[0]));add(sub(2),'=',frac([fmt(-b)+'+'+fmt(d)],[fmt(2*a)]),'='+fmt(roots[1]));}
    for(const x of roots)if(Math.abs(a*x*x+b*x+c)>1e-8)throw Error('Invalid quadratic result');
   }else throw Error('Unsupported quadratic '+source);
   roots.sort((a,b)=>a-b);if(method!=='Дискриминант')add(sub(1),'='+fmt(roots[0])+',  ',sub(2),'='+fmt(roots[1]));answer=q.direction==='min'?roots[0]:roots[1];choice=q.direction==='min'?'Выбираем меньший корень.':'Выбираем больший корень.';
  }else throw Error('Unsupported direction');
  // Never publish a generated solution whose result disagrees with the saved answer.
  if(!Number.isFinite(answer)||Math.abs(answer-number(q.answer))>1e-9)throw Error('Answer mismatch #'+q.id);
  return {rows,answer:fmt(answer),method,choice,coefficients};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const feedback=document.getElementById('feedback9'),formula=document.getElementById('formula9');if(!feedback||!formula)return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
 const root=el('section','task6-help');root.id='task9-help';root.hidden=true;root.setAttribute('aria-label','Решение уравнения');
 const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task9-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=panel.hidden?'Показать решение':'Скрыть решение';};controls.append(btn);root.append(controls,panel);feedback.after(root);
 // Equations on different steps are linked by implication, not by an extra equals sign.
 function mathBox(tokens,cls=''){const box=el('div','task9-math'+(cls?' '+cls:'')),m=renderMath8(tokens);m.setAttribute('display','inline');box.append(m);return box;}
 function lineGroup(cls=''){return el('div','task9-rows'+(cls?' '+cls:''));}
 function appendEquations(group,rows,arrows=false){rows.forEach((tokens,i)=>{const unit=el('div','task9-unit');if(arrows&&i)unit.append(el('span','task9-arrow','⇒'));unit.append(mathBox(tokens));group.append(unit);});}
 // The numeric discriminant and each root have their own mathematical equality chain.
 function equalityChain(group,tokens,firstSeparator=false){
   let segment=[];const flush=()=>{if(segment.length){group.append(mathBox(segment));segment=[];}};
   if(firstSeparator)segment.push('=');
   for(const t of tokens){
     if(typeof t!=='string'){segment.push(t);continue;}
     const pieces=t.split('=');pieces.forEach((piece,i)=>{if(i){if(segment.length)flush();segment.push('=');}if(piece)segment.push(piece);});
   }
   flush();
 }
 function reset(){root.hidden=true;panel.hidden=true;btn.setAttribute('aria-expanded','false');btn.textContent='Показать решение';panel.replaceChildren();if(typeof sequence9==='undefined'||typeof renderMath8!=='function')return;const q=sequence9[index9];if(!q)return;
  try{const s=build(q);panel.append(el('h3','','Решение'));
   if(s.coefficients){
     panel.append(mathBox(s.rows[0],'task9-original'));if(s.method)panel.append(el('p','task9-method',s.method));
     const coefficients=lineGroup('task9-coefficients');
     for(const key of ['a','b','c'])coefficients.append(mathBox([key+'='+fmt(s.coefficients[key])]));
     panel.append(coefficients);
     const discriminant=lineGroup('task9-discriminant');discriminant.append(mathBox(s.rows[1]));
     // Continue D=b^2-4ac with its substituted expression, omitting the repeated D=.
     const numeric=s.rows[2].slice();numeric[0]=numeric[0].replace(/^D=/,'');
     equalityChain(discriminant,numeric,true);panel.append(discriminant);
     const rootFormula=lineGroup('task9-root-formula');rootFormula.append(mathBox([sub('1,2'),'=',frac(['−b±',{rad:['D']}],['2a'])]));
     panel.append(rootFormula);
     const roots=lineGroup('task9-roots');for(const tokens of s.rows.slice(3)){const group=lineGroup('task9-root-chain');group.append(mathBox(tokens));roots.append(group);}panel.append(roots);
   }else if(s.method){
     panel.append(mathBox(s.rows[0],'task9-original'));panel.append(el('p','task9-method',s.method));
     const lines=lineGroup();appendEquations(lines,s.rows.slice(1));panel.append(lines);
   }else{
     const lines=lineGroup();appendEquations(lines,s.rows,true);panel.append(lines);
   }
   if(s.choice)panel.append(el('p','task9-choice',s.choice));panel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;
  }catch(e){console.warn('Task 9 solution unavailable',e.message);}
 }
 new MutationObserver(reset).observe(formula,{childList:true});reset();
})();
