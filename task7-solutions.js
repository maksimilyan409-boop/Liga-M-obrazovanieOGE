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
  function build(q){
    const steps=[], opts=Object.values(q.options).map(x=>x[0]), t=q.question[0], k=q.images.length?Number(q.images[0].match(/\d+/)[0]):0;
    let hint, answer;
    const add=(title,explanation,...formulas)=>steps.push({title,explanation,formulas});
    const pick=predicate=>{const a=opts.map((x,i)=>predicate(x,i)?i+1:0).filter(Boolean);if(a.length!==1)throw Error(q.id+" candidates "+a);return a[0];};
    if(q.g===1||q.g===2){
      const v=value(t),l=Math.floor(v),r=l+1;
      hint=q.g===1?"Раздели числитель на знаменатель с остатком. Целая часть покажет левую границу.":"Найди два соседних целых числа, квадраты которых окружают подкоренное число.";
      if(q.g===1){const n=num(t.num[0]),d=num(t.den[0]);add("Находим целую часть","Подбираем соседние кратные знаменателя.",[fmt(l),"·",fmt(d),"=",fmt(l*d)],[fmt(r),"·",fmt(d),"=",fmt(r*d)]);add("Сравниваем дробь с целыми числами","Числитель расположен между этими произведениями. Делим на положительный знаменатель.",[fmt(l*d),"<",fmt(n),"<",fmt(r*d)],[fmt(l),"<",t,"<",fmt(r)]);}
      else {add("Находим соседние квадраты","Возводим в квадрат два соседних целых числа.",[fmt(l)+"²","=",fmt(l*l)],[fmt(r)+"²","=",fmt(r*r)]);add("Извлекаем корень","Корень из большего положительного числа больше.",[fmt(l*l),"<",t.rad[0],"<",fmt(r*r)],[fmt(l),"<",t,"<",fmt(r)]);}
      answer=pick(x=>{const a=range(x);return a[0]===l&&a[1]===r;});
    }else if(q.g===3){
      const [l,r]=range(t),root=!!opts[0].rad;
      hint=root?"Возведи границы отрезка в квадрат и сравни с подкоренными числами.":"Умножь границы отрезка на знаменатель каждой дроби и сравни с числителем.";
      add("Определяем границы",root?"Все числа неотрицательные, поэтому можно сравнивать их квадраты.":"Дробь принадлежит отрезку, если она не меньше левой и не больше правой границы.",[fmt(l),"≤","x","≤",fmt(r)],...(root?[[fmt(l*l),"≤","x²","≤",fmt(r*r)]]:[]));
      answer=pick(x=>value(x)>=l&&value(x)<=r);
      opts.forEach((x,i)=>{const ok=i+1===answer;let n,d,lo,hi;if(root){n=num(x.rad[0]);lo=l*l;hi=r*r;}else{n=num(x.num[0]);d=num(x.den[0]);lo=l*d;hi=r*d;}add("Вариант "+(i+1),ok?"Число входит в отрезок.":n<lo?"Число меньше левой границы.":"Число больше правой границы.",[fmt(n),n<lo?"<":n>hi?">":"∈",n<lo?fmt(lo):n>hi?fmt(hi):"["+fmt(lo)+"; "+fmt(hi)+"]"]);});
    }else if(q.g===4){
      const v=value(t),n=num(t.num[0]),d=num(t.den[0]);answer=pick(x=>{const [l,r]=range(x);return l<=v&&v<=r;});const [l,r]=range(opts[answer-1]);
      hint="Раздели числитель на знаменатель и определи, между какими десятыми находится результат.";
      add("Переводим дробь в десятичную","Дробная черта означает деление.",[fmt(n),":",fmt(d),"≈",fmt(v)]);
      add("Проверяем границы","Умножаем границы на положительный знаменатель и сравниваем с числителем.",[fmt(l),"·",fmt(d),"=",fmt(l*d)],[fmt(r),"·",fmt(d),"=",fmt(r*d)],[fmt(l),"<",t,"<",fmt(r)]);
    }else if(q.g===5){
      const a=q.question[0],b=q.question[2],v=value(a),w=value(b),lo=Math.min(v,w),hi=Math.max(v,w);
      hint="Переведи обе дроби в десятичные числа и найди вариант строго между ними.";
      add("Сравниваем дроби","Делим числитель каждой дроби на её знаменатель.",equal(a,v),equal(b,w));
      answer=pick(x=>num(x)>lo&&num(x)<hi);add("Выбираем число между границами","Оно должно быть больше меньшей дроби и меньше большей дроби.",[v<w?a:b,"<",opts[answer-1],"<",v<w?b:a]);
    }else if(q.g===6){
      const l=first[k-1],r=l+1,vars={a:l+.5};
      hint="Посчитай единичные отрезки от нуля до точки a. Разность двух чисел положительна, если первое больше второго.";
      add("Читаем координатную прямую","Расстояние от 0 до 1 — единица. Точка a находится между соседними делениями.",[fmt(l),"<","a","<",fmt(r)]);
      answer=pick(x=>{const [expr,sgn]=x.split(/\s*[<>]\s*/);return signOf(expr,vars)===(x.includes(">")?1:-1);});
      const x=opts[answer-1],m=x.match(/(\w+)\s+−\s+(\w+)\s*([<>])/);
      add("Сравниваем числа","Если первое число больше второго, их разность положительная; если меньше — отрицательная.",[m[1],m[3],m[2]],[x]);
    }else if(q.g===7||q.g===8){
      const v=value(t),arr=points[k-13],i=closest(v,arr),l=Math.floor(v),r=l+1;answer=pick(x=>x===letters[i]);
      hint=q.g===7?"Раздели числитель на знаменатель. Сравни целую и дробную части с расположением точек.":"Найди соседние квадраты, затем уточни положение корня между целыми числами.";
      if(q.g===7)add("Переводим дробь в десятичную","Делим числитель на знаменатель.",equal(t,v));
      else {const low=Math.floor(v*10)/10,high=low+.1;add("Оцениваем квадратный корень","Находим соседние целые числа, а затем уточняем до десятых сравнением квадратов.",[fmt(l*l),"<",t.rad[0],"<",fmt(r*r)],[fmt(low*low),"<",t.rad[0],"<",fmt(high*high)],[fmt(low),"<",t,"<",fmt(high)]);}
      add("Находим точку","Число находится между "+l+" и "+r+". По рисунку ближе всего точка "+letters[i]+": её координата примерно "+fmt(arr[i],2)+".",[fmt(l),"<",t,"<",fmt(r)],[letters[i],"≈",fmt(arr[i],2)]);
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
      hint=q.g===12?"Определи положение точки между десятыми. Переведи варианты ответов в десятичные дроби.":"Посчитай единичные деления, оцени дробную часть координаты и раздели числители вариантов на знаменатели.";
      add("Оцениваем координату","По рисунку точка A находится примерно в положении "+fmt(x,2)+". Это приблизительное значение, а не точная координата.",["A","≈",fmt(x,2)]);
      add("Сравниваем варианты","Делим числитель каждой дроби на её знаменатель.",...opts.map((o,j)=>[""+(j+1)+")",...equal(o,vals[j])]));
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
  const previousLoad=loadSection;
  loadSection=async function(n){const result=await previousLoad(n);if(n===7)repair(FIPI7);return result;};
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
      s.steps.forEach((step,i)=>{const article=el("article","task6-step");article.append(el("h4","",`${i+1}. ${step.title}`),el("p","",step.explanation));for(const formula of step.formulas){const line=el("div","task6-math");line.append(mathRow7(formula));article.append(line);}solPanel.append(article);});
      const final=el("div","task6-final","Ответ: вариант "+s.answer);const line=el("div","task6-math");line.append(mathRow7(q.options[s.answer]));final.append(line);solPanel.append(final);root.hidden=false;
    }catch(error){console.warn("Task 7 solution unavailable",error.message);}
  }
  new MutationObserver(reset).observe(label,{childList:true,characterData:true,subtree:true});reset();
})();
