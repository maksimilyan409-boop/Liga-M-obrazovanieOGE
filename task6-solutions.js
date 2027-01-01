(function(){
  "use strict";
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;};
  const fmt=n=>String(n).replace('-','−').replace('.',',');
  const frac=(a,b)=>({num:Array.isArray(a)?a:[fmt(a)],den:Array.isArray(b)?b:[fmt(b)]});
  const parts=f=>[Number(f.num[0]),Number(f.den[0])];
  const decimal=s=>{const [a,b='']=String(s).split(',');return [Number(a+b),b.length];};
  const fixed=(n,p)=>{const s=String(Math.abs(n)).padStart(p+1,'0');return (n<0?'−':'')+(p?s.slice(0,-p)+','+s.slice(-p):s);};
  const short=(n,p)=>p?fixed(n,p).replace(/0+$/,'').replace(/,$/,''):fixed(n,0);
  function decimalFrac(n,d){const g=gcd(n,d);n/=g;d/=g;let p=0;while(p<=10&&10**p%d!==0)p++;if(p>10)throw Error('Non-terminating decimal');return short(n*(10**p/d),p);}
  function column(rows){const w=Math.max(...rows.map(r=>String(r.text).length));return {column:rows.map(r=>({...r,text:(r.op||' ').padEnd(2)+String(r.text).padStart(w,' '),annotations:r.annotations?.map(a=>({...a,index:2+w-String(r.text).length+a.index}))||[]}))};}
  function build(q){const steps=[];let answer,hint='';const add=(explanation,...formulas)=>steps.push({explanation,formulas});const t=q.tokens;
    function finish(n,d){const original=frac(n,d);const g=/^10*$/.test(String(d))?1:gcd(n,d);const a=n/g,b=d/g;answer=decimalFrac(n,d);const chain=[];if(g>1)chain.push(frac(a,b));if(b===1){chain.push(answer);add('', ['=',...joinEquals(chain)]);return;}let p=1;while(p<=10&&10**p%b!==0)p++;if(p>10)throw Error('Non-terminating decimal');const D=10**p;if(D!==b)chain.push(frac(a*(D/b),D));chain.push(answer);add('', ['=',...joinEquals(chain)]);}
    const joinEquals=arr=>arr.flatMap((v,i)=>i?['=',v]:[v]);
    if(t.length===3&&typeof t[0]==='object'&&typeof t[2]==='object'){
      const [a,b]=parts(t[0]),[c,d]=parts(t[2]),op=t[1];
      if(op==='+'||op==='-'){
        const D=q.targetDen||b/gcd(b,d)*d,k=D/b,l=D/d,n=op==='+'?a*k+c*l:a*k-c*l;
        hint=`Приведи дроби к общему знаменателю ${D}.`;
        const expand=(n,d,k)=>k===1?frac(n,d):frac([fmt(n),'·',fmt(k)],[fmt(d),'·',fmt(k)]);
        add(`Приводим к общему знаменателю ${D}.`,t,[ '=', expand(a,b,k),op,expand(c,d,l)],['=',frac(a*k,D),op,frac(c*l,D)],['=',frac([fmt(a*k),op,fmt(c*l)],D),'=',frac(n,D)]);
        if(q.targetDen){answer=fmt(n);add('Записываем только числитель.');}else finish(n,D);
      }else if(op==='·'||op===':'){
        let x=c,y=d;hint=op===':'?'Переверни вторую дробь и замени деление умножением.':'Сократи числитель и знаменатель на общий делитель, затем умножь.';
        if(op===':'){x=d;y=c;add('Переворачиваем вторую дробь и заменяем деление умножением.',t,['=',frac(a,b),'·',frac(x,y)]);}else add('',t);
        const old=[a,b,x,y],now=old.slice(),g1=gcd(now[0],now[3]),g2=gcd(now[1],now[2]);now[0]/=g1;now[3]/=g1;now[1]/=g2;now[2]/=g2;
        // If a remaining common factor lies within one fraction, reduce it as well.
        const g3=gcd(now[0],now[1]),g4=gcd(now[2],now[3]);now[0]/=g3;now[1]/=g3;now[2]/=g4;now[3]/=g4;
        const [A,B,C,E]=now,n=A*C,D=B*E;
        if(now.some((v,i)=>v!==old[i]))add('Сокращаем дроби.',{cancel:{old,now}},['=',frac(A,B),'·',frac(C,E)]);
        add('Умножаем числители и знаменатели.',['=',frac(n,D)]);finish(n,D);
      }else throw Error('Unsupported operation');
    }else if(t.length===1&&typeof t[0]==='string'){
      const m=t[0].match(/^\s*(\d+,\d+)\s*([+−·-])\s*(\d+,\d+)\s*$/);if(!m)throw Error('Unknown decimal');const [a,p]=decimal(m[1]),[b,r]=decimal(m[3]),op=m[2];
      if(op==='·'){
        hint='Умножь числа без запятых. Затем верни запятую.';
        const partials=String(b).split('').reverse().map((digit,i)=>a*Number(digit)*10**i);const rows=[{text:a},{text:b,op:'·',rule:true},...partials.map((v,i)=>({text:v,op:i===partials.length-1&&partials.length>1?'+':'',rule:i===partials.length-1&&partials.length>1})),...(partials.length>1?[{text:a*b,result:true}]:[])];if(partials.length===1)rows.at(-1).result=true;
        answer=short(a*b,p+r);add('Умножаем в столбик без запятых.',t,column(rows));add(`Всего ${p+r} цифры после запятой в обоих множителях. Отсчитываем их справа.`,{decimal:fixed(a*b,p+r)});
      }else{
        const pmax=Math.max(p,r),A=a*10**(pmax-p),B=b*10**(pmax-r),plus=op==='+',n=plus?A+B:A-B,reverse=!plus&&n<0,X=reverse?B:A,Y=reverse?A:B;
        hint=plus?'Запиши числа запятой под запятой, складывай справа налево.':'Запиши числа запятой под запятой. Если первое меньше второго, вычти меньшее из большего и поставь минус.';
        const top=fixed(X,pmax),bottom=fixed(Y,pmax),result=fixed(Math.abs(n),pmax),annotations=[];
        // All decimal addition/subtraction tasks in this bank have one decimal place.
        if(pmax===1){const units=top.length-3,tenths=top.length-1,xt=X%10,yt=Y%10;if(plus&&xt+yt>=10)annotations.push({index:units,text:'1'});else if(!plus&&xt<yt){annotations.push({index:units,text:String(Math.floor(X/10)-1),strike:true},{index:tenths,text:String(xt+10),strike:true});}}
        answer=short(n,pmax);add(reverse?'Вычитаем меньшее число из большего.':'Записываем в столбик, запятая под запятой.',t,column([{text:top,annotations},{text:bottom,op:plus?'+':'−',rule:true},{text:result,result:true}]));
        if(reverse)add('В исходном выражении из меньшего числа вычитается большее. Ставим минус.',['=',answer]);
      }
    }else if(t.length===1&&typeof t[0]==='object'){
      const f=t[0];if(f.den.length===3&&typeof f.den[0]==='object'&&typeof f.den[2]==='object'){
        const [a,b]=parts(f.den[0]),[c,d]=parts(f.den[2]),top=Number(f.num[0]),D=b*d,n=a*d+c*b,g=gcd(top*D,n),rn=top*D/g,rd=n/g;
        hint='Замени большую дробную черту делением. Общий знаменатель — произведение знаменателей.';
        answer=decimalFrac(top*D,n);
        // Use the entire product of denominators, even when a smaller common denominator exists.
        const chain=[[f],[fmt(top),':','(',f.den[0],'+',f.den[2],')'],[fmt(top),':','(',frac(a*d,[fmt(b),'·',fmt(d)]),'+',frac(c*b,[fmt(b),'·',fmt(d)]),')'],[fmt(top),':',frac([fmt(a*d),'+',fmt(c*b)],D)],[fmt(top),':',frac(n,D)],[frac(top*D,n)]];
        if(g>1)chain.push([frac(rn,rd)]);if(rd!==1||g===1)chain.push([answer]);else chain.push([answer]);
        add('',{chain});
      }else{
        const [a,p]=decimal(f.num[0]),[b,r]=decimal(f.den[0]),k=Math.max(p,r),D=10**k,A=a*10**(k-p),B=b*10**(k-r);hint='Умножь числитель и знаменатель на одинаковую степень 10.';
        answer=decimalFrac(A,B);add(`Умножаем числитель и знаменатель на ${D}.`,t,['=',frac([f.num[0],'·',fmt(D)],[f.den[0],'·',fmt(D)])],['=',frac(A,B),'=',answer]);
      }
    }else throw Error('Unsupported task');
    if(answer===undefined||!Number.isFinite(Number(answer.replace('−','-').replace(',','.')))||Math.abs(Number(answer.replace('−','-').replace(',','.'))-Number(q.answer.replace('−','-').replace(',','.')))>1e-10)throw Error('Answer mismatch #'+q.id);
    return {hint,steps,answer};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
  if(typeof renderTask6!=='function'||typeof mathRow!=='function')return;
  const feedback=document.getElementById('feedback6');if(!feedback||document.getElementById('task6-help'))return;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const root=el('section','task6-help');root.id='task6-help';root.setAttribute('aria-label','Решение');root.hidden=true;
  const controls=el('div','task6-help-controls'),solBtn=el('button','task6-help-btn task6-help-primary','Показать решение'),solPanel=el('div','task6-solution');solPanel.id='task6-solution';
  solBtn.type='button';solBtn.setAttribute('aria-controls',solPanel.id);solBtn.setAttribute('aria-expanded','false');solPanel.hidden=true;
  solBtn.onclick=()=>{solPanel.hidden=!solPanel.hidden;solBtn.setAttribute('aria-expanded',String(!solPanel.hidden));solBtn.textContent=solPanel.hidden?'Показать решение':'Скрыть решение';};controls.append(solBtn);root.append(controls,solPanel);feedback.after(root);
  function math(tokens){const e=el('div','task6-math');e.append(mathRow(tokens));return e;}
  function cancelView({old,now}){const row=el('div','task6-cancel-row');row.setAttribute('role','img');row.setAttribute('aria-label',`Сокращение: ${old[0]}/${old[1]} · ${old[2]}/${old[3]} = ${now[0]}/${now[1]} · ${now[2]}/${now[3]}`);const item=i=>{const s=el('span','task6-cancel-number',String(old[i]));if(old[i]!==now[i]){s.classList.add('task6-cancel-mark');s.append(el('span','task6-cancel-new',String(now[i])));}return s;};for(const i of [0,2]){if(i)row.append(el('span','task6-cancel-dot','·'));const f=el('span','task6-cancel-fraction'),n=el('span','task6-cancel-num'),d=el('span','task6-cancel-den');n.append(item(i));d.append(item(i+1));f.append(n,d);row.append(f);}return row;}
  function columnView(rows){const table=el('div','task6-column');table.setAttribute('role','img');table.setAttribute('aria-label','Вычисление в столбик: '+rows.map(r=>r.text.trim()).join('; '));for(const row of rows){const line=el('div','task6-column-row'+(row.rule?' task6-column-rule':'')+(row.result?' task6-column-result':'')+(row.annotations.length?' task6-column-annotated':''));Array.from(row.text).forEach((ch,i)=>{const a=row.annotations.find(x=>x.index===i),s=el('span','task6-column-char'+(ch===','?' task6-comma':'')+(a?.strike?' task6-borrowed':''),ch);if(a)s.append(el('span','task6-carry',a.text));line.append(s);});table.append(line);}return table;}
  // Keep the equality and the following expression together at every line break.
  function appendMath(group,tokens){
    let segment=[];
    for(const token of tokens){if(token==='='&&segment.length){group.append(math(segment));segment=[];}segment.push(token);}
    if(segment.length)group.append(math(segment));
  }
  function renderSpecial(formula){if(formula.cancel){const line=el('div','task6-math');line.append(cancelView(formula.cancel));return line;}if(formula.column){const line=el('div','task6-math');line.append(columnView(formula.column));return line;}if(formula.decimal){const line=el('div','task6-math task6-decimal-highlight');for(const ch of formula.decimal)line.append(el('span',ch===','?'task6-comma':'',ch));return line;}}
  function reset(){
    root.hidden=true;solPanel.hidden=true;solBtn.textContent='Показать решение';solBtn.setAttribute('aria-expanded','false');solPanel.replaceChildren();const q=sequence6[index6];if(!q)return;
    try{const s=build(q);solPanel.append(el('h3','','Решение'));let article=null,group=null;
      for(const step of s.steps){
        if(!article||step.explanation){article=el('article','task6-compact-step');solPanel.append(article);group=null;if(step.explanation)article.append(el('p','',step.explanation));}
        for(const formula of step.formulas){
          if(Array.isArray(formula)||formula.chain){
            if(!group){group=el('div','task6-inline-chain');article.append(group);}
            if(formula.chain)formula.chain.forEach((tokens,i)=>appendMath(group,i?['=',...tokens]:tokens));else appendMath(group,formula);
          }else{article.append(renderSpecial(formula));group=null;}
        }
      }
      solPanel.append(el('div','task6-final','Ответ: '+s.answer));root.hidden=false;
    }catch(e){console.warn('Task 6 solution unavailable',e.message);}
  }
  const original=renderTask6;renderTask6=function(...args){const result=original.apply(this,args);reset();return result;};reset();
})();
