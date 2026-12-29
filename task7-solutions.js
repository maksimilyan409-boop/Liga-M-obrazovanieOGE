"use strict";
(()=>{
  // Coordinates estimated independently from the supplied diagrams, not from answer keys.
  const first=[6,4,5,6,5,6,7,5,5,7,4,7];
  const points=[
    [4.21,4.81,5.26,5.81],[4.21,4.76,5.19,5.81],[7.21,7.81,8.29,8.81],
    [5.21,5.81,6.19,6.81],[5.21,5.73,6.19,6.81],[6.21,6.81,7.19,7.77],
    [7.27,7.81,8.19,8.81],[6.21,6.81,7.19,7.73],[8.23,8.81,9.19,9.81],[5.21,5.81,6.19,6.56],
    [5.29,5.81,6.19,6.81],[7.21,7.81,8.19,8.81],[7.21,7.81,8.24,8.81],
    [6.21,6.71,7.19,7.81],[9.22,9.81,10.19,10.81],[5.21,5.81,6.24,6.81],
    [7.21,7.81,8.19,8.77],[8.21,8.72,9.19,9.81],[5.21,5.57,6.19,6.81]
  ];
  const order=["zyx","cba","xyz","pqr","xyz","rqp","pqr","abc","zyx","cba","rqp"];
  const signs=[["y","x",1,6],["x","y",1,5],["y","x",3,1],["x","y",5,2],["y","x",1,3],["a","b",5,1],["b","a",2,4],["b","a",4,2],["a","b",1,4],["b","a",5,2]];
  const coordinates=[.565,.273,.435,.285,.817,.764,.087,.479,.529,.857,.177,.153,.545,.556,.922,.608,.308,6.14,3.35,5.84,5.30,3.22,2.81,3.72,4.26,4.77,4.22,4.72,4.22,3.06];
  const letters="ABCD";
  const num=s=>Number(String(s).replace("−","-").replace(",","."));
  const fmt=(n,d=3)=>String(Number(n.toFixed(d))).replace(".",",").replace("-","−");
  const value=t=>typeof t==="string"?num(t):t.rad?Math.sqrt(num(t.rad[0])):num(t.num[0])/num(t.den[0]);
  const notation=t=>typeof t==="string"?t:t.rad?"√"+t.rad[0]:t.num[0]+"/"+t.den[0];
  const range=s=>s.match(/[−-]?\d+(?:,\d+)?/g).map(num);
  const f=(t,v)=>[t,"≈",fmt(v)];
  const equal=(t,v)=>[t,Math.abs(v-Number(v.toFixed(3)))<1e-10?"=":"≈",fmt(v)];
  const closest=(v,arr)=>arr.reduce((best,x,i)=>Math.abs(x-v)<Math.abs(arr[best]-v)?i:best,0);
  function signOf(expr,vars){
    const e=expr.replace(/\s/g,"").replace(/−/g,"-");
    const m=e.match(/^([a-z\d]+)([+-])([a-z\d]+)$/);
    if(m){const v=s=>s in vars?vars[s]:Number(s);return Math.sign(v(m[1])+(m[2]==="+"?1:-1)*v(m[3]));}
    if(/^[a-z]²?[a-z]²?$/.test(e)){
      const m=e.match(/([a-z])(²?)([a-z])(²?)/);return Math.sign(vars[m[1]]**(m[2]?2:1)*vars[m[3]]**(m[4]?2:1));
    }
    throw Error("Unknown expression "+expr);
  }

  const radical=n=>({rad:[fmt(n,5)]});
  const underRoot=n=>Number.isInteger(n)?[fmt(n,5),"=",{rad:[fmt(n,5)+"²"]},"=",radical(n*n)]:[fmt(n,5),"=",radical(n*n)];
  // Standard long division: process the dividend from left to right, then bring down zeros.
  // A finite prefix followed by an ellipsis is not rounded and never pretends to be exact.
  function longDivision(t,precision=3){
    const n=num(t.num[0]),d=num(t.den[0]),source=String(n);
    if(!Number.isInteger(n)||n<0||!Number.isInteger(d)||d<=0)throw Error("Unsupported division");
    const rows=[{text:source,offset:1}],digits=source.split("").map(Number);
    let rem=0,integer="",decimal="",started=false,last=digits.length-1,finished=false;
    const item=(text,end,sub=false)=>{const v=String(text);rows.push({text:(sub?"−":"")+v,offset:Math.max(0,end-v.length+2-(sub?1:0)),rule:sub});};
    for(let i=0;i<digits.length;i++){
      const current=rem*10+digits[i],q=Math.floor(current/d);rem=current-q*d;
      if(q||started||i===last){
        integer+=q; if(started)item(current,i);started=true;item(q*d,i,true);
      }
    }
    for(let i=0;i<precision&&rem!==0;i++){
      const end=last+i+1,current=rem*10,q=Math.floor(current/d);
      item(current,end);item(q*d,end,true);decimal+=q;rem=current-q*d;
    }
    item(rem,last+decimal.length);
    finished=rem===0;
    const quotient=integer+(decimal.length?","+decimal:"")+(finished?"":"…");
    return {division:{rows,divisor:String(d),quotient},quotient,finished};
  }
  function divisionFormula(t){
    const a=longDivision(t);
    return [a,[t,"=",a.quotient]];
  }
  function divisionText(t){
    const a=longDivision(t);
    return a.finished?"Деление закончилось: остаток равен нулю.":"Ставим запятую, приписываем нули. Достаточно трёх знаков после запятой.";
  }

  function build(q){
    const steps=[], opts=Object.values(q.options).map(x=>x[0]), t=q.question[0], k=q.images.length?Number(q.images[0].match(/\d+/)[0]):0;
    let hint, answer;
    const add=(title,explanation,...formulas)=>steps.push({title,explanation,formulas});
    const pick=predicate=>{const a=opts.map((x,i)=>predicate(x,i)?i+1:0).filter(Boolean);if(a.length!==1)throw Error(q.id+" candidates "+a);return a[0];};
    if(q.g===1||q.g===2){
      const v=value(t),l=Math.floor(v),r=l+1;
      answer=pick(x=>{const a=range(x);return a[0]===l&&a[1]===r;});
      if(q.g===1){
        hint="Переведи обыкновенную дробь в десятичную: раздели числитель на знаменатель уголком. Затем посмотри на целую часть.";
        add("Переводим обыкновенную дробь в десятичную","Переводим дробь в десятичную: числитель делим на знаменатель.",[t,"=",t.num[0],":",t.den[0]]);
        add("Делим уголком",divisionText(t),...divisionFormula(t));
        add("Определяем соседние целые числа","Целая часть: "+l+".",[fmt(l),"<",longDivision(t).quotient,"<",fmt(r)]);
      }else{
        hint="Внеси соседние целые числа под корень и сравни подкоренные числа.";
        add("Вносим числа под корень","Возводим число в квадрат под корнем.",underRoot(l),underRoot(r));
        add("Сравниваем корни","",[fmt(l*l),"<",t.rad[0],"<",fmt(r*r)],[radical(l*l),"<",t,"<",radical(r*r)]);
        add("Получаем ответ","",[fmt(l),"<",t,"<",fmt(r)]);
      }
    }else if(q.g===3){
      const [l,r]=range(t),root=!!opts[0].rad;
      answer=pick(x=>value(x)>=l&&value(x)<=r);
      if(root){
        hint="Занеси обе границы отрезка под квадратный корень и сравни подкоренные числа всех вариантов.";
        add("Вносим границы под корень","",underRoot(l),underRoot(r),[radical(l*l),"≤","x","≤",radical(r*r)]);
        add("Сравниваем варианты","",...opts.map((x,i)=>{const n=num(x.rad[0]),ok=i+1===answer;const comparison=n<l*l?[x,"<",radical(l*l)]:n>r*r?[x,">",radical(r*r)]:[radical(l*l),"≤",x,"≤",radical(r*r)];return [(i+1)+")",...comparison,ok?" — подходит":" — нет"];}));
      }else{
        hint="Каждую обыкновенную дробь переведи в десятичную делением уголком. Затем сравни результаты с границами отрезка.";
        add("Определяем, какие числа подходят","Переводим каждую дробь в десятичную и сравниваем с границами.",[fmt(l),"≤","x","≤",fmt(r)]);
        opts.forEach((x,i)=>{const v=value(x),ok=i+1===answer,decimal=longDivision(x).quotient;add("Вариант "+(i+1)+" — делим уголком",(i===0?divisionText(x)+" ":"")+(ok?"Подходит.":v<l?"Меньше "+l+" — не подходит.":"Больше "+r+" — не подходит."),...divisionFormula(x),ok?[fmt(l),"≤",decimal,"≤",fmt(r)]:v<l?[decimal,"<",fmt(l)]:[decimal,">",fmt(r)]);});
      }
      if(!root)add("Выбираем ответ","",[opts[answer-1]]);
    }else if(q.g===4){
      const v=value(t);answer=pick(x=>{const [l,r]=range(x);return l<=v&&v<=r;});const [l,r]=range(opts[answer-1]);
      hint="Переведи обыкновенную дробь в десятичную делением уголком и найди промежуток, в который она попадает.";
      add("Переводим дробь в десятичную","Делим числитель на знаменатель. "+divisionText(t),...divisionFormula(t));
      add("Выбираем промежуток","",[fmt(l),"<",longDivision(t).quotient,"<",fmt(r)]);
    }else if(q.g===5){
      const a=q.question[0],b=q.question[2],v=value(a),w=value(b),lo=Math.min(v,w),hi=Math.max(v,w);
      hint="Переведи обе обыкновенные дроби в десятичные делением уголком, затем выбери число строго между ними.";
      add("Переводим первую дробь в десятичную","Разделим числитель на знаменатель уголком. "+divisionText(a),...divisionFormula(a));
      add("Переводим вторую дробь в десятичную","Делаем то же самое со второй дробью. "+divisionText(b),...divisionFormula(b));
      answer=pick(x=>num(x)>lo&&num(x)<hi);add("Выбираем число между границами","Оно должно быть больше меньшей дроби и меньше большей дроби.",[v<w?a:b,"<",opts[answer-1],"<",v<w?b:a]);
    }else if(q.g===6){
      const l=first[k-1],r=l+1,a=l+.5,vars={a};
      hint="Посчитай единичные отрезки и найди два целых числа, между которыми расположено a. Возьми для проверки конкретное число внутри этого промежутка.";
      add("Определяем границы для a","Считаем единичные отрезки.",[fmt(l),"<","a","<",fmt(r)]);
      add("Берём конкретное число","Берём число внутри промежутка. Знаки разностей здесь не меняются.",["a","=",fmt(a),"(для проверки)"]);
      answer=pick(x=>{const expr=x.split(/[<>]/)[0];return signOf(expr,vars)===(x.includes(">")?1:-1);});
      opts.forEach((x,i)=>{
        const m=x.match(/(\w+)\s+−\s+(\w+)\s*([<>])/);const A=m[1]==="a"?a:num(m[1]),B=m[2]==="a"?a:num(m[2]),n=A-B;
        const ok=i+1===answer,actual=n>0?">":"<";
        add("Вариант "+(i+1)+" — "+(ok?"верно":"неверно"),"",[fmt(A),"−",fmt(B),"=",fmt(n)],[fmt(n),actual,"0"]);
      });
    }else if(q.g===7||q.g===8){
      const v=value(t),arr=points[k-13],i=closest(v,arr),l=Math.floor(v),r=l+1;answer=pick(x=>x===letters[i]);
      if(q.g===7){
        hint="Переведи обыкновенную дробь в десятичную делением уголком и сравни её положение с точками.";
        add("Переводим дробь в десятичную","Делим уголком. "+divisionText(t),...divisionFormula(t));
      }else{
        hint="Внеси под корень целые числа, затем соседние десятые.";
        const low=Math.floor(v*10)/10,high=low+.1;
        add("Вносим целые числа под корень","",underRoot(l),underRoot(r),[radical(l*l),"<",t,"<",radical(r*r)]);
        add("Уточняем до десятых","",underRoot(low),underRoot(high),[radical(low*low),"<",t,"<",radical(high*high)],[fmt(low),"<",t,"<",fmt(high)]);
      }
      add("Находим точку "+letters[i],"По рисунку её координата примерно "+fmt(arr[i],2)+".",[letters[i],"≈",fmt(arr[i],2)]);
    }else if(q.g===9||q.g===10){
      const s=order[k-32],vars=Object.fromEntries([...s].map((x,i)=>[x,i])),wanted=q.g===9?-1:1;
      hint="На координатной прямой левее расположено меньшее число. Сравни первое и второе число в каждой разности.";
      add("Располагаем числа по возрастанию","Считываем точки слева направо.",[...s].flatMap((x,i)=>i?["<",x]:[x]));
      const matches=[];opts.slice(0,3).forEach((x,i)=>{const sg=signOf(x,vars);if(sg===wanted)matches.push(i+1);const [a,b]=x.split(" − ");add("Вариант "+(i+1),a+(sg>0?" больше ":" меньше ")+b+", поэтому разность "+(sg>0?"положительная.":"отрицательная."),[x,sg>0?">":"<","0"]);});
      if(matches.length>1)throw Error(q.id+" ambiguous");answer=matches[0]||4;
      if(answer===4)add("Делаем вывод","Ни одна из трёх разностей не имеет требуемого знака.");
    }else if(q.g===11){
      const [neg,pos,dl,dr]=signs[k-43],vars={[neg]:-dl,[pos]:dr};
      hint="Сначала определи знаки чисел и сравни расстояния до нуля. Квадрат ненулевого числа всегда положителен.";
      add("Читаем рисунок","Слева от нуля — отрицательное число, справа — положительное. "+(dl>dr?neg:pos)+" находится дальше от нуля.",[neg,"<","0","<",pos],["|"+neg+"|",dl>dr?">":"<","|"+pos+"|"]);
      answer=pick(x=>{const expr=x.split(/[<>]/)[0];return signOf(expr,vars)===(x.includes(">")?1:-1);});
      opts.forEach((x,i)=>{const expr=x.split(/[<>]/)[0].trim(),sg=signOf(expr,vars);let why;if(expr.includes("+"))why="При сложении чисел разных знаков результат имеет знак числа с большим модулем.";else if(expr.includes("−"))why="Знак разности определяется сравнением первого и второго числа.";else if(expr.includes("²"))why="Квадрат ненулевого числа положителен; знак произведения определяет множитель без квадрата.";else why="Произведение чисел разных знаков отрицательно.";add("Вариант "+(i+1),why+" "+(i+1===answer?"Утверждение верно.":"Утверждение неверно."),[expr,sg>0?">":"<","0"]);});
    }else if(q.g===12||q.g===13){
      const x=coordinates[k-53],vals=opts.map(value),i=closest(x,vals);answer=i+1;
      hint="Оцени положение точки A на прямой. Переведи каждую обыкновенную дробь в десятичную делением уголком и сравни результаты.";
      add("Оцениваем координату","По рисунку точка A находится примерно в положении "+fmt(x,2)+". Это приблизительное значение, а не точная координата.",["A","≈",fmt(x,2)]);
      opts.forEach((o,j)=>add("Вариант "+(j+1)+" — делим уголком","Переводим обыкновенную дробь в десятичную. "+divisionText(o),...divisionFormula(o)));
      add("Выбираем совпадающий вариант","Из предложенных чисел ближе всего к точке A расположена эта дробь.",[opts[i],"≈",fmt(vals[i])]);
    }else if(q.g===14){
      const [str,question]=t.split(". "),a=str.split("; ").map(num).sort((a,b)=>a-b),target=num(question.match(/[−-]?\d+(?:,\d+)?/)[0]),i=a.indexOf(target);
      hint="Расположи числа по возрастанию. Отрицательные меньше положительных; среди отрицательных меньше число с большим модулем. Сравни десятичные разряды.";
      add("Упорядочиваем числа","Сначала отрицательные, затем положительные. При необходимости дописываем нули после запятой.",a.flatMap((x,j)=>j?["<",fmt(x,5)]:[fmt(x,5)]));
      add("Сопоставляем с рисунком","На прямой точки идут слева направо в порядке возрастания. Искомому числу "+fmt(target,5)+" соответствует точка "+letters[i]+".",...a.map((x,j)=>[letters[j],"=",fmt(x,5)]));
      answer=pick(x=>x===letters[i]);
    }else throw Error("Unknown group "+q.g);
    return {hint,steps,answer};
  }
  function repair(tasks){
    // Same picture was assigned to two incompatible problems. Reuse the reversed diagram.
    const q=tasks.find(x=>x.id==="10.3");if(q&&q.images[0]==="image39.png")q.images=["image41.png"];
    // The point is near 4.71, not 5.86. Reorder the choices while preserving the original answer index.
    const r=tasks.find(x=>x.id==="13.11");if(r&&r.options[1][0].num[0]==="33") [r.options[1],r.options[3]]=[r.options[3],r.options[1]];
    const d=tasks.find(x=>x.id==="5.7");if(d&&d.options[3][0]===d.options[4][0])d.options[4]=["0,9"];
  }
  if(typeof module!=="undefined"&&module.exports){module.exports={build,repair};return;}
  
  const mathNS="http://www.w3.org/1998/Math/MathML";
  const mathNode=(tag,children=[])=>{const e=document.createElementNS(mathNS,tag);for(const child of children)e.append(child);return e;};
  const hasRoot=tokens=>tokens.some(t=>t&&typeof t==="object"&&(t.rad||t.num&&hasRoot(t.num)||t.den&&hasRoot(t.den)));
  function mathToken(t){
    if(typeof t==="object"){
      if(t.rad)return mathNode("msqrt",[mathNode("mrow",t.rad.map(mathToken))]);
      if(t.num&&t.den)return mathNode("mfrac",[mathNode("mrow",t.num.map(mathToken)),mathNode("mrow",t.den.map(mathToken))]);
    }
    const text=String(t).trim(),power=text.match(/^([−-]?\d+(?:,\d+)?|[a-zA-Z])²$/);
    if(/^\d+\)$/.test(text)||text.startsWith("—")){
      const gap=mathNode("mspace");gap.setAttribute("width",".3em");
      return mathNode("mrow",text.startsWith("—")?[gap,mathNode("mtext",[text])]:[mathNode("mtext",[text]),gap]);
    }
    if(power)return mathNode("msup",[mathToken(power[1]),mathNode("mn",["2"])]);
    const tag=/^[−-]?\d+(?:,\d+)?$/.test(text)?"mn":/^[a-zA-Z]$/.test(text)?"mi":/^[=<>≤≥+−·×:≈?]$/.test(text)?"mo":"mtext";
    return mathNode(tag,[text]);
  }
  function nativeRow(tokens){
    const math=mathNode("math",[mathNode("mrow",tokens.map(mathToken))]);
    math.classList.add("task7-native-math");math.setAttribute("display","inline");
    const span=document.createElement("span");span.className="math-row task7-native-row";span.append(math);return span;
  }
  let mathPatched=false;
  const previousLoad=loadSection;
  loadSection=async function(n){
    const result=await previousLoad(n);
    if(n===7){
      repair(FIPI7);
      if(!mathPatched&&typeof mathRow7==="function"){
        const previousMath=mathRow7;mathRow7=function(tokens){return hasRoot(tokens)?nativeRow(tokens):previousMath(tokens);};mathPatched=true;
      }
    }
    return result;
  };
  const feedback=document.getElementById("feedback7"),label=document.getElementById("label7");
  if(!feedback||!label)return;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const root=el("section","task6-help");root.id="task7-help";root.hidden=true;root.setAttribute("aria-label","Подсказка и решение");
  const controls=el("div","task6-help-controls"),hintBtn=el("button","task6-help-btn","💡 Подсказка"),solBtn=el("button","task6-help-btn task6-help-primary","Показать решение"),hintPanel=el("div","task6-hint"),solPanel=el("div","task6-solution");
  hintPanel.id="task7-hint";solPanel.id="task7-solution";controls.append(hintBtn,solBtn);root.append(controls,hintPanel,solPanel);feedback.after(root);
  for(const [b,p,show,hide] of [[hintBtn,hintPanel,"💡 Подсказка","Скрыть подсказку"],[solBtn,solPanel,"Показать решение","Скрыть решение"]]){
    b.type="button";b.setAttribute("aria-controls",p.id);b.setAttribute("aria-expanded","false");p.hidden=true;b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute("aria-expanded",String(!p.hidden));b.textContent=p.hidden?show:hide;};
  }
  function reset(){
    if(typeof sequence7==="undefined"||typeof mathRow7!=="function")return;
    const q=sequence7[index7];if(!q)return;
    root.hidden=true;hintPanel.hidden=solPanel.hidden=true;hintBtn.textContent="💡 Подсказка";solBtn.textContent="Показать решение";hintBtn.setAttribute("aria-expanded","false");solBtn.setAttribute("aria-expanded","false");hintPanel.replaceChildren();solPanel.replaceChildren();
    try{
      const s=build(q);if(s.answer!==q.answer)throw Error("Answer mismatch "+q.id);
      hintPanel.append(el("strong","","С чего начать"),el("p","",s.hint));solPanel.append(el("h3","","Пошаговое решение"));
      s.steps.forEach((step,i)=>{const article=el("article","task6-step");article.append(el("h4","",`${i+1}. ${step.title}`));if(step.explanation)article.append(el("p","",step.explanation));for(const formula of step.formulas){const line=el("div","task6-math");if(formula.division){const d=formula.division,box=el("div","task7-division"),left=el("div","task7-div-left"),right=el("div","task7-div-right");box.setAttribute("role","img");box.setAttribute("aria-label","Деление уголком. "+d.rows[0].text+" разделить на "+d.divisor+", частное "+d.quotient);for(const row of d.rows){const wrap=el("div","task7-div-row"),span=el("span",row.rule?"task7-div-rule":"",row.text);wrap.style.paddingLeft=row.offset+"ch";wrap.append(span);left.append(wrap);}right.append(el("div","task7-divisor",d.divisor),el("div","task7-quotient",d.quotient));box.append(left,right);line.append(box);}else line.append(mathRow7(formula));article.append(line);}solPanel.append(article);});
      const final=el("div","task6-final","Ответ: вариант "+s.answer);const line=el("div","task6-math");line.append(mathRow7(q.options[s.answer]));final.append(line);solPanel.append(final);root.hidden=false;
    }catch(error){console.warn("Task 7 solution unavailable",error.message);}
  }
  new MutationObserver(reset).observe(label,{childList:true,characterData:true,subtree:true});reset();
})();
