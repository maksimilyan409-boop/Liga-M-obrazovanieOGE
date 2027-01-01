"use strict";
(()=>{
 const clean=x=>Math.abs(x)<1e-10?0:Number(x.toFixed(10));
 const fmt=x=>String(clean(x)).replace("-","−").replace(".",",");
 const num=s=>Number(s.replace("−","-").replace(",","."));
 const sum=xs=>clean(xs.reduce((a,b)=>a+b,0));
 function sequence(first,step,n){const values=[];let current=first;for(let i=0;i<n;i++){values.push(clean(current));current=clean(current+step);}return values;}
 const entries=(values,start=1,suffix="")=>values.map((v,i)=>({label:(i+start)+suffix,value:fmt(v),number:v}));
 const timeEntries=(values,step,unit="")=>values.map((v,i)=>({label:i*step+" мин",value:fmt(v)+unit,number:v}));
 function heightText(x){const value=Number(x.toFixed(2));return (Math.abs(value-x)>1e-9?"≈":"")+fmt(value);}
 function build(q){
   const nums=(q.text.match(/[−-]?\d+(?:,\d+)?/g)||[]).map(num);
   let blocks=[],answer;
   const note=text=>blocks.push({type:"note",text});
   const diagram=(kind,items,opts={})=>blocks.push({type:kind,items,...opts});
   const arithmetic=(parts,result)=>blocks.push({type:"arithmetic",parts,result});
   const addition=values=>arithmetic(values.map((v,i)=>(i?" + ":"")+fmt(v)),fmt(sum(values)));
   const id=q.id;
   if(id<=12){
     const [total,first,step,target]=nums;if(target>total)throw Error("row out of range");
     const values=sequence(first,step,target);note("Каждый следующий ряд: +"+fmt(step)+(step===1?" место.":" места."));
     diagram("cards",entries(values,1," ряд"),{highlight:values.length-1});answer=values.at(-1);
   }else if(id<=24){
     const [n,first,step]=nums,values=sequence(first,step,n);
     note("В каждом следующем ряду на "+fmt(step)+(step===1?" место больше.":" места больше."));
     diagram("doubleTable",entries(values),{headers:["Ряд","Мест"]});
     note("Складываем количество мест во всех рядах.");addition(values);answer=sum(values);
   }else if(id<=36){
     const [total,r1,v1,r2,v2]=nums,count=r2-r1,step=clean((v2-v1)/count);if(count<=0||total<r2)throw Error("row order");
     const unknowns=Array.from({length:count+1},(_,i)=>({label:(r1+i)+" ряд",value:i===0?fmt(v1):i===count?fmt(v2):"?"}));
     diagram("timeline",unknowns,{highlight:count});
     note("Количество переходов между рядами: "+count+".");
     arithmetic([fmt(v2)+" − "+fmt(v1)],fmt(v2-v1));
     arithmetic([fmt(v2-v1)+" : "+count],fmt(step));
     note("За один переход прибавляется "+fmt(step)+" места.");
     const values=sequence(v2,step,total-r2+1);diagram("cards",entries(values,r2," ряд"),{highlight:values.length-1});answer=values.at(-1);
   }else if(id<=58||id===91){
     const [first,step,n]=nums,values=sequence(first,step,n);
     note("За каждую следующую секунду путь увеличивается на "+fmt(step)+" м.");
     diagram("bars",entries(values,1," с"),{unit:"м"});
     note("Складываем расстояния за каждую секунду.");addition(values);answer=sum(values);
   }else if(id<=66){
     const [first,step,n]=nums,values=sequence(first,-step,n);
     note("Каждую следующую секунду автомобиль проезжает на "+fmt(step)+" м меньше.");
     diagram("table",entries(values,1," с").map(v=>({...v,value:v.value+" м"})),{headers:["Время","Путь за секунду"]});
     addition(values);answer=sum(values);
   }else if(id<=78){
     const [first,step]=nums,values=[];let v=first;
     for(let i=0;i<100&&v>0;i++){values.push(v);v=clean(v-step);}
     if(v!==0)throw Error("stop not exact");
     note("Каждую следующую секунду путь уменьшается на "+fmt(step)+" м.");
     diagram("bars",entries([...values,0],1," с"),{unit:"м",highlight:values.length});note("Когда путь за следующую секунду становится равным нулю, машина уже остановилась.");
     note("Складываем расстояния до остановки.");addition(values);answer=sum(values);
   }else if(id<=90){
     const [duration,first,step,t]=nums;if(t>duration)throw Error("time beyond experiment");
     const values=sequence(first,-step,t+1);note("Начальная температура "+fmt(first)+" °C. Каждую минуту уменьшаем её на "+fmt(step)+" °C.");
     diagram("cards",timeEntries(values,1,"°"),{highlight:values.length-1});answer=values.at(-1);
   }else if(id<=102){
     const [first,period,factor,time]=nums,steps=time/period;if(!Number.isInteger(steps))throw Error("fractional interval");
     const values=[first];for(let i=0;i<steps;i++)values.push(clean(values.at(-1)*factor));
     note("Каждые "+period+" мин масса увеличивается в "+factor+" раза.");
     diagram("timeline",timeEntries(values,period," мг"),{operation:"· "+factor,highlight:values.length-1});answer=values.at(-1);
   }else if(id<=113){
     const [meters,div,threshold]=nums,first=clean(meters*100),values=[first];
     for(let i=0;i<100&&values.at(-1)>=threshold;i++)values.push(values.at(-1)/div);
     if(values.at(-1)>=threshold)throw Error("no threshold crossing");
     note("Переводим начальную высоту в сантиметры.");arithmetic([fmt(meters)+" · 100"],fmt(first)+" см");
     note("Высоту каждого следующего отскока делим на "+div+".");
     diagram("bounce",values.map((v,i)=>({label:(i+1)+"-й отскок",value:heightText(v)+" см",number:v})),{highlight:values.length-1});
     note("Зарисовка отскоков схематична.");note("На "+values.length+"-м отскоке высота впервые становится меньше "+fmt(threshold)+" см.");answer=values.length;
   }else if(id<=124){
     const [period,first,time]=nums,steps=time/period;if(!Number.isInteger(steps))throw Error("fractional interval");
     const values=[first];for(let i=0;i<steps;i++)values.push(clean(values.at(-1)/2));
     note("Каждые "+period+" мин масса уменьшается вдвое.");
     diagram("table",timeEntries(values,period," мг"),{headers:["Время","Масса"],highlight:values.length-1});answer=values.at(-1);
   }else throw Error("unknown task");
   if(!Number.isFinite(answer)||Math.abs(answer-num(q.answer))>1e-8)throw Error("answer mismatch #"+id+" "+answer);
   return {blocks,answer:fmt(answer)};
 }
 if(typeof module!=="undefined"&&module.exports){module.exports={build};return;}
 const feedback=document.getElementById("feedback14"),problem=document.getElementById("problem14");
 if(!feedback||!problem||document.getElementById("task14-help"))return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const root=el("section","task6-help");root.id="task14-help";root.hidden=true;
 const controls=el("div","task6-help-controls"),btn=el("button","task6-help-btn task6-help-primary","Показать решение"),panel=el("div","task6-solution");panel.id="task14-solution";panel.hidden=true;btn.type="button";btn.setAttribute("aria-controls",panel.id);btn.setAttribute("aria-expanded","false");btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute("aria-expanded",String(!panel.hidden));btn.textContent=panel.hidden?"Показать решение":"Скрыть решение";};controls.append(btn);root.append(controls,panel);feedback.after(root);
 const ns="http://www.w3.org/2000/svg";
 function svgEl(tag,attrs){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e;}
 function card(item,highlight){const c=el("div","task14-card"+(highlight?" task14-highlight":""));c.append(el("span","task14-label",item.label),el("strong","task14-value",item.value));return c;}
 function grid(b){const g=el("div","task14-diagram task14-grid");g.style.setProperty("--cols",Math.min(b.items.length,7));g.style.setProperty("--mobile-cols",Math.min(b.items.length,4));b.items.forEach((v,i)=>g.append(card(v,i===b.highlight)));return g;}
 function timeline(b){const g=el("div","task14-diagram task14-timeline"+(b.operation?"":" task14-timeline-rows"));b.items.forEach((v,i)=>{const unit=el("div","task14-timeline-unit");if(i){const arrow=el("div","task14-transition");if(b.operation)arrow.append(el("span","",b.operation));arrow.append(el("span","task14-arrow","→"));unit.append(arrow);}unit.append(card(v,i===b.highlight));g.append(unit);});return g;}
 function table(b){
   const wrap=el("div","task14-diagram task14-table-wrap"),t=el("table","task14-table"),head=el("thead"),tr=el("tr");
   const headers=b.type==="doubleTable"?[...b.headers,...b.headers]:b.headers;
   headers.forEach(v=>{const th=el("th","",v);th.scope="col";tr.append(th);});head.append(tr);t.append(head);
   const body=el("tbody"),half=Math.ceil(b.items.length/2),n=b.type==="doubleTable"?half:b.items.length;
   for(let i=0;i<n;i++){const row=el("tr",i===b.highlight?"task14-highlight":"");const add=v=>{row.append(el("td","",v?.label||""),el("td","",v?.value||""));};add(b.items[i]);if(b.type==="doubleTable")add(b.items[i+half]);body.append(row);}
   t.append(body);wrap.append(t);return wrap;
 }
 function bars(b){
   const g=el("div","task14-diagram task14-bars"),max=Math.max(...b.items.map(v=>v.number),1);g.style.setProperty("--cols",Math.min(b.items.length,12));g.style.setProperty("--mobile-cols",b.items.length<=8?b.items.length:Math.ceil(b.items.length/2));
   b.items.forEach((v,i)=>{const cell=el("div","task14-bar-cell"+(i===b.highlight?" task14-bar-end":""));const axis=el("div","task14-bar-axis");const fill=el("div","task14-bar-fill");fill.style.height=Math.max(1,v.number/max*65)+"px";const val=el("span","task14-bar-value",v.value);fill.append(val);axis.append(fill);cell.append(axis,el("span","task14-label",v.label));g.append(cell);});g.setAttribute("aria-label",b.items.map(v=>v.label+": "+v.value+" "+b.unit).join("; "));const box=el("div","task14-chart-wrap");box.append(el("p","task14-caption","Путь за секунду, "+b.unit),g);return box;
 }
 function bounce(b){
   const max=b.items[0].number,g=el("div","task14-diagram task14-bounces");g.style.setProperty("--cols",Math.min(b.items.length,8));g.style.setProperty("--mobile-cols",Math.min(b.items.length,4));
   b.items.forEach((v,i)=>{const item=el("div","task14-bounce"+(i===b.highlight?" task14-highlight":""));const high=Math.max(7,65*v.number/max),base=75,top=base-high;
     const svg=svgEl("svg",{viewBox:"0 0 100 80",class:"task14-bounce-plot","aria-hidden":"true"});
     svg.append(svgEl("line",{x1:0,y1:base,x2:100,y2:base,stroke:"currentColor","stroke-width":1.2}),svgEl("path",{d:"M1 "+base+" Q50 "+(base-2*high)+" 99 "+base,fill:"none",stroke:"var(--task14-blue)","stroke-width":2.5}),svgEl("circle",{cx:50,cy:top,r:4.2,fill:"var(--task14-blue)"}));
     item.append(svg,el("strong","task14-value",v.value),el("span","task14-label",v.label));g.append(item);});return g;
 }
 function calc(b){const r=el("div","task14-arithmetic");b.parts.forEach(v=>r.append(el("span","",v.trim())));r.append(el("span","task14-calculation-result","= "+b.result));return r;}
 function reset(){root.hidden=true;panel.hidden=true;btn.setAttribute("aria-expanded","false");btn.textContent="Показать решение";panel.replaceChildren();if(typeof sequence14==="undefined")return;const q=sequence14[index14];if(!q)return;try{const s=build(q);panel.append(el("h3","","Решение"));for(const b of s.blocks){
   const renderer={cards:grid,timeline,table,doubleTable:table,bars,bounce,arithmetic:calc,note:b=>el("p","task14-note",b.text)}[b.type];panel.append(renderer(b));
   }panel.append(el("div","task6-final","Ответ: "+s.answer));root.hidden=false;}catch(e){console.warn("Task 14 solution unavailable",e.message);}}
 new MutationObserver(reset).observe(problem,{childList:true,characterData:true,subtree:true});reset();
})();
