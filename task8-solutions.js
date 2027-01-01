"use strict";
(()=>{
  const N=n=>({k:"n",n}),V=n=>({k:"v",n}),B=(k,a,b)=>({k,a,b}),U=(k,a)=>({k,a});
  const norm=s=>String(s).replace(/[−–]/g,"-").replace(",",".");
  const fmt=n=>String(Math.abs(n-Math.round(n))<1e-10?Math.round(n):Number(n.toFixed(10))).replace("-","−").replace(".",",");
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;};
  const F=(n,d)=>({num:Array.isArray(n)?n:[fmt(n)],den:Array.isArray(d)?d:[fmt(d)]});
  const R=t=>({rad:Array.isArray(t)?t:[fmt(t)]});
  const P=(base,exp)=>({base:Array.isArray(base)?base:[String(base)],exp:Array.isArray(exp)?exp:[fmt(exp)]});
  const par=t=>["(",...t,")"];
  const mathEq=(...a)=>a.flatMap((x,i)=>i?["=", ...x]:x);
  const abs=t=>[{abs:t}];
  const numeric=t=>Number(norm(t));
  function parse(tokens){
    const lex=[];
    for(const t of tokens){
      if(typeof t==="string"){
        for(const m of t.replace(/[−–]/g,"-").matchAll(/\d+(?:[,.]\d+)?|[a-z]|[()+−\-·*:|]/g))lex.push(m[0]);
      }else if(t.abs)lex.push(U("abs",parse(t.abs)));
      else if(t.rad)lex.push(U("sqrt",parse(t.rad)));
      else if(t.num)lex.push(B("/",parse(t.num),parse(t.den)));
      else if(t.base)lex.push(B("^",parse(t.base),N(evalAst(parse(t.exp||t.sup)))));
      else if(t.sup)lex.push({post:numeric(t.sup.join(""))});
      else throw Error("Unknown token");
    }
    let i=0;
    function atom(){
      let a;const t=lex[i++];
      if(t==="("){a=sum();if(lex[i++]!==")")throw Error("Missing )");}
      else if(t==="|"){a=U("abs",sum());if(lex[i++]!=="|")throw Error("Missing |");}
      else if(t==="-")a=U("neg",atom());
      else if(typeof t==="object"&&t.k)a=t;
      else if(typeof t==="string"&&/^\d/.test(t))a=N(numeric(t));
      else if(typeof t==="string"&&/^[a-z]$/.test(t))a=V(t);
      else throw Error("Invalid atom "+t);
      while(lex[i]&&typeof lex[i]==="object"&&"post" in lex[i])a=B("^",a,N(lex[i++].post));
      return a;
    }
    function prod(){let a=atom();while(i<lex.length&&lex[i]!==")"&&lex[i]!=="|"&&lex[i]!=="+"&&lex[i]!=="-"){const op=lex[i];if(["·","*",":"].includes(op))i++;else if(!(typeof op==="object"&&op.k||op==="("||typeof op==="string"&&/^[a-z0-9]/.test(op)))throw Error("Invalid product");a=B(op===":"?"/":"*",a,atom());}return a;}
    function sum(){let a=prod();while(lex[i]==="+"||lex[i]==="-"){const op=lex[i++];a=B(op,a,prod());}return a;}
    const a=sum();if(i!==lex.length)throw Error("Incomplete parse");return a;
  }
  function evalAst(t,env={}){
    switch(t.k){case "n":return t.n;case "v":return env[t.n];case "neg":return -evalAst(t.a,env);case "abs":return Math.abs(evalAst(t.a,env));case "sqrt":return Math.sqrt(evalAst(t.a,env));case "+":return evalAst(t.a,env)+evalAst(t.b,env);case "-":return evalAst(t.a,env)-evalAst(t.b,env);case "*":return evalAst(t.a,env)*evalAst(t.b,env);case "/":return evalAst(t.a,env)/evalAst(t.b,env);case "^":return evalAst(t.a,env)**evalAst(t.b,env);default:throw Error(t.k);}
  }
  function split(q){
    let expression=[],condition=[],found=false;
    for(const t of q.tokens){if(typeof t==="string"&&!found&&t.includes("при")){const [a,b]=t.split("при");if(a.trim())expression.push(a);if(b.trim())condition.push(b);found=true;}else(found?condition:expression).push(t);}
    const str=condition.map(t=>typeof t==="string"?t:t.rad?"Q"+t.rad.join(""):t.num?"["+t.num.join("")+"/"+t.den.join("")+"]":"").join("").replace(/\s/g,"").replace(/и/g,";"),env={},exact={};
    for(const m of str.matchAll(/([abxy])=([^;]+)/g)){
      const key=m[1],s=norm(m[2]),f=s.match(/^(-?\d*)\[(\d+)\/(\d+)\]$/);
      if(f){const whole=Number(f[1]||0),n=whole*Number(f[3])+Number(f[2]),d=Number(f[3]);env[key]=n/d;exact[key]={n,d};}
      else if(s.startsWith("Q"))env[key]=Math.sqrt(Number(s.slice(1)));
      else {env[key]=Number(s);exact[key]={n:Number(s),d:1};}
    }
    return {expression,ast:parse(expression),env,exact};
  }
  function render(t){
    switch(t.k){
      case "n":return [fmt(t.n)];case "v":return [t.n];case "neg":return ["−",...render(t.a)];
      case "sqrt":return [R(render(t.a))];case "/":return [F(render(t.a),render(t.b))];
      case "^":{let b=render(t.a);if(!["n","v"].includes(t.a.k)||t.a.k==="n"&&t.a.n<0)b=par(b);return [P(b,render(t.b))];}
      case "*":return [...(t.a.k==="+"||t.a.k==="-"?par(render(t.a)):render(t.a)),"·",...(t.b.k==="+"||t.b.k==="-"?par(render(t.b)):render(t.b))];
      case "+":case "-":return [...render(t.a),t.k==="-"?"−":"+",...render(t.b)];
    }
  }
  function nestedPower(t){if(t.k==="^"&&t.a.k==="^")return B("^",t.a.a,N(t.a.b.n*t.b.n));if(t.b)return B(t.k,nestedPower(t.a),nestedPower(t.b));if(t.a)return U(t.k,nestedPower(t.a));return t;}
  function parts(t,k="*"){return t.k===k?[...parts(t.a,k),...parts(t.b,k)]:[t];}
  function replaceNum(t,dict){if(t.k==="n"&&dict[t.n])return dict[t.n];if(t.k==="n"||t.k==="v")return t;if(t.k==="^")return B("^",replaceNum(t.a,dict),t.b);return t.b?B(t.k,replaceNum(t.a,dict),replaceNum(t.b,dict)):U(t.k,replaceNum(t.a,dict));}
  // Keep the exponent arithmetic, including negative exponents and powers of powers.
  function collect(t,variables){
    const map=new Map();let cn=1,cd=1;
    function go(x,sg=1,factors=[]){
      const p=sg*factors.reduce((a,b)=>a*b,1);
      if(x.k==="^"){go(x.a,sg,[x.b.n,...factors]);return;}
      if(x.k==="*"){go(x.a,sg,factors);go(x.b,sg,factors);return;}
      if(x.k==="/"){go(x.a,sg,factors);go(x.b,-sg,factors);return;}
      if(x.k==="neg"){if(p%2)cn=-cn;go(x.a,sg,factors);return;}
      if(x.k==="n"&&variables){if(p>=0)cn*=x.n**p;else cd*=x.n**(-p);return;}
      if(x.k==="n"&&x.n===1)return;
      if(x.k!=="v"&&x.k!=="n")throw Error("Non-monomial: "+x.k);
      const base=String(x.n),term={sg,factors:factors.length?factors:[1],value:p};
      if(!map.has(base))map.set(base,[]);map.get(base).push(term);
    }
    go(t);const g=gcd(cn,cd);return {map,cn:cn/g,cd:cd/g};
  }
  const expSum=a=>a.reduce((n,t)=>n+t.value,0);
  function exponent(a){
    const out=[];
    a.forEach((t,i)=>{
      const negative=t.factors[0]<0,compound=t.factors.length>1;
      if(i)out.push(t.sg<0?"−":"+");else if(t.sg<0)out.push("−");
      const ft=t.factors.flatMap((f,j)=>j?["·",...(f<0?par([fmt(f)]):[fmt(f)])]:[fmt(f)]);
      out.push(...(negative&&(i||t.sg<0)?par(ft):ft));
    });return out;
  }
  const times=items=>items.flatMap((t,i)=>i?["·",...t]:t);
  function monomial(data,mode="simple",env=null){
    const top=[],bottom=[];
    if(data.cn!==1||!data.map.size)top.push([fmt(data.cn)]);
    if(data.cd!==1)bottom.push([fmt(data.cd)]);
    for(const [b,terms] of data.map){
      const p=expSum(terms);
      if(mode==="arithmetic"){top.push([P([b],exponent(terms))]);continue;}
      if(!p)continue;
      const base=env?[fmt(env[b])]:[b],arr=p<0?bottom:top,ex=Math.abs(p);
      arr.push(ex===1?base:[P(base,ex)]);
    }
    const nt=top.length?times(top):["1"],dt=times(bottom);
    return bottom.length?[F(nt,dt)]:nt;
  }
  function monomialValue(data,env){let n=data.cn/data.cd;for(const [b,t] of data.map)n*=(b in env?env[b]:Number(b))**expSum(t);return n;}
  function halve(data){const m=new Map();for(const [b,a] of data.map){const n=expSum(a);if(n%2)throw Error("Odd root exponent");m.set(b,[{sg:1,factors:[n/2],value:n/2}]);}return{map:m,cn:Math.sqrt(data.cn),cd:Math.sqrt(data.cd)};}

  // Preserve the factors under the radical instead of jumping to the simplified result.
  function rootFactors(data,mode,productCoefficient=false){
    const top=[],bottom=[];
    const coeff=(n)=>mode==="radical"?[R(n)]:[fmt(Math.sqrt(n))];
    if(productCoefficient&&data.cd!==1){
      const frac=F(data.cn,data.cd);
      top.push(mode==="radical"?[R([frac])]:[F(Math.sqrt(data.cn),Math.sqrt(data.cd))]);
    }else{
      if(data.cn!==1)top.push(coeff(data.cn));
      if(data.cd!==1)bottom.push(coeff(data.cd));
    }
    for(const [b,terms] of data.map){
      const p=expSum(terms),e=Math.abs(p);if(!p)continue;
      const out=p<0?bottom:top;
      if(mode==="radical")out.push([R([P([b],e)])]);
      else if(mode==="halving")out.push(abs([P([b],[fmt(e),":","2"])]));
      else if(mode==="absolute"){const t=e===2?[b]:[P([b],e/2)];out.push((e/2)%2?abs(t):t);}
    }
    const a=top.length?times(top):["1"],d=times(bottom);
    return bottom.length?[F(a,d)]:a;
  }
  const rules={
    powers:["Свойства степеней",[[P(["a"],["m"]),"·",P(["a"],["n"]),"=",P(["a"],["m","+","n"])],[F([P(["a"],["m"])],[P(["a"],["n"])]),"=",P(["a"],["m","−","n"])],[P(par([P(["a"],["m"])]),["n"]),"=",P(["a"],["m","·","n"])]]],
    root:["При извлечении квадратного корня показатель степени делим на 2.",[[R([P(["a"],["n"])]),"=",P(["a"],["n",":","2"]),",","a",">","0"]]],
    rootProduct:["Свойство квадратного корня",[[R(["a"]),"·",R(["b"]),"=",R(["a","·","b"])]]],
    rootFraction:["Корень из дроби",[[F([R(["a"])],[R(["b"])]),"=",R([F(["a"],["b"])])]]],
    squareRoot:["Квадрат корня",[[P(par([R(["a"])]),2),"=","a"]]],
    conjugate:["Разность квадратов",[[par(["a","−","b"])[0],"a","−","b",")","·","(","a","+","b",")","=",P(["a"],2),"−",P(["b"],2)]]],
    powerProduct:["Степень произведения",[[P(par(["a","·","b"]),["n"]),"=",P(["a"],["n"]),"·",P(["b"],["n"])]]],
    negative:["Отрицательный показатель",[[P(["a"],["−","n"]),"=",F(["1"],[P(["a"],["n"])])]]],
  };
  function build(q){
    const {expression,ast,env,exact}=split(q),id=q.id,rows=[];
    let rule,answer;
    const chain=(...ts)=>{for(const t of ts){if(!t||!t.length)continue;if(!rows.length||JSON.stringify(rows.at(-1))!==JSON.stringify(t))rows.push(t);}};
    const start=()=>chain(expression);
    if(id<=69||id>=213){
      const variable=id<=69;let transformed=ast;
      if(id>=213&&id<=217){
        const dict={21:B("*",N(3),N(7)),63:B("*",N(7),N(9)),15:B("*",N(3),N(5)),24:B("*",N(8),N(3))};transformed=replaceNum(ast,dict);
      }
      if(id>=228&&id<=237){
        const base=ast.a.a.n,den=ast.b.n,p=Math.round(Math.log(den)/Math.log(base));transformed=B("/",ast.a,B("^",N(base),N(p)));
      }
      rule=(id>=248&&id<=257||[34,43,45,47,53,60,61,62,64,67,213,214,215,217].includes(id))?rules.powerProduct:id>=258?rules.negative:rules.powers;
      const data=collect(transformed,variable);start();if(transformed!==ast)chain(render(transformed));
      if((id>=29&&id<=69||id>=213&&id<=217||id>=248&&id<=257)&&transformed.k==="/"){chain([F(monomial(collect(transformed.a,variable)),monomial(collect(transformed.b,variable)))]);}
      if(id>=218&&id<=227||id>=238&&id<=247)chain(render(nestedPower(transformed)));
      if(id>=258){const a=ast.a.b,b=ast.b.b;chain([F([P(render(a.a),-a.b.n)],render(b))]);}
      if(rule===rules.powers){
        const has=(t,k)=>!!t&&(t.k===k||has(t.a,k)||has(t.b,k));
        const nested=t=>!!t&&(t.k==="^"&&has(t.a,"^")||nested(t.a)||nested(t.b));
        const forms=rule[1].filter((_,i)=>i===0?has(transformed,"*"):i===1?has(transformed,"/"):nested(transformed));
        if(forms.length)rule=[rule[0],forms];
      }
      chain(monomial(data,"arithmetic"),monomial(data));
      if(variable)chain(monomial(data,"simple",env));
      answer=monomialValue(data,env);chain([fmt(answer)]);
    }else if(id<=114){
      const data=collect(ast.a,true),root=halve(data),productCoefficient=id>=93&&id<=102;
      const multiple=[...data.map.values()].some(t=>t.length>1||t.some(x=>x.factors.length>1));
      const formulaProduct=[R(["a","·","b"]),"=",R(["a"]),"·",R(["b"])];
      const formulaFraction=[R([F(["a"],["b"])]),"=",F([R(["a"])],[R(["b"])])];
      const formulaPower=[R([P(["a"],["2","n"])]),"=",...abs([P(["a"],["2","n",":","2"])]),"=",...abs([P(["a"],["n"])])];
      const powerRules=multiple?(id>=103?[rules.powers[1][0]]:[rules.powers[1][1]]):[];
      rule=["Извлекаем корень из каждого множителя; показатели степеней делим на 2. Переменные положительны — модули раскрываем без смены знака.",[...powerRules,formulaProduct,...(data.cd!==1||productCoefficient?[formulaFraction]:[]),formulaPower]];
      start();
      if(id>=103){
        const normalized=parts(ast.a).map(t=>t.k==="^"&&t.a.k==="neg"?B("^",t.a.a,t.b):t);
        chain([R(times(normalized.map(render)))]);
      }
      if(multiple)chain([R(monomial(data,"arithmetic"))],[R(monomial(data))]);
      // Compact chain: simplify the radical, extract the root, and only then substitute.
      chain(rootFactors(data,"absolute",productCoefficient));
      if(!Object.values(env).every(x=>x>0))throw Error("Nonpositive root variables");
      chain(monomial(root,"simple",env));
      answer=monomialValue(root,env);chain([fmt(answer)]);
    }else if(id<=133){
      const a2=evalAst(ast.a,{a:1,b:0}),b2=evalAst(ast.a,{a:0,b:1}),mid=evalAst(ast.a,{a:1,b:1})-a2-b2;
      const A=Math.sqrt(a2),Bv=Math.sqrt(b2)*(mid<0?-1:1);
      const sign=Bv<0?"−":"+",linear=[...(A===1?[]:[fmt(A)]),"a",sign,...(Math.abs(Bv)===1?[]:[fmt(Math.abs(Bv))]),"b"];
      rule=["Квадрат суммы или разности",[[R([P(["a"],2),"±","2","a","b","+",P(["b"],2)]),"=",R([P(par(["a","±","b"]),2)]),"=",...abs(["a","±","b"])]]];
      start();chain([R([P(par(linear),2)])],abs(linear));
      const fracValue=(x)=>x.d===1?[fmt(x.n)]:[F(x.n,x.d)],a=exact.a,b=exact.b;
      const av=a.n/a.d,bv=b.n/b.d;
      const x1={n:A*a.n,d:a.d},x2={n:Bv*b.n,d:b.d};
      const aTokens=fracValue(a),bTokens=fracValue(b);
      chain(abs([...(A===1?[]:[fmt(A),"·"]),...(av<0?par(aTokens):aTokens),sign,...(Math.abs(Bv)===1?[]:[fmt(Math.abs(Bv)),"·"]),...(bv<0?par(bTokens):bTokens)]));
      const D=x1.d/gcd(x1.d,x2.d)*x2.d,nn=x1.n*(D/x1.d)+x2.n*(D/x2.d);
      if(D!==1)chain(abs([F([fmt(x1.n*(D/x1.d)),x2.n<0?"−":"+",fmt(Math.abs(x2.n*(D/x2.d)))],D)]));
      else chain(abs([fmt(x1.n),x2.n<0?"−":"+",fmt(Math.abs(x2.n))]));
      answer=Math.abs(nn/D);chain(abs([fmt(nn/D)]),[fmt(answer)]);
    }else if(id<=156){
      const a=evalAst(ast.a.a.a),b=evalAst(ast.a.b.a),c=evalAst(ast.b.a),op=ast.a.k==="-"?"−":"+";
      rule=["Раскрываем скобки и умножаем корни",[[ "(",R(["a"]),"±",R(["b"]),")","·",R(["c"]),"=",R(["a","·","c"]),"±",R(["b","·","c"])]]];
      start();chain([R([fmt(a),"·",fmt(c)]),op,R([fmt(b),"·",fmt(c)])],[R(a*c),op,R(b*c)],[fmt(Math.sqrt(a*c)),op,fmt(Math.sqrt(b*c))]);answer=Math.sqrt(a*c)+(op==="+"?1:-1)*Math.sqrt(b*c);chain([fmt(answer)]);
    }else if(id<=168){
      const a=evalAst(ast.a.a),b=evalAst(ast.b.a);rule=rules.rootProduct;start();chain([R([...render(ast.a.a),"·",fmt(b)])]);const f=evalAst(parts(ast.a.a)[0]),remainder=a*b/(f*f),g=Math.sqrt(remainder);if(Number.isInteger(g)){chain([R([P([fmt(f)],2),"·",fmt(remainder)])],[fmt(f),"·",fmt(g)]);}else chain([R(a*b)]);answer=Math.sqrt(a*b);chain([fmt(answer)]);
    }else if(id<=172){
      const A=ast.a.b,Bv=ast.b.b,op=ast.k==="-"?"−":"+";
      const aa=render(A),bb=render(Bv);
      const rad=A.a.k==="sqrt"?evalAst(A.a.a):evalAst(A.b.a),c=A.a.k==="sqrt"?evalAst(A.b):evalAst(A.a),rootFirst=A.a.k==="sqrt";
      const n=2*c,d=rootFirst?rad-c*c:c*c-rad;
      rule=rules.conjugate;start();
      chain([F([...par(bb),op,...par(aa)],[...par(aa),"·",...par(bb)])]);
      const upper=rootFirst?[fmt(c),"+",fmt(c)]:[fmt(c),"+",fmt(c)];
      const bottom=rootFirst?[rad?P(par([R(rad)]),2):"0","−",P([fmt(c)],2)]:[P([fmt(c)],2),"−",P(par([R(rad)]),2)];
      chain([F(upper,bottom)],[F(n,[fmt(rootFirst?rad:c*c),"−",fmt(rootFirst?c*c:rad)])],[F(n,d)]);
      answer=n/d;chain([fmt(answer)]);
    }else if(id<=182){
      const p=parts(ast.a),a=evalAst(p[0].a),b=evalAst(p[1].a),c=evalAst(ast.b.a);
      rule=rules.rootFraction;start();chain([R([F([fmt(a),"·",fmt(b)],[fmt(c)])])],[R(a*b/c)]);answer=Math.sqrt(a*b/c);chain([fmt(answer)]);
    }else if(id<=202){
      const numeratorPower=ast.a.k==="^",power=numeratorPower?ast.a:ast.b,ps=parts(power.a),coef=evalAst(ps[0]),rad=evalAst(ps[1].a),other=evalAst(numeratorPower?ast.b:ast.a);
      rule=["Квадрат произведения",[[P(par(["k",R(["a"])]),2),"=",P(["k"],2),"·","a"]]];
      start();chain([numeratorPower?F([P([fmt(coef)],2),"·",fmt(rad)],[fmt(other)]):F([fmt(other)],[P([fmt(coef)],2),"·",fmt(rad)])]);
      const n=coef*coef*rad;chain([numeratorPower?F(n,other):F(other,n)]);const g=gcd(n,other);if(g>1&&n/g!==1&&other/g!==1)chain([numeratorPower?F(n/g,other/g):F(other/g,n/g)]);answer=numeratorPower?n/other:other/n;chain([fmt(answer)]);
    }else if(id<=207){
      const all=parts(ast),coef=all.filter(t=>t.k==="n").map(t=>t.n),rad=all.filter(t=>t.k==="sqrt").map(t=>evalAst(t.a)),c=coef.reduce((a,b)=>a*b,1),p=rad.reduce((a,b)=>a*b,1);
      rule=rules.rootProduct;start();chain([...times(coef.map(n=>[fmt(n)])),"·",R(times(rad.map(n=>[fmt(n)])))],[fmt(c),"·",R(times(rad.map(n=>[fmt(n)])))],[fmt(c),"·",R([P([fmt(Math.sqrt(p))],2)])],[fmt(c),"·",fmt(Math.sqrt(p))]);answer=c*Math.sqrt(p);chain([fmt(answer)]);
    }else if(id<=212){
      const a=ast.a.a.n,n=ast.a.b.n;rule=rules.root;start();
      if(n%2===0){chain([P([fmt(a)],[fmt(n),":","2"])],[P([fmt(a)],n/2)]);answer=a**(n/2);}
      else {const b=Math.sqrt(a);chain([R([P(par([P([fmt(b)],2)]),n)])],[R([P([fmt(b)],[fmt(2),"·",fmt(n)])])],[R([P([fmt(b)],2*n)])],[P([fmt(b)],[fmt(2*n),":","2"])],[P([fmt(b)],n)]);answer=b**n;}
      chain([fmt(answer)]);
    }
    if(!rule||!Number.isFinite(answer)||Math.abs(evalAst(ast,env)-answer)>1e-6*Math.max(1,Math.abs(answer)))throw Error("Calculation mismatch "+id);
    for(const row of rows){const val=evalAst(parse(row),env);if(!Number.isFinite(val)||Math.abs(val-answer)>1e-6*Math.max(1,Math.abs(answer)))throw Error("Invalid transformation "+id);}
    return {rule,rows,answer:fmt(answer)};
  }
  if(typeof module!=="undefined"&&module.exports){module.exports={build};return;}
  const feedback=document.getElementById("feedback8");
  if(!feedback||typeof renderTask8!=="function")return;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const root=el("section","task6-help");root.id="task8-help";root.hidden=true;
  const controls=el("div","task6-help-controls"),hintBtn=el("button","task6-help-btn","💡 Подсказка"),solBtn=el("button","task6-help-btn task6-help-primary","Показать решение"),hint=el("div","task6-hint"),sol=el("div","task6-solution");
  sol.id="task8-solution";hint.id="task8-hint";controls.append(hintBtn,solBtn);root.append(controls,hint,sol);feedback.after(root);
  for(const [b,p,show,hide] of [[hintBtn,hint,"💡 Подсказка","Скрыть подсказку"],[solBtn,sol,"Показать решение","Скрыть решение"]]){
    b.type="button";p.hidden=true;b.setAttribute("aria-expanded","false");b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute("aria-expanded",String(!p.hidden));b.textContent=p.hidden?show:hide;if(!sol.hidden)fitChain();};
  }
  const math=t=>{const m=renderMath8(t);m.setAttribute("display","inline");return m;};
  const line=t=>{const l=el("div","task6-math task8-math");l.append(math(t));return l;};
  function equationChain(rows){const wrap=el("div","task8-equation-chain");for(const [i,t] of rows.entries()){const part=el("span","task8-equation-part");part.append(math(i?["=",...t]:t));wrap.append(part);}return wrap;}
  function fitChain(){if(sol.hidden)return;const wrap=sol.querySelector(".task8-equation-chain");if(!wrap||!wrap.clientWidth)return;const available=wrap.clientWidth;for(const part of wrap.children){part.style.fontSize="";const m=part.firstElementChild,base=parseFloat(getComputedStyle(part).fontSize),w=m.getBoundingClientRect().width;if(w>available-1)part.style.fontSize=Math.floor(base*(available-2)/w*10)/10+"px";}}
  if(typeof ResizeObserver==="function"){let previous=0;new ResizeObserver(()=>{const w=sol.clientWidth;if(w&&w!==previous){previous=w;fitChain();}}).observe(sol);}else window.addEventListener("resize",fitChain);
  function renderRule(parent,r){parent.append(el("strong","",r[0]));for(const f of r[1])parent.append(line(f));}
  function reset(){
    root.hidden=true;hint.hidden=sol.hidden=true;hintBtn.textContent="💡 Подсказка";solBtn.textContent="Показать решение";hintBtn.setAttribute("aria-expanded","false");solBtn.setAttribute("aria-expanded","false");hint.replaceChildren();sol.replaceChildren();
    const q=sequence8[index8];if(!q)return;
    try{const s=build(q);if(Math.abs(numeric(s.answer)-numeric(q.answer))>1e-8)throw Error("Answer mismatch "+q.id);
      renderRule(hint,s.rule);
      sol.append(el("h3","","Решение"),equationChain(s.rows),el("div","task6-final","Ответ: "+s.answer));root.hidden=false;
    }catch(error){console.warn("Task 8 solution unavailable",error.message);}
  }
  const original=renderTask8;renderTask8=function(...args){const result=original.apply(this,args);reset();return result;};reset();
})();
