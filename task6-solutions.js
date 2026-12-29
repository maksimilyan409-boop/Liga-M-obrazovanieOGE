(function () {
  "use strict";
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fmt = n => String(n).replace("-", "−").replace(".", ",");
  const frac = (n, d) => ({ num: Array.isArray(n) ? n : [fmt(n)], den: Array.isArray(d) ? d : [fmt(d)] });
  const rational = (n, d) => { if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d <= 0) throw Error("Invalid fraction"); return [n, d]; };
  const extract = t => rational(Number(t.num[0]), Number(t.den[0]));
  const decimal = s => { const [a, b = ""] = String(s).replace(",", ".").split("."); return [Number(a + b), b.length]; };
  const scaleText = p => p === 1 ? "10" : String(10 ** p);
  const numberOfPlaces = p => p === 1 ? "один знак" : p >= 2 && p <= 4 ? p + " знака" : p + " знаков";
  const digits = p => p === 1 ? "одну цифру" : p >= 2 && p <= 4 ? p + " цифры" : p + " цифр";
  const displayDecimal = (n, p) => {
    const sign = n < 0 ? "−" : ""; const s = String(Math.abs(n)).padStart(p + 1, "0");
    return sign + (p ? (s.slice(0, -p) + "," + s.slice(-p)).replace(/0+$/, "").replace(/,$/, "") : s);
  };


  // Keep the decimal comma and place values aligned, including trailing zeros.
  function fixedDecimal(n,p) {
    const digits=String(Math.abs(n)).padStart(p+1,"0");
    return p?digits.slice(0,-p)+","+digits.slice(-p):digits;
  }
  function column(rows) {
    const width=Math.max(...rows.map(r=>String(r.text).length));
    return {column:rows.map(r=>({text:(r.op||" ").padEnd(2)+String(r.text).padStart(width," "),rule:!!r.rule,result:!!r.result}))};
  }
  function placeSteps(a,b,p,plus) {
    const A=String(a).padStart(p+1,"0").split("").map(Number).reverse();
    const B=String(b).padStart(A.length,"0").split("").map(Number).reverse();
    const places=["десятых","единиц","десятков","сотен","тысяч"];
    let carry=0, lines=[];
    for(let i=0;i<Math.max(A.length,B.length);i++){
      const x=A[i]||0,y=B[i]||0,place=i>=p?places[i-p+1]||"следующего разряда":i===p-1?"десятых":"дробного разряда";
      if(plus){
        const total=x+y+carry;
        lines.push("В разряде "+place+": "+x+" + "+y+(carry?" + "+carry:"")+" = "+total+". "+(total>=10?"Пишем "+total%10+", переносим 1 в следующий разряд.":"Пишем "+total+"."));
        carry=Math.floor(total/10);
      }else{
        if(x<y){
          let j=i+1;while(j<A.length&&!A[j]){A[j]=9;j++;}
          if(j<A.length)A[j]--;lines.push("В разряде "+place+": "+x+" меньше "+y+". Занимаем единицу из старшего разряда: "+(x+10)+" − "+y+" = "+(x+10-y)+".");
        }else lines.push("В разряде "+place+": "+x+" − "+y+" = "+(x-y)+".");
      }
    }
    if(plus&&carry)lines.push("Перенесённую единицу записываем в новом старшем разряде.");
    return lines.join(" ");
  }

  function build(q) {
    const steps = [];
    const add = (title, explanation, ...formulas) => steps.push({ title, explanation, formulas });
    let hint = "", answer;
    function finishFraction(n, d) {
      rational(n, d);
      // A decimal denominator (10, 100, etc.) is already ready for conversion.
      const alreadyDecimal = /^10*$/.test(String(d));
      const g = alreadyDecimal ? 1 : gcd(n, d), a = n / g, b = d / g;
      if (g > 1) add("Сокращаем дробь", "Делим числитель и знаменатель на " + g + ". Значение дроби не меняется.", [frac(n,d), "=", frac(a,b)]);
      if (b === 1) { add("Получаем целое число", "Деление на 1 не меняет число.", [frac(a,b), "=", fmt(a)]); answer = fmt(a); return; }
      let p = 1; while (p <= 10 && (10 ** p) % b !== 0) p++;
      if (p > 10) throw Error("Non-terminating decimal: " + q.id);
      const m = (10 ** p) / b;
      answer = displayDecimal(a*m,p);
      add("Записываем десятичную дробь", (m === 1 ? "Знаменатель уже равен " + scaleText(p) + "." : "Домножаем числитель и знаменатель на " + m + ", чтобы получить знаменатель " + scaleText(p) + ".") + " Отделяем запятой справа " + digits(p) + "; лишние нули в конце можно убрать.", m===1 ? [frac(a,b),"=",answer] : [frac(a,b), "=", frac(a*m,10**p), "=", answer]);
    }
    function sumFractions(a,b,c,d,op,target) {
      const D = target || (b / gcd(b,d) * d), k = D/b, l = D/d;
      if (!Number.isInteger(k) || !Number.isInteger(l)) throw Error("Invalid common denominator");
      const conversions=[];
      if(k!==1) conversions.push([frac(a,b),"=",frac([fmt(a),"·",fmt(k)],[fmt(b),"·",fmt(k)]),"=",frac(a*k,D)]);
      if(l!==1) conversions.push([frac(c,d),"=",frac([fmt(c),"·",fmt(l)],[fmt(d),"·",fmt(l)]),"=",frac(c*l,D)]);
      if(conversions.length) add("Приводим к общему знаменателю", "Общий знаменатель — " + D + ". " + (k === 1 ? "Первую дробь не меняем. " : "Числитель и знаменатель первой дроби умножаем на " + k + ". ") + (l === 1 ? "Вторую дробь не меняем." : "Числитель и знаменатель второй дроби умножаем на " + l + "."), ...conversions);
      const n = op === "+" ? a*k+c*l : a*k-c*l;
      add(op === "+" ? "Складываем числители" : "Вычитаем числители", "Знаменатели стали одинаковыми. " + (op === "+" ? "Складываем" : "Вычитаем") + " только числители, знаменатель оставляем прежним." + (n<0 ? " Первое число меньше второго, поэтому результат отрицательный." : ""),
        [frac(a*k,D), op, frac(c*l,D)], ["=", frac([fmt(a*k),op,fmt(c*l)],D), "=",frac(n,D)]);
      return [n,D];
    }
    const t = q.tokens;
    if (t.length === 3 && typeof t[0] === "object" && typeof t[2] === "object") {
      const [a,b] = extract(t[0]), [c,d] = extract(t[2]), op = t[1];
      if (op === "+" || op === "-") {
        hint = q.targetDen ? "Приведи обе дроби к знаменателю " + q.targetDen + ", затем выполни действие с числителями. В ответ запиши только числитель." : "Найди общий знаменатель. Домножай числитель и знаменатель каждой дроби на одно и то же число.";
        const [n,D] = sumFractions(a,b,c,d,op,q.targetDen);
        if (q.targetDen) { answer = fmt(n); add("Записываем числитель", "По условию требуется дробь со знаменателем " + D + ". Не сокращаем её: в ответ записываем только числитель.", [frac(n,D), "→", answer]); }
        else finishFraction(n,D);
      } else if (op === "·" || op === ":") {
        hint = op === ":" ? "Замени деление умножением на обратную вторую дробь: поменяй местами её числитель и знаменатель." : "Умножь числители друг на друга, а знаменатели — друг на друга. Затем сократи результат, если возможно.";
        let x=c,y=d;
        if (op === ":") { x=d; y=c; add("Заменяем деление умножением", "Первую дробь оставляем без изменения. У второй дроби меняем местами числитель и знаменатель.", [frac(a,b), ":", frac(c,d), "=",frac(a,b),"·",frac(x,y)]); }
        add("Умножаем дроби", "Умножаем числитель на числитель, знаменатель на знаменатель.", [frac(a,b),"·",frac(x,y),"=",frac([fmt(a),"·",fmt(x)],[fmt(b),"·",fmt(y)])], ["=",frac(a*x,b*y)]);
        finishFraction(a*x,b*y);
      } else throw Error("Unknown operation");
    } else if (t.length === 1 && typeof t[0] === "string") {
      const m = t[0].match(/^\s*(\d+,\d+)\s*([+−·-])\s*(\d+,\d+)\s*$/);
      if (!m) throw Error("Unknown decimal expression: " + q.id);
      const [a,p] = decimal(m[1]), [b,r] = decimal(m[3]), op = m[2];
      if (op === "·") {
        hint = "Запиши числа без запятых друг под другом. Умножь в столбик, а затем верни запятую, отсчитав суммарное количество цифр после неё в обоих множителях.";
        add("Убираем запятые", "Временно считаем оба множителя целыми числами. Запятая вернётся в окончательный ответ.", [m[1],"→",fmt(a)], [m[3],"→",fmt(b)]);
        const partials=String(b).split("").reverse().map((digit,i)=>({digit:Number(digit),i,product:a*Number(digit)*10**i}));
        const rows=[{text:a},{text:b,op:"×",rule:true},...partials.map((x,i)=>({text:x.product,op:i===partials.length-1&&partials.length>1?"+":"",rule:i===partials.length-1&&partials.length>1})),...(partials.length>1?[{text:a*b,result:true}]:[])];
        if(partials.length===1)rows[rows.length-1].result=true;
        const detail=partials.map(x=>"Умножаем "+a+" на "+x.digit+(x.i?" в разряде "+(x.i===1?"десятков":"выше единиц")+" и сдвигаем результат на "+x.i+" разряд(а) влево: ":" в разряде единиц: ")+a+" · "+x.digit+" = "+a*x.digit+(x.i?" → "+x.product:"")+".").join(" ");
        add("Умножаем в столбик",detail+(partials.length>1?" Складываем неполные произведения.":""),column(rows));
        answer = displayDecimal(a*b,p+r);
        add("Возвращаем запятую","В первом множителе после запятой "+numberOfPlaces(p)+", во втором — "+numberOfPlaces(r)+". Всего "+(p+r)+". Отсчитываем столько цифр справа и ставим запятую.",[fmt(a*b),"→",fixedDecimal(a*b,p+r)],...(fixedDecimal(a*b,p+r)!==answer?[[fixedDecimal(a*b,p+r),"=",answer]]:[]));
      } else {
        const k=Math.max(p,r),A=a*10**(k-p),B=b*10**(k-r),plus=op==="+",n=plus?A+B:A-B;
        const reverse=!plus&&n<0, X=reverse?B:A,Y=reverse?A:B;
        const top=fixedDecimal(X,k),bottom=fixedDecimal(Y,k),result=fixedDecimal(Math.abs(n),k);
        hint=plus?"Запиши дроби в столбик: запятая строго под запятой. Складывай справа налево.":"Запиши дроби запятой под запятой. Вычитай справа налево. Если первое число меньше второго, поменяй их местами для вычисления модуля и поставь минус в ответе.";
        add("Записываем дроби в столбик", (reverse?"Первое число меньше второго. Сначала вычтем меньшее из большего и затем поставим минус. ":"") + "Запятые располагаем строго друг под другом; при необходимости дописываем нули после запятой.",column([{text:top},{text:bottom,op:plus?"+":"−",rule:true}]));
        add(plus?"Складываем по разрядам":"Вычитаем по разрядам",placeSteps(X,Y,k,plus)+" Запятую в результате ставим под запятыми исходных чисел.",column([{text:top},{text:bottom,op:plus?"+":"−",rule:true},{text:result,result:true}]));
        answer=displayDecimal(n,k);
        if(reverse)add("Учитываем знак","В исходном выражении из меньшего числа вычитается большее. Поэтому перед результатом ставим минус.",[m[1],"−",m[3],"=",answer]);
        else add("Записываем ответ","Записываем полученное число с запятой. Незначащие нули справа можно убрать.",[m[1],plus?"+":"−",m[3],"=",answer]);
      }
    } else if (t.length === 1 && typeof t[0] === "object") {
      const f=t[0];
      if (f.den.length === 3 && typeof f.den[0] === "object" && typeof f.den[2] === "object" && f.den[1] === "+") {
        hint = "Большая дробная черта означает деление. Сначала полностью вычисли сумму дробей под чертой, затем раздели числитель на полученную дробь.";
        const [a,b]=extract(f.den[0]),[c,d]=extract(f.den[2]),top=Number(f.num[0]);
        add("Разбираем выражение","Перед нами большая дробь: сверху стоит число "+top+", а снизу — сумма двух обыкновенных дробей. Сначала вычисляем весь знаменатель. Только после этого выполняем деление.",[f]);
        const D=b/gcd(b,d)*d,k=D/b,l=D/d;
        const multiples=(n,limit)=>Array.from({length:limit/n},(_,i)=>n*(i+1)).join(", ");
        add("Находим наименьший общий знаменатель","Складывать числители можно только у дробей с одинаковыми знаменателями. Выпишем кратные "+b+" и "+d+" до первого общего числа. Это "+D+".",[fmt(b)+":",multiples(b,D)],[fmt(d)+":",multiples(d,D)],["НОК("+b+"; "+d+")","=",fmt(D)]);
        add("Находим дополнительные множители","Общий знаменатель делим на каждый первоначальный знаменатель. Полученные множители используем и для числителя, и для знаменателя.",[fmt(D),":",fmt(b),"=",fmt(k)],[fmt(D),":",fmt(d),"=",fmt(l)]);
        add("Приводим дроби к общему знаменателю","Умножаем числитель и знаменатель первой дроби на "+k+", а второй — на "+l+". Значения дробей не меняются.",[frac(a,b),"=",frac([fmt(a),"·",fmt(k)],[fmt(b),"·",fmt(k)]),"=",frac(a*k,D)],[frac(c,d),"=",frac([fmt(c),"·",fmt(l)],[fmt(d),"·",fmt(l)]),"=",frac(c*l,D)]);
        const n=a*k+c*l;
        add("Складываем дроби в знаменателе","Теперь знаменатели одинаковые. Складываем числители, а общий знаменатель "+D+" оставляем без изменений.",[frac(a*k,D),"+",frac(c*l,D),"=",frac([fmt(a*k),"+",fmt(c*l)],D),"=",frac(n,D)]);
        const g=gcd(n,D),x=n/g,y=D/g;
        if(g>1)add("Сокращаем полученную дробь","Числитель и знаменатель делятся на "+g+". Делим оба на это число — значение дроби остаётся прежним.",[frac(n,D),"=",frac([fmt(n),":",fmt(g)],[fmt(D),":",fmt(g)]),"=",frac(x,y)]);
        add("Возвращаемся к большой дроби","Вместо всей суммы в знаменателе подставляем полученную дробь. Большая дробная черта означает, что "+top+" нужно разделить на эту дробь.",[f,"=",frac([fmt(top)],[frac(x,y)])],[fmt(top),":",frac(x,y)]);
        add("Заменяем деление умножением","Чтобы разделить на обыкновенную дробь, умножаем на обратную. Переворачиваем только делитель: числитель и знаменатель меняются местами.",[frac(x,y),"→",frac(y,x)],[fmt(top),":",frac(x,y),"=",fmt(top),"·",frac(y,x)]);
        add("Умножаем и получаем обычную дробь","Представляем целое число в виде дроби со знаменателем 1. Умножаем числители между собой и знаменатели между собой.",[frac(top,1),"·",frac(y,x),"=",frac([fmt(top),"·",fmt(y)],["1","·",fmt(x)]),"=",frac(top*y,x)]);
        finishFraction(top*y,x);
      } else {
        const [a,p]=decimal(f.num[0]),[b,r]=decimal(f.den[0]),k=Math.max(p,r),A=a*10**(k-p),B=b*10**(k-r);
        hint = "Умножь делимое и делитель на одинаковую степень 10, чтобы делитель стал целым числом.";
        add("Убираем запятые", "Дробная черта означает деление. Умножаем числитель и знаменатель на " + scaleText(k) + ", не меняя значение дроби.", [frac([f.num[0],"·",scaleText(k)],[f.den[0],"·",scaleText(k)]),"=",frac(A,B)]);
        if (A % B !== 0) finishFraction(A,B);
        else { answer=fmt(A/B); add("Выполняем деление", "Делим целое число на целое. Проверяем умножением.", [fmt(A),":",fmt(B),"=",answer], [answer,"·",fmt(B),"=",fmt(A)]); }
      }
    } else throw Error("Unknown task: " + q.id);
    if (answer === undefined || !steps.length) throw Error("No solution: " + q.id);
    return {hint, steps, answer};
  }

  if (typeof module !== "undefined" && module.exports) { module.exports = {build}; return; }
  if (typeof renderTask6 !== "function" || typeof mathRow !== "function") return;
  const feedback=document.getElementById("feedback6");
  if (!feedback || document.getElementById("task6-help")) return;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const root=el("section","task6-help"); root.id="task6-help"; root.setAttribute("aria-label","Подсказка и решение"); root.hidden=true;
  const controls=el("div","task6-help-controls"), hintBtn=el("button","task6-help-btn","💡 Подсказка"),solBtn=el("button","task6-help-btn task6-help-primary","Показать решение");
  for(const [button,id] of [[hintBtn,"task6-hint"],[solBtn,"task6-solution"]]){button.type="button";button.setAttribute("aria-expanded","false");button.setAttribute("aria-controls",id);}
  const hintPanel=el("div","task6-hint"),solPanel=el("div","task6-solution");hintPanel.id="task6-hint";solPanel.id="task6-solution";hintPanel.hidden=solPanel.hidden=true;
  controls.append(hintBtn,solBtn);root.append(controls,hintPanel,solPanel);feedback.after(root);
  const toggle=(button,panel,showLabel,hideLabel)=>{panel.hidden=!panel.hidden;button.setAttribute("aria-expanded",String(!panel.hidden));button.textContent=panel.hidden?showLabel:hideLabel;};
  hintBtn.onclick=()=>toggle(hintBtn,hintPanel,"💡 Подсказка","Скрыть подсказку");solBtn.onclick=()=>toggle(solBtn,solPanel,"Показать решение","Скрыть решение");
  function reset(){
    hintPanel.hidden=solPanel.hidden=true;hintBtn.textContent="💡 Подсказка";solBtn.textContent="Показать решение";hintBtn.setAttribute("aria-expanded","false");solBtn.setAttribute("aria-expanded","false");
    hintPanel.replaceChildren();solPanel.replaceChildren();root.hidden=true;
    const q=sequence6[index6];if(!q)return;
    try{
      const s=build(q);if(normalizeNumber(s.answer)!==normalizeNumber(q.answer))throw Error("Answer mismatch: "+q.id);
      hintPanel.append(el("strong","","С чего начать"),el("p","",s.hint));
      solPanel.append(el("h3","","Пошаговое решение"));
      s.steps.forEach((step,i)=>{const article=el("article","task6-step");article.append(el("h4","",`${i+1}. ${step.title}`),el("p","",step.explanation));for(const formula of step.formulas){const line=el("div","task6-math");if(formula.column){const table=el("div","task6-column");table.setAttribute("role","img");table.setAttribute("aria-label","Вычисление в столбик: "+formula.column.map(r=>r.text.trim()).join("; "));for(const row of formula.column){table.append(el("div","task6-column-row"+(row.rule?" task6-column-rule":"")+(row.result?" task6-column-result":""),row.text));}line.append(table);}else line.append(mathRow(formula));article.append(line);}solPanel.append(article);});
      solPanel.append(el("div","task6-final","Ответ: "+s.answer));root.hidden=false;
    }catch(error){console.warn("Task 6 solution unavailable",error.message);}
  }
  const original=renderTask6;renderTask6=function(...args){const result=original.apply(this,args);reset();return result;};reset();
})();
