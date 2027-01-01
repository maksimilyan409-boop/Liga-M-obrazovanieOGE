"use strict";
(()=>{
 const fmt=n=>String(Number(n.toFixed(12))).replace('-','−').replace('.',',');
 const number=s=>Number(String(s).replace('−','-').replace(',','.'));
 const frac=(a,b)=>({num:Array.isArray(a)?a:[String(a)],den:Array.isArray(b)?b:[String(b)]});
 const pow=(a,b)=>({base:Array.isArray(a)?a:[String(a)],exp:[String(b)]});
 const sub=(a,b)=>({base:[a],sub:[String(b)]});
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;};
 const tf=sub('t','F'),tc=sub('t','C');
 function build(q){const nums=(q.question.match(/[−-]?\d+(?:[,.]\d+)?/g)||[]).map(number),rows=[],given=[];let answer,find,conversion=null,note='';
  const add=(...parts)=>{if(JSON.stringify(rows.at(-1))!==JSON.stringify(parts))rows.push(parts);};
  const data=(...tokens)=>given.push(tokens);
  const [a,b,c]=nums;
  switch(q.group){
   case 'Потенциальная энергия':{const g=a,h=b,P=c,k=g*h;data('P='+fmt(P),' Дж');data('g='+fmt(g),' м/с²');data('h='+fmt(h),' м');find=['m'];add(...q.formula);add(fmt(P)+'=m·'+fmt(g)+'·'+fmt(h));add(fmt(P)+'='+fmt(k)+'m');answer=P/k;add('m=',frac(fmt(P),fmt(k)),'='+fmt(answer));break;}
   case 'Температура: Фаренгейт → Цельсий':{data(tf,'='+fmt(a)+' °F');find=[tc];add(...q.formula);add(tc,'=',frac(5,9),'('+fmt(a)+'−32)');const diff=a-32;add(tc,'=',frac(5,9),'·'+(diff<0?'('+fmt(diff)+')':fmt(diff)));answer=5*diff/9;add(tc,'=5·'+(diff/9<0?'('+fmt(diff/9)+')':fmt(diff/9))+'='+fmt(answer));break;}
   case 'Кинетическая энергия':{const mass=a,E=b*1000;data('m='+fmt(mass)+' кг');data('E='+fmt(b)+' тыс. Дж');find=['v'];conversion=['E='+fmt(b)+'·1000='+fmt(E)+' Дж'];add(...q.formula);add(fmt(E)+'=',frac([fmt(mass),pow('v',2)],2));add(fmt(E)+'='+fmt(mass/2),pow('v',2));const sq=2*E/mass;add(pow('v',2),'=',frac(fmt(E),fmt(mass/2)));add(pow('v',2),'='+fmt(sq));answer=Math.sqrt(sq);add('v=',{rad:[fmt(sq)]},'='+fmt(answer));note='Скорость не может быть отрицательной.';break;}
   case 'Сила Архимеда':{data('ρ='+fmt(a)+' кг/м³');data('g='+fmt(b)+' м/с²');data('V='+fmt(c)+' м³');find=['F'];add(...q.formula);add('F='+fmt(a)+'·'+fmt(b)+'·'+fmt(c));answer=a*b*c;add('F='+fmt(a*c)+'·'+fmt(b)+'='+fmt(answer));break;}
   case 'Температура: Цельсий → Фаренгейт':{data(tc,'='+fmt(a)+' °C');find=[tf];add(...q.formula);add(tf,'=1,8·'+(a<0?'('+fmt(a)+')':fmt(a))+'+32');answer=1.8*a+32;add(tf,'='+fmt(1.8*a)+'+32='+fmt(answer));break;}
   case 'Стоимость колодца':{const [fixed,per]=q.formula.join('').match(/\d+/g).map(Number);data('n='+fmt(a));find=['C'];add(...q.formula);add('C='+fmt(fixed)+'+'+fmt(per)+'·'+fmt(a));add('C='+fmt(fixed)+'+'+fmt(per*a));answer=fixed+per*a;add('C='+fmt(answer));break;}
   case 'Центростремительное ускорение':{const omega=a,acc=b;data('ω='+fmt(omega)+' с⁻¹');data('a='+fmt(acc)+' м/с²');find=['R'];add(...q.formula);add(fmt(acc)+'=',pow(fmt(omega),2),'·R');add(fmt(acc)+'='+fmt(omega*omega)+'R');answer=acc/(omega*omega);add('R=',frac(fmt(acc),fmt(omega*omega)),'='+fmt(answer));break;}
   case 'Мощность электрического тока':{const P=a,I=b;data('P='+fmt(P)+' Вт');data('I='+fmt(I)+' А');find=['R'];add(...q.formula);add(fmt(P)+'=',pow(fmt(I),2),'·R');add(fmt(P)+'='+fmt(I*I)+'R');answer=P/(I*I);add('R=',frac(fmt(P),fmt(I*I)),'='+fmt(answer));break;}
   case 'Площадь четырёхугольника':{const [known,desc,sine,end]=q.condition;const d=number(desc.match(/=\s*(\d+(?:[,.]\d+)?)/)[1]),S=number(end.match(/=\s*(\d+(?:[,.]\d+)?)/)[1]),p=number(sine.num[0]),z=number(sine.den[0]);const unknownIndex=known.sub[0]==='1'?'2':'1',u=sub('d',unknownIndex);const dFactor=d*p,g1=gcd(dFactor,z),n1=dFactor/g1,d1=z/g1,g2=gcd(n1,2*d1),N=n1/g2,D=2*d1/g2;
    data(known,'='+fmt(d));data('sin α=',frac(p,z));data('S='+fmt(S));find=[u];add(...q.formula);
    const factors=unknownIndex==='1'?[u,'·'+fmt(d)+'·',frac(p,z)]:[fmt(d)+'·',u,'·',frac(p,z)];add(fmt(S)+'=',frac(factors,2));
    const mid=n1===1&&d1===1?[u]:d1===1?[fmt(n1),u]:[u,'·',frac(n1,d1)];add(fmt(S)+'=',frac(mid,2));
    const top=N===1?[u]:[fmt(N),u];if(D===1)add(fmt(S)+'=',...top);else add(fmt(S)+'=',frac(top,D));
    const left=S*D;answer=left/N;
    if(N===1)add(u,'='+fmt(S)+(D!==1?'·'+fmt(D)+'='+fmt(answer):''));else{if(D!==1)add(fmt(left)+'=',...top);add(u,'=',frac(fmt(left),fmt(N)),'='+fmt(answer));}break;}
   case 'Энергия конденсатора':{const exponentMatch=q.question.match(/10([⁻−-])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/);if(!exponentMatch)throw Error('Missing capacitance exponent');const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',exponent=-Number(Array.from(exponentMatch[2]).map(x=>digits.indexOf(x)).join('')),C=10**exponent,U=nums.at(-1);data('C=',pow('10',fmt(exponent)),' Ф');data('U='+fmt(U)+' В');find=['W'];conversion=[pow('10',fmt(exponent)),'='+fmt(C)];add(...q.formula);add('W=',frac([fmt(C),'·',pow(fmt(U),2)],2));add('W=',frac([fmt(C)+'·'+fmt(U*U)],2));answer=C*U*U/2;add('W='+fmt(C)+'·'+fmt(U*U/2)+'='+fmt(answer));break;}
   default:throw Error('Unknown group '+q.group);
  }
  if(!Number.isFinite(answer)||Math.abs(answer-number(q.answer))>1e-9)throw Error('Answer mismatch #'+q.id+': '+answer+' versus '+q.answer);
  return {given,find,conversion,rows,note,answer:fmt(answer)};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const feedback=document.getElementById('feedback12'),formula=document.getElementById('formula12');if(!feedback||!formula)return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const root=el('section','task6-help');root.id='task12-help';root.hidden=true;root.setAttribute('aria-label','Решение задания');const controls=el('div','task6-help-controls'),btn=el('button','task6-help-btn task6-help-primary','Показать решение'),panel=el('div','task6-solution');panel.id='task12-solution';panel.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 function toggle(open){panel.hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Скрыть решение':'Показать решение';}btn.onclick=()=>toggle(panel.hidden);controls.append(btn);root.append(controls,panel);feedback.after(root);
 function math(tokens,cls='task12-math'){const e=el('div',cls),m=renderMath8(tokens);m.setAttribute('display','inline');e.append(m);return e;}
 function reset(){root.hidden=true;toggle(false);panel.replaceChildren();if(typeof sequence12==='undefined'||typeof renderMath8!=='function')return;const q=sequence12[index12];if(!q)return;try{const s=build(q);const given=el('section','task12-given');given.append(el('h3','','Дано'));const data=el('div','task12-values');for(const tokens of s.given)data.append(math(tokens,'task12-data'));given.append(data);const find=el('div','task12-find');find.append(el('span','','Найти:'),math(s.find,'task12-data'));given.append(find);panel.append(given);if(s.conversion){const box=el('div','task12-conversion');box.append(el('p','',q.group==='Энергия конденсатора'?'Записываем десятичную дробь:':'Переводим в джоули:'),math(s.conversion));panel.append(box);}panel.append(el('h3','','Решение'));const rows=el('div','task12-rows');for(const tokens of s.rows)rows.append(math(tokens));panel.append(rows);if(s.note)panel.append(el('p','task12-note',s.note));panel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;}catch(e){console.warn('Task 12 solution unavailable',e.message);}}
 new MutationObserver(reset).observe(formula,{childList:true});reset();
})();
