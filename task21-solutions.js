"use strict";
(()=>{
 const clean=s=>String(s).replace(/-/g,'−'),N=n=>String(Number(n.toFixed(10))).replace('.',','),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1,lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
 const frac=(a,b=1)=>{if(b<0){a=-a;b=-b;}const g=gcd(a,b);a/=g;b/=g;return b===1?String(a):`${a}/${b}`;};
 const rational=(a,b)=>{let g=gcd(a,b),d=Math.abs(b/g);while(d%2===0)d/=2;while(d%5===0)d/=5;return d===1?N(a/b):frac(a,b);};
 const term=(n,v='')=>n===0?'':(n<0?'-':'+')+(Math.abs(n)===1&&v?'':N(Math.abs(n)))+v;
 const poly=(a,b,c)=> (term(a,'x²')+term(b,'x')+term(c)).replace(/^\+/,'')||'0';
 const lin=(a,b)=> (term(a,'x')+term(b)).replace(/^\+/,'')||'0';
 const fac=x=>'('+lin(1,-x)+')';
 const F=(n,d)=>`(${n})/(${d})`;
 function build(q){
  const {id,text}=q,nums=(text.match(/\d+(?:,\d+)?/g)||[]).map(s=>Number(s.replace(',','.'))),blocks=[];let answer,unit='км/ч';
  const note=text=>blocks.push({type:'note',text});
  const math=(...rows)=>rows.forEach(text=>blocks.push({type:'math',text:String(text)}));
  const table=(headers,rows)=>blocks.push({type:'table',headers,rows});
  const movement=rows=>table(['Движение','S, км','V, км/ч','t, ч'],rows);
  const diagram=(kind,data)=>blocks.push({type:'diagram',kind,id,...data});
  const odz=(...rows)=>blocks.push({type:'domain',rows});
  const letX=(desc,restriction)=>{
   note(`Пусть x — ${desc}.`);
   let exclusions=[];
   if(id<=30){let c=nums.at(-1);exclusions=[`x≠-${c}`,`x≠${c}`];}
   else if(id<=40){let v=nums[1];exclusions=[`x≠-${v}`,`x≠${v}`];}
   else if(id<=50||id>=61&&id<=69||id>=159){let d=id>=159?nums[0]:nums[1];exclusions=['x≠0',`x≠-${d}`];}
   else if(id>=70&&id<=79){let slower=text.includes('со скоростью меньше скорости первого'),d=slower?nums[0]:nums[1];exclusions=['x≠0',`x≠${slower?d:-d}`];}
   blocks.push({type:'domain',exclusions,rows:[restriction]});
  };
  const reject=(r,why='не удовлетворяет условию задачи')=>note(`Корень ${clean(typeof r==='string'?r:N(r))} ${why}.`);
  const finalRate=(x,d,fast,subject)=>{if(fast){note(`Найдём ${subject}:`);math(`${N(x)}+${N(d)}=${N(x+d)}`);return x+d;}return x;};
  function quad(a,b,c,allowed,why){
   const g=gcd(gcd(a,b),c),A=a/g,B=b/g,C=c/g;math(poly(a,b,c)+'=0');if(g!==1)math(poly(A,B,C)+'=0');
   const D=B*B-4*A*C;if(D<0)throw Error('Negative discriminant');const r=Math.sqrt(D);if(!Number.isInteger(r))throw Error('Unexpected nonrational roots '+id);const rs=[(-B-r)/(2*A),(-B+r)/(2*A)].sort((a,b)=>a-b),unique=[...new Set(rs)],exact=new Map([[(-B-r)/(2*A),rational(-B-r,2*A)],[(-B+r)/(2*A),rational(-B+r,2*A)]]);
   if(A===1&&Number.isInteger(rs[0])&&Number.isInteger(rs[1]))math(fac(rs[0])+fac(rs[1])+'=0');
   else{math(`a=${A}`,`b=${B}`,`c=${C}`,'D=b²-4ac',`D=(${B})²-4·(${A})·(${C})`,`D=${D}`,`x=(-b±√D)/(2a)`,`x=(${-B}±√${D})/(2·${A})`);}
   unique.forEach((v,i)=>math(`x${unique.length===2?'₁₂'[i]:''}=${exact.get(v)}`));for(const v of unique.filter(v=>!allowed(v)))reject(exact.get(v),why||'не удовлетворяет условию задачи');const valid=unique.filter(allowed);if(valid.length!==1)throw Error('Unexpected root count '+id+': '+unique.join(','));return valid[0];
  }
  // Difference in travel/working times with equal distances or identical workloads.
  function difference(S,d,dt){math(`${F(S,'x')}-${F(S,lin(1,d))}=${dt}`,`${S}(${lin(1,d)})-${S}x=${dt}x(${lin(1,d)})`,`${S*d}=${dt}x(${lin(1,d)})`);return quad(dt,dt*d,-S*d,x=>x>0);}
  if(id<=11){
   const [S,dt,c]=nums;letX('собственная скорость лодки, км/ч',`x>${c}`);movement([['Против течения',S,lin(1,-c),F(S,lin(1,-c))],['По течению',S,lin(1,c),F(S,lin(1,c))]]);note(`По условию обратный путь занял на ${dt} ч меньше. Составим уравнение:`);math(`${F(S,lin(1,-c))}-${F(S,lin(1,c))}=${dt}`,`${S}(${lin(1,c)})-${S}(${lin(1,-c)})=${dt}(x²-${c*c})`,`${2*S*c}=${dt}(x²-${c*c})`,`x²=${N(2*S*c/dt+c*c)}`);const x=Math.sqrt(2*S*c/dt+c*c);math(`x₁=-${N(x)}`,`x₂=${N(x)}`);reject(-x);answer=x;
  }else if(id<=21){
   const [S1,S2,t,c]=nums;letX('собственная скорость баржи, км/ч',`x>${c}`);movement([['По течению',S1,lin(1,c),F(S1,lin(1,c))],['Против течения',S2,lin(1,-c),F(S2,lin(1,-c))]]);note('Суммарное время движения известно. Составим уравнение:');math(`${F(S1,lin(1,c))}+${F(S2,lin(1,-c))}=${t}`,`${S1}(${lin(1,-c)})+${S2}(${lin(1,c)})=${t}(x²-${c*c})`,`${lin(S1+S2,(S2-S1)*c)}=${poly(t,0,-t*c*c)}`);answer=quad(t,-S1-S2,-t*c*c-(S2-S1)*c,x=>x>c);
  }else if(id<=30){
   const [S,R,c]=nums,T=R/c,t=T-1;letX('собственная скорость лодки, км/ч',`x>${c}`);movement([['Плот',R,c,F(R,c)],['Лодка по течению',S,lin(1,c),F(S,lin(1,c))],['Лодка против течения',S,lin(1,-c),F(S,lin(1,-c))]]);note('Плот движется со скоростью течения. Найдём время его движения:');math(`${R}:${c}=${N(T)}`);note('Лодка отплыла на час позже, поэтому её время движения:');math(`${N(T)}-1=${N(t)}`);note('Составим уравнение:');math(`${F(S,lin(1,c))}+${F(S,lin(1,-c))}=${N(t)}`,`${S}(${lin(1,-c)})+${S}(${lin(1,c)})=${N(t)}(x²-${c*c})`,`${2*S}x=${poly(t,0,-t*c*c)}`);answer=quad(t,-2*S,-t*c*c,x=>x>c);
  }else if(id<=40){
   const [S,v,stop,total]=nums,t=total-stop,findFlow=text.includes('Найдите скорость течения');
   if(findFlow){letX('скорость течения реки, км/ч',`0<x<${v}`);movement([['По течению',S,`${v}+x`,F(S,`${v}+x`)],['Против течения',S,`${v}-x`,F(S,`${v}-x`)],['Стоянка','—','—',stop]]);note('Составим уравнение с учётом времени стоянки:');math(`${F(S,`${v}+x`)}+${F(S,`${v}-x`)}+${stop}=${total}`,`${F(S,`${v}+x`)}+${F(S,`${v}-x`)}=${t}`,`${F(2*S*v,`${v*v}-x²`)}=${t}`,`${v*v}-x²=${N(2*S*v/t)}`,`x²=${N(v*v-2*S*v/t)}`);const x=Math.sqrt(v*v-2*S*v/t);math(`x₁=-${N(x)}`,`x₂=${N(x)}`);reject(-x);answer=x;}
   else{letX('собственная скорость теплохода, км/ч',`x>${v}`);movement([['По течению',S,lin(1,v),F(S,lin(1,v))],['Против течения',S,lin(1,-v),F(S,lin(1,-v))],['Стоянка','—','—',stop]]);note('Составим уравнение с учётом стоянки:');math(`${F(S,lin(1,v))}+${F(S,lin(1,-v))}+${stop}=${total}`,`${F(S,lin(1,v))}+${F(S,lin(1,-v))}=${t}`,`${2*S}x=${t}(x²-${v*v})`);answer=quad(t,-2*S,-t*v*v,x=>x>v);}
  }else if(id<=50){
   const [S,d,t]=nums;letX('скорость велосипедиста из А в В, км/ч','x>0');movement([['Из А в В',S,'x',F(S,'x')],['Из В в А',S,lin(1,d),`${F(S,lin(1,d))}+${t}`]]);note('Время обратного пути с учётом остановки равно времени пути из А в В. Составим уравнение:');math(`${F(S,'x')}=${F(S,lin(1,d))}+${t}`);const x=difference(S,d,t);answer=finalRate(x,d,text.endsWith('из В в А.'),'скорость на обратном пути');
  }else if(id<=60){
   const [m,S,v1,v2]=nums,g=gcd(m,60),a=m/g,b=60/g,K=lcm(lcm(v1,v2),b),A=K/v2,B=K/v1,C=K*a/b;
   letX('расстояние от города второго велосипедиста до встречи, км',`0<x<${S}`);note('Переведём время остановки в часы:');math(`${m}:60=${F(a,b)}`);movement([['Первый',`${S}-x`,v1,F(`${S}-x`,v1)],['Второй','x',v2,F('x',v2)]]);note('Первый велосипедист двигался на время остановки меньше второго. Составим уравнение:');math(`${F('x',v2)}-${F(`${S}-x`,v1)}=${F(a,b)}`,`${A===1?'':A}x-${B===1?'':B}(${S}-x)=${N(C)}`,`${lin(A+B,-B*S)}=${N(C)}`,`${A+B}x=${N(C+B*S)}`,`x=${N((C+B*S)/(A+B))}`);answer=(C+B*S)/(A+B);unit='км';
  }else if(id<=69){
   const [S,d,t]=nums;letX('скорость второго автомобиля, км/ч','x>0');movement([['Первый',S,lin(1,d),F(S,lin(1,d))],['Второй',S,'x',F(S,'x')]]);note('Первый автомобиль прибыл раньше второго. Составим уравнение:');const x=difference(S,d,t);answer=finalRate(x,d,true,'скорость первого автомобиля');
  }else if(id<=79){
   const slower=text.includes('со скоростью меньше скорости первого'),d=slower?nums[0]:nums[1],v=slower?nums[1]:nums[0],lim=slower?nums[2]:0,shift=slower?-d:d;letX('скорость первого автомобиля, км/ч',`x>${slower?Math.max(d,lim):0}`);note('Пусть s км — длина половины пути.');odz('s>0');movement([['Первый','2s','x',F('2s','x')],['Второй: 1-я половина','s',slower?lin(1,shift):v,F('s',slower?lin(1,shift):v)],['Второй: 2-я половина','s',slower?v:lin(1,shift),F('s',slower?v:lin(1,shift))]]);note('Автомобили затратили одинаковое время:');math(`${F('2s','x')}=${F('s',v)}+${F('s',lin(1,shift))}`);note('Разделим обе части уравнения на s:');math(`${F(2,'x')}=${F(1,v)}+${F(1,lin(1,shift))}`,`${2*v}(${lin(1,shift)})=x(${lin(1,shift)})+${v}x`);answer=quad(1,shift-v,-2*v*shift,x=>x>0&&x+shift>0&&x>lim,`не удовлетворяет условию x > ${slower?Math.max(d,lim):0}`);
  }else if(id<=88){
   const [remaining,ago,d]=nums,m=60-ago,g=gcd(m,60),a=m/g,b=60/g,x=(a*d-b*remaining)/(b-a);letX('скорость первого бегуна, км/ч','x>0');diagram('circle',{remaining,minutes:m,d,x});note(`За 1 ч первый бегун пробежал x км. Длина круга равна x + ${remaining} км.`);note('Второй бегун закончил первый круг за:');math(`60-${ago}=${m}`,`${m}:60=${F(a,b)}`);note(`Скорость второго бегуна равна x + ${d} км/ч. Составим уравнение:`);math(`${lin(1,remaining)}=${F(a,b)}(${lin(1,d)})`,`${b}(${lin(1,remaining)})=${a}(${lin(1,d)})`,`${lin(b,b*remaining)}=${lin(a,a*d)}`);if(b-a!==1)math(`${lin(b-a,0)}=${a*d-b*remaining}`);math(`x=${N(x)}`);answer=x;
  }else if(id<=98){
   const ds=[nums[0],nums[2],nums[4]],vs=[nums[1],nums[3],nums[5]],ts=ds.map((d,i)=>d/vs[i]),S=ds.reduce((a,b)=>a+b),T=ts.reduce((a,b)=>a+b);diagram('segments',{ds,vs,ts});note('Найдём время на каждом участке пути:');ts.forEach((t,i)=>math(`t${'₁₂₃'[i]}=${ds[i]}:${vs[i]}=${N(t)}`));note('Общий путь, км:');math(`S=${ds.join('+')}=${S}`);note('Общее время движения, ч:');math(`t=${ts.map(N).join('+')}=${N(T)}`);note('Найдём среднюю скорость:');math(`Vср=${F('S','t')}`,`Vср=${F(S,N(T))}=${N(S/T)}`);answer=S/T;
  }else if(id<=108){
   const [a,b]=nums;diagram('halves',{vs:[a,b]});note('Пусть S км — половина пути. Весь путь равен 2S км.');odz('S>0');note('Найдём общее время движения:');math(`t=${F('S',a)}+${F('S',b)}`);note('Найдём среднюю скорость:');math(`Vср=${F('2S',`${F('S',a)}+${F('S',b)}`)}`,`Vср=${F(`2·${a}·${b}`,`${a}+${b}`)}`,`Vср=${N(2*a*b/(a+b))}`);answer=2*a*b/(a+b);
  }else if(id<=128){
   const [a,b,t]=nums,toward=text.includes('навстречу'),rel=toward?a+b:a-b,v=rational(rel*5,18);diagram('train',{a,b,t,toward});note(toward?'Поезд и пешеход движутся навстречу друг другу. Скорости складываем.':'Поезд и пешеход движутся в одном направлении. Из скорости поезда вычитаем скорость пешехода.');math(`Vотн=V₁${toward?'+':'-'}V₂`,`Vотн=${a}${toward?'+':'-'}${b}=${rel}`);note('Переведём скорость из км/ч в м/с:');math(`${rel}:3,6=${v}`);note('За указанное время поезд проходит относительно пешехода расстояние, равное собственной длине.');math('S=Vотн·t',`S=${v.includes('/')?'('+v+')':v}·${t}`,`S=${N(rel*5*t/18)}`);answer=rel*5*t/18;unit='м';
  }else if(id<=138){
   const [m1,m2,p,eqp]=nums,m=m1+m2,total=m*p,sum=2*eqp,coef=m1-m2,right=total-m2*sum,x=right/coef,y=sum-x,first=text.includes('в первом растворе');note('Пусть x % — концентрация первого раствора, y % — второго.');odz('0≤x≤100','0≤y≤100');table(['Раствор','Масса, кг','Конц., %','Кислота, кг'],[['Первый',m1,'x',F(`${m1}x`,100)],['Второй',m2,'y',F(`${m2}y`,100)],['Смесь',m,p,N(total/100)]]);note('Масса кислоты в смеси равна сумме масс кислоты в обоих растворах:');math(`${F(`${m1}x`,100)}+${F(`${m2}y`,100)}=${N(total/100)}`);note('При смешивании равных масс концентрация равна среднему арифметическому исходных концентраций.');math(`${F('x+y',2)}=${eqp}`);note('Умножим первое равенство на 100, второе на 2. Составим систему уравнений:');blocks.push({type:'system',rows:[`${m1}x+${m2}y=${total}`,`x+y=${sum}`]});math(`y=${sum}-x`,`${m1}x+${m2}(${sum}-x)=${total}`,`${m1}x+${m2*sum}-${m2}x=${total}`,`${lin(coef,0)}=${right}`,`x=${N(x)}`,`y=${sum}-${N(x)}`,`y=${N(y)}`);note('Обе концентрации удовлетворяют условию. Найдём массу кислоты в '+(first?'первом':'втором')+' растворе:');math(`${first?m1:m2}·${F(N(first?x:y),100)}=${N(first?m1*x/100:m2*y/100)}`);answer=first?m1*x/100:m2*y/100;unit='кг';
  }else if(id<=158){
   const [fw,dw,known]=nums,f=100-fw,d=100-dw,reverse=text.includes('Сколько требуется свежих'),a=reverse?known*d/f:known,b=reverse?known:known*f/d;diagram('fruit',{fw,dw,f,d,known,reverse,a,b});note('При высушивании испаряется вода, масса сухого вещества сохраняется.');note('Содержание сухого вещества в свежих и высушенных фруктах соответственно:');math(`100%-${fw}%=${f}%`,`100%-${dw}%=${d}%`);note('Найдём массу сухого вещества в '+(reverse?'высушенных':'свежих')+' фруктах:');const dry=known*(reverse?d:f)/100;math(`${known}·${N((reverse?d:f)/100)}=${N(dry)}`);letX('масса '+(reverse?'свежих':'высушенных')+' фруктов, кг','x>0');math(`${N((reverse?f:d)/100)}x=${N(dry)}`,`x=${F(N(dry),N((reverse?f:d)/100))}`,`x=${N(reverse?a:b)}`);answer=reverse?a:b;unit='кг';
  }else if(id<=168){
   const [d,S,t]=nums,first=text.includes('делает первый рабочий?');letX('производительность второго рабочего, деталей в час','x>0');table(['Рабочий','Работа, дет.','Дет./ч','t, ч'],[['Первый',S,lin(1,d),F(S,lin(1,d))],['Второй',S,'x',F(S,'x')]]);note('Первый рабочий выполняет заказ быстрее. Составим уравнение:');const x=difference(S,d,t);answer=finalRate(x,d,first,'производительность первого рабочего');unit='деталей в час';
  }else if(id<=178){
   const [d,S,t]=nums,second=text.includes('пропускает вторая труба, если');letX('производительность первой трубы, л/мин','x>0');table(['Труба','Объём, л','л/мин','t, мин'],[['Первая',S,'x',F(S,'x')],['Вторая',S,lin(1,d),F(S,lin(1,d))]]);note('Первая труба заполняет резервуар дольше. Составим уравнение:');const x=difference(S,d,t);answer=finalRate(x,d,second,'производительность второй трубы');unit='л/мин';
  }else throw Error('Unknown task '+id);
  if(!Number.isFinite(answer))throw Error('Invalid result '+id);return {answer:N(answer),unit,blocks};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={build};return;}
 const label=document.getElementById('label21'),reveal=document.getElementById('revealAnswer21'),answerBtn=document.getElementById('showAnswer21');if(!label||!reveal||!answerBtn||document.getElementById('task21-help'))return;
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 // Native MathML. Keep fractions, powers and subscripts as actual mathematical notation.
 function parse(raw){const s=clean(raw),out=[];let i=0;
  function part(start){if(s[start]==='('){let d=1,j=start+1;for(;j<s.length&&d;j++){if(s[j]==='(')d++;if(s[j]===')')d--;}if(!d)return {v:s.slice(start+1,j-1),end:j,par:true};}const m=s.slice(start).match(/^(?:\d+(?:[,.]\d+)?|[A-Za-z])(?:[²³⁴])?/);return m?{v:m[0],end:start+m[0].length,par:false}:null;}
  while(i<s.length){const p=part(i);if(p&&s[p.end]==='/'){const d=part(p.end+1);if(d){out.push({num:parse(p.v),den:parse(d.v)});i=d.end;continue;}}
   if(p?.par){const power=s[p.end];if(power&&'²³⁴'.includes(power)){out.push({base:['(',...parse(p.v),')'],sup:[String('²³⁴'.indexOf(power)+2)]});i=p.end+1;continue;}out.push('(', ...parse(p.v),')');i=p.end;continue;}
   let m=s.slice(i).match(/^([A-Za-z]|\d+)([²³⁴])/);if(m){out.push({base:[m[1]],sup:[String('²³⁴'.indexOf(m[2])+2)]});i+=m[0].length;continue;}
   m=s.slice(i).match(/^([A-Za-z])([₁₂₃]|ср|отн)/);if(m){out.push({base:[m[1]],sub:[/[₁₂₃]/.test(m[2])?String('₁₂₃'.indexOf(m[2])+1):m[2]]});i+=m[0].length;continue;}
   m=s.slice(i).match(/^√([A-Za-z]|\d+)/);if(m){out.push({rad:[m[1]]});i+=m[0].length;continue;}
   out.push(s[i++]);
  }return out;
 }
 const mathNode=t=>{const m=renderMath8(parse(String(t)));m.setAttribute('display','inline');return m;};
 const row=t=>{const e=el('div','task21-equation');e.append(mathNode(t));return e;};
 function system(rows){const box=el('div','task21-equation'),math=mathElement8('math'),r=mathElement8('mrow'),brace=mathElement8('mo','{'),t=mathElement8('mtable');brace.setAttribute('stretchy','true');brace.setAttribute('fence','true');t.setAttribute('columnalign','left');for(const line of rows){const tr=mathElement8('mtr'),td=mathElement8('mtd');td.append(mathRowNative8(parse(line)));tr.append(td);t.append(tr);}r.append(brace,t);math.append(r);box.append(math);return box;}
 function makeTable(b){const wrap=el('div','task21-table-wrap'),t=el('table','task21-table'),head=el('thead'),hr=el('tr');b.headers.forEach(h=>{const c=el('th','',h);c.scope='col';hr.append(c);});head.append(hr);t.append(head);const tbody=el('tbody');for(const r of b.rows){const tr=el('tr');r.forEach((v,i)=>{const c=el(i===0?'th':'td');if(i===0){c.scope='row';c.textContent=v;}else if(v==='—')c.textContent=v;else c.append(mathNode(v));tr.append(c);});tbody.append(tr);}t.append(tbody);wrap.append(t);return wrap;}
 const sv=(tag,attrs,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt!==undefined)e.textContent=txt;return e;};
 function draw(b){
  const ink='currentColor',blue='var(--task21-blue)',orange='var(--task21-orange)',green='var(--task21-green)',h=b.kind==='circle'?207:b.kind==='fruit'?190:b.kind==='train'?160:142,svg=sv('svg',{viewBox:`0 0 360 ${h}`,class:'task21-diagram',role:'img','aria-label':`Рисунок к задаче ${b.id}`,'data-task':b.id,'data-kind':b.kind});
  const add=(tag,attrs,t)=>svg.append(sv(tag,attrs,t)),line=(x1,y1,x2,y2,c=ink,w=1.6,dash=false)=>add('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'5 4'}:{})}),path=(d,c=ink,w=1.6,dash=false)=>add('path',{d,stroke:c,fill:'none','stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...(dash?{'stroke-dasharray':'5 4'}:{})}),circle=(cx,cy,r,c=ink,fill='none',w=1.6)=>add('circle',{cx,cy,r,stroke:c,fill,'stroke-width':w}),dot=(x,y,c=ink)=>circle(x,y,3.8,c,c,0),txt=(x,y,t,c=ink,size=13,weight=500)=>add('text',{x,y,fill:c,'font-size':size,'font-weight':weight,'text-anchor':'middle','font-family':'system-ui,sans-serif'},t);
  const arrow=(x1,y,x2,c=blue)=>{line(x1,y,x2,y,c,2);const d=x2>x1?1:-1;path(`M${x2-7*d} ${y-4} L${x2} ${y} L${x2-7*d} ${y+4}`,c,2);};
  if(b.kind==='circle'){
   const r=51,y=101,x1=90,x2=270,theta=2*Math.PI*b.x/(b.x+b.remaining),px=x1+r*Math.sin(theta),py=y-r*Math.cos(theta),large=theta>Math.PI?1:0;txt(x1,16,'Первый бегун',ink,13,600);txt(x2,16,'Второй бегун',ink,13,600);txt(x1,35,'Старт / финиш',ink,11);txt(x2,35,'Старт / финиш',ink,11);
   circle(x1,y,r,ink,'none',1);path(`M${x1} ${y-r} A${r} ${r} 0 ${large} 1 ${px} ${py}`,blue,4);path(`M${px} ${py} A${r} ${r} 0 ${large?0:1} 1 ${x1} ${y-r}`,orange,3,true);circle(x2,y,r,blue,'none',4);dot(x1,y-r);dot(px,py,blue);dot(x2,y-r);txt(x1,y+4,'x км',blue,16,600);txt(x2,y+4,`x + ${b.remaining} км`,blue,15,600);txt(26,46,`${b.remaining} км`,orange,12,600);
   // Clockwise movement marker at the right side of each circle.
   for(const cx of [x1,x2])path(`M${cx+r-4} ${y-6} L${cx+r} ${y+3} L${cx+r+4} ${y-6}`,blue,2);
   txt(x1,174,'1 час',ink,14);txt(x2,174,`${b.minutes} мин`,ink,14);txt(180,198,'Одинаковая длина круга',ink,12);
  }else if(b.kind==='segments'||b.kind==='halves'){
   const vs=b.vs,n=vs.length,left=18,right=342,step=(right-left)/n,colors=[blue,orange,green];for(let i=0;i<n;i++){const a=left+i*step,c=a+step;line(a,65,c,65,colors[i],4);txt((a+c)/2,25,b.kind==='halves'?'S км':`${b.ds[i]} км`,ink,14,600);txt((a+c)/2,45,`${vs[i]} км/ч`,colors[i],13);if(b.ts)txt((a+c)/2,90,`${N(b.ts[i])} ч`,ink,13);dot(a);}dot(right);path(`M${left} 106 V114 H${right} V106`,ink,1.3);txt(180,131,'Весь путь',ink,13);
  }else if(b.kind==='train'){
   arrow(25,34,217);txt(121,23,`${b.a} км/ч`,blue,13,600);arrow(b.toward?322:248,34,b.toward?248:322,orange);txt(285,23,`${b.b} км/ч`,orange,13,600);
   for(const x of [25,88]){add('rect',{x,y:47,width:58,height:29,rx:4,fill:'none',stroke:ink,'stroke-width':1.8});line(x+8,56,x+50,56,ink,1);}
   path('M151 47 H192 Q219 47 219 67 V76 H151 Z',ink,1.8);line(160,56,207,56,ink,1);for(const x of [38,70,100,132,165,204])circle(x,79,4,ink,'none',1.5);line(12,86,347,86,ink,1.5);circle(277,58,5.5,ink,'none',1.7);path('M277 64 V81 M277 69 L266 76 M277 69 L288 75 M277 81 L269 93 M277 81 L287 93',ink,1.8);
   path('M25 108 V115 H219 V108',ink,1.3);txt(122,133,'Длина поезда — ?',ink,13);txt(285,113,`t = ${b.t} с`,ink,13);
  }else if(b.kind==='fruit'){
   const baseline=145,H=112,solid=H*b.f/100,dryH=solid/(b.d/100),w=76;const pair=(x,height,wpercent,solidpercent,mass)=>{const top=baseline-height;add('rect',{x,y:top,width:w,height:height-solid,fill:blue,'fill-opacity':.25});add('rect',{x,y:baseline-solid,width:w,height:solid,fill:orange,'fill-opacity':.55});add('rect',{x,y:top,width:w,height,stroke:ink,'stroke-width':1.1,fill:'none'});txt(x+w/2,top-8,mass,ink,13,600);txt(x+w/2,165,`${wpercent}% воды`,blue,12);txt(x+w/2,182,`${solidpercent}% сухого в-ва`,ink,11);};
   pair(43,H,b.fw,b.f,b.reverse?'x кг':`${b.known} кг`);pair(241,dryH,b.dw,b.d,b.reverse?`${b.known} кг`:'x кг');line(119,baseline-solid,241,baseline-solid,orange,1.6,true);txt(180,baseline-solid-22,'Масса сухого',ink,11);txt(180,baseline-solid-8,'вещества та же',ink,11);
  }else throw Error('Unknown illustration '+b.kind);return svg;
 }
 const root=el('section','task6-help');root.id='task21-help';root.hidden=true;const controls=el('div','task21-actions'),btn=el('button','secondary','Показать решение'),panel=el('div','task6-solution');panel.id='task21-solution';panel.hidden=true;btn.id='showSolution21';btn.hidden=true;btn.type='button';btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');answerBtn.before(controls);controls.append(answerBtn,btn);root.append(panel);reveal.after(root);
 function fit(){if(root.hidden||panel.hidden)return;for(const e of panel.querySelectorAll('.task21-equation,.task21-table td')){e.style.fontSize='';const m=e.querySelector('math');if(!m)continue;const cs=getComputedStyle(e),w=e.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),actual=m.getBoundingClientRect().width,size=parseFloat(cs.fontSize);if(w>0&&actual>w){e.style.fontSize=Math.max(12,size*(w-2)/actual)+'px';if(e.scrollWidth>e.clientWidth+1)e.style.fontSize=Math.max(12,parseFloat(e.style.fontSize)*(e.clientWidth-2)/e.scrollWidth)+'px';}}}
 function toggle(open){panel.hidden=!open;btn.textContent=open?'Скрыть решение':'Показать решение';btn.setAttribute('aria-expanded',String(open));if(open)fit();}btn.onclick=()=>toggle(panel.hidden);window.addEventListener('resize',fit,{passive:true});
 function reset(){root.hidden=btn.hidden=true;toggle(false);panel.replaceChildren();if(typeof sequence21==='undefined')return;const q=sequence21[index21];if(!q)return;try{const s=build(q);if(Math.abs(Number(s.answer.replace(',','.'))-Number(q.answer.replace(',','.')))>1e-8)throw Error('Answer mismatch '+s.answer+' / '+q.answer);panel.append(el('h3','','Решение'));for(const b of s.blocks){if(b.type==='note')panel.append(el('p','task21-note',b.text));else if(b.type==='table')panel.append(makeTable(b));else if(b.type==='diagram')panel.append(draw(b));else if(b.type==='system')panel.append(system(b.rows));else if(b.type==='domain'){const box=el('div','task21-domain');if(b.exclusions?.length){box.append(el('strong','','ОДЗ уравнения:'));for(const line of b.exclusions)box.append(row(line));box.append(el('strong','','По условию задачи:'));}else box.append(el('strong','','ОДЗ (по условию задачи):'));for(const line of b.rows)box.append(row(line));panel.append(box);}else panel.append(row(b.text));}const final=el('div','task6-final task21-final');final.append(el('strong','','Ответ:'),mathNode(s.answer),el('span','',s.unit+'.'));panel.append(final);root.hidden=btn.hidden=false;}catch(e){console.warn('Task 21 solution unavailable',q.id,e.message);}}
 new MutationObserver(reset).observe(label,{childList:true,characterData:true,subtree:true});reset();
})();
