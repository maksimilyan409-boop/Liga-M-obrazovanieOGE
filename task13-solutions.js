"use strict";
(()=>{
 const EPS=1e-8,eq=(a,b)=>a===b||Math.abs(a-b)<EPS;
 const flip=o=>({">":"<","<":">","≥":"≤","≤":"≥"}[o]);
 const closed=o=>o==="≥"||o==="≤", positive=o=>o===">"||o==="≥";
 const clean=n=>Math.abs(n)<EPS?0:Number(n.toFixed(10));
 const dec=n=>String(clean(n)).replace(".",",");
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 function numberParts(n){if(!Number.isFinite(n))return [n<0?"-∞":"+∞"];n=clean(n);for(let d=1;d<=100000;d*=10)if(eq(n*d,Math.round(n*d)))return [dec(Math.round(n*d)/d)];for(let d=2;d<=1000;d++)if(eq(n*d,Math.round(n*d))){let p=Math.round(n*d),g=gcd(p,d);return [...(p<0?["-"]:[]),{num:[String(Math.abs(p)/g)],den:[String(d/g)]}];}return [dec(n)];}
 const valText=n=>numberParts(n).map(t=>typeof t==="string"?t:t.num[0]+"/"+t.den[0]).join("").replace(/-/g,"−");
 const toTokens=s=>String(s).split(/(x\^2)/).filter(Boolean).map(t=>t==="x^2"?{base:["x"],sup:["2"]}:t);
 const plain=ts=>ts.map(t=>typeof t==="string"?t:t.base&&t.sup?plain(t.base)+"^"+plain(t.sup):"").join("").replace(/−/g,"-").replace(/\s/g,"");
 function relation(s){const m=s.match(/^(.+?)([<>≤≥])(.+)$/);if(!m)throw Error("relation: "+s);return [m[1],m[2],m[3]];}
 function parsePoly(s){const out=[0,0,0],parts=s.match(/[+-]?[^+-]+/g)||[];for(const term of parts){const m=term.match(/^([+-]?)(\d+(?:,\d+)?)?(x(?:\^2)?)?$/);if(!m||(!m[2]&&!m[3]))throw Error("term "+term);out[m[3]==="x^2"?2:m[3]==="x"?1:0]+=(m[1]==="-"?-1:1)*Number((m[2]||"1").replace(",","."));}return out.map(clean);}
 function polyOf(s){const [l,o,r]=relation(s),L=parsePoly(l),R=parsePoly(r);return {a:clean(L[2]-R[2]),b:clean(L[1]-R[1]),c:clean(L[0]-R[0]),o};}
 function I(lo,hi,lc=false,hc=false){return {lo,hi,lc:Number.isFinite(lo)&&lc,hc:Number.isFinite(hi)&&hc};}
 const ray=(r,o)=>positive(o)?[I(r,Infinity,closed(o))]:[I(-Infinity,r,false,closed(o))];
 const two=(l,h,inside,inc)=>inside?[I(l,h,inc,inc)]:[I(-Infinity,l,false,inc),I(h,Infinity,inc,false)];
 function contains(intervals,x){return intervals.some(({lo,hi,lc,hc})=>(x>lo||eq(x,lo)&&lc)&&(x<hi||eq(x,hi)&&hc));}
 function same(a,b){return a.length===b.length&&a.every((v,i)=>eq(v.lo,b[i].lo)&&eq(v.hi,b[i].hi)&&v.lc===b[i].lc&&v.hc===b[i].hc);}
 function intersect(a,b){const l=Math.max(a.lo,b.lo),h=Math.min(a.hi,b.hi),lc=contains([a],l)&&contains([b],l),hc=contains([a],h)&&contains([b],h);return l<h||eq(l,h)&&lc&&hc?[I(l,h,lc,hc)]:[];}
 function intervalTokens(intervals){return intervals.flatMap((v,i)=>[...(i?["∪"]:[]),v.lc?"[":"(",...numberParts(v.lo),";",...numberParts(v.hi),v.hc?"]":")"]);}
 function parseIntervals(s){if(/нет\s*решений/i.test(s))return [];return s.split("∪").map(z=>{const m=z.match(/^([[(])([^;]+);([^\])]+)([\])])$/);if(!m)throw Error("interval "+z);const num=t=>t.includes("∞")?(t.includes("-")?-Infinity:Infinity):t.includes("/")?t.split("/").map(Number).reduce((a,b)=>a/b):Number(t.replace(",","."));return I(num(m[2]),num(m[3]),m[1]==="[",m[4]==="]");});}
 // The image-only answer choices and reverse tasks were read from the supplied bank diagrams.
 const imageResults={35:"(-9;1)",37:"(3;7)",38:"(-∞;7)",39:"(3;4)",40:"(-∞;3)",42:"(9;+∞)",44:"(-∞;4)",45:"(-2;3]",46:"[3;5)",47:"[-1,1;+∞)",48:"[-8,5;-4]",49:"[-4;-0,7]",50:"(-∞;-3,2]",51:"[-3;-2,7]",52:"[4,3;5]",53:"[7,4;+∞)",54:"[3;3,7]",55:"[4;+∞)",56:"(-∞;-1,8]",69:"(-∞;-1)∪(9;+∞)",70:"[-1;6]",71:"[-3;7]",72:"[-2;4]",73:"(-∞;-2)∪(7;+∞)",74:"(-8;3)",75:"(-5;2)",76:"(-∞;-4]∪[9;+∞)",77:"(-∞;-2]∪[8;+∞)",78:"(-∞;-4)∪(8;+∞)",79:"(-∞;-5)∪(4;+∞)",80:"[-7;2]",93:"(-3;3)",94:"(-∞;-1,4)∪(1,4;+∞)",95:"(-∞;-8/9)∪(8/9;+∞)",96:"(-∞;-6)∪(6;+∞)",97:"(-∞;-3)∪(3;+∞)",98:"(-∞;-0,4]∪[0,4;+∞)",99:"[-4/9;4/9]",100:"(-∞;-4/9]∪[4/9;+∞)",101:"[-8;8]",102:"[-6;6]",103:"(-∞;-6/7]∪[6/7;+∞)",104:"(-∞;-10]∪[10;+∞)",117:"(0;8)",118:"(-∞;0)∪(8;+∞)",119:"(0;6)",120:"(-∞;0)∪(6;+∞)",121:"(-∞;0)∪(7;+∞)",122:"(0;7)",123:"(-∞;0)∪(11;+∞)",124:"(-∞;0]∪[4;+∞)",125:"[0;1]",126:"(-∞;0]∪[6;+∞)",127:"[0;5]",128:"[0;9]",129:"(-8;8)",130:"(-6;6)",131:"(0;6)",132:"(0;8)",133:"(0;7)",134:"(-∞;0)∪(6;+∞)",135:"(-∞;0)∪(8;+∞)",136:"(-∞;0)∪(7;+∞)",137:"(-∞;-7)∪(7;+∞)",138:"(-∞;-3)∪(3;+∞)",139:"(-∞;-5)∪(5;+∞)",140:"(-∞;-8]∪[8;+∞)",141:"(-∞;-6]∪[6;+∞)",142:"(-∞;0]∪[4;+∞)",143:"(-∞;0]∪[1;+∞)",144:"[0;1]",145:"[0;5]",146:"[-7;7]",147:"[-5;5]",148:"[-4;4]",149:"[-9;9]",150:"(0;10)"};
 function addTerm(n,x=false,first=false){if(!n)return "";return (n<0?"-":first?"":"+")+(x&&Math.abs(n)===1?"":dec(Math.abs(n)))+(x?"x":"");}
 function terms(parts,x=false){let s="";for(const v of parts)s+=addTerm(v,x,!s);return s||"0";}
 function linear(ts){const s=plain(ts),[l,o,r]=relation(s),L=parsePoly(l),R=parsePoly(r),coef=clean(L[1]-R[1]),rhs=clean(R[0]-L[0]);if(!coef||L[2]||R[2])throw Error("linear "+s);const root=clean(rhs/coef),next=coef<0?flip(o):o;
  const moved=terms([L[1],-R[1]],true)+o+terms([R[0],-L[0]]),combined=terms([coef],true)+o+dec(rhs),result=["x"+next,...numberParts(root)];
  const rows=[];for(const t of [ts,[moved],[combined],result])if(!rows.length||plain(t)!==plain(rows.at(-1)))rows.push(t);
  return {rows,root,negative:coef<0,result,intervals:ray(root,next)};
 }
 function quadratic(ts){const src=plain(ts),[left,o,right]=relation(src);const product=left.match(/^\(x([+-]\d+)\)\(x([+-]\d+)\)$/);let a,b,c;
  if(product){const u=Number(product[1]),v=Number(product[2]);[a,b,c]=[1,u+v,u*v-Number(right)];}else({a,b,c}=polyOf(src));
  if(!a)throw Error("quadratic "+src);const D=b*b-4*a*c,inc=closed(o);
  if(D<0)return {a,b,c,o,roots:[],intervals:(a>0)===positive(o)?[I(-Infinity,Infinity)]:[]};
  const r1=(-b-Math.sqrt(D))/(2*a),r2=(-b+Math.sqrt(D))/(2*a),roots=[Math.min(r1,r2),Math.max(r1,r2)].map(clean);
  if(eq(roots[0],roots[1])){const t=roots[0],all=(a>0)===positive(o);return {a,b,c,o,roots:[t],intervals:all?(inc?[I(-Infinity,Infinity)]:two(t,t,false,false)):(inc?[I(t,t,true,true)]:[])};}
  return {a,b,c,o,roots,product,intervals:two(...roots,(a>0)!==positive(o),inc)};
 }
 const system=rows=>[{system:rows}];
 function build(q){let blocks=[],intervals,answer=q.answer;
  const math=(rows,arrows=false)=>blocks.push({type:"math",rows,arrows});
  const note=text=>blocks.push({type:"note",text});
  const result=()=>intervals.length?math(intervals.map((v,i)=>[i?"∪":"x∈",...intervalTokens([v])])):note("Решений нет.");
  if(q.id>=129){intervals=parseIntervals(imageResults[q.id]);const matches=q.options.map((o,i)=>same(quadratic(o.tokens).intervals,intervals)?i+1:0).filter(Boolean);if(matches.length!==1||matches[0]!==q.answer)throw Error("reverse #"+q.id);
   const target=q.options[answer-1].tokens,k=quadratic(target);
   note("Считываем с числовой прямой границы и тип точек.");
   blocks.push({type:"line",sets:[intervals],intervals,bounds:k.roots});result();
   const [l,h]=k.roots;note("Границы — корни квадратного трёхчлена.");
   math(k.b===0?[[{base:["x"],sup:["2"]},"=", ...numberParts(h*h)],["x₁=", ...numberParts(l),"; x₂=", ...numberParts(h)]]:[["x(x-"+dec(h)+")=0"],["x₁=0; x₂=", ...numberParts(h)]]);
   note("Ветви параболы направлены вверх. Выбираем знак, соответствующий отмеченным промежуткам.");
   blocks.push({type:"parabola",...k});math([target]);
  }else if(q.id<=12){const s=linear(q.tokens);intervals=s.intervals;math(s.rows,true);if(s.negative)note("При делении на отрицательное число знак неравенства меняется.");blocks.push({type:"line",sets:[intervals],intervals,bounds:[s.root]});result();
  }else if(q.id<=56){const pair=q.tokens[0].system.map(linear);intervals=intersect(pair[0].intervals[0],pair[1].intervals[0]);const levels=Math.max(...pair.map(p=>p.rows.length));const stages=[];for(let i=0;i<levels;i++)stages.push(system(pair.map(p=>p.rows[Math.min(i,p.rows.length-1)])));math(stages,true);if(pair.some(p=>p.negative))note("При делении на отрицательное число знак соответствующего неравенства меняется.");note("Находим пересечение промежутков.");blocks.push({type:"line",sets:pair.map(p=>p.intervals),intervals,bounds:pair.map(p=>p.root)});result();
  }else{const k=quadratic(q.tokens);intervals=k.intervals;const [l,h]=k.roots;math([q.tokens]);note("Находим корни.");
   if(k.product){const first=-Number(k.product[1]),second=-Number(k.product[2]);math([["x"+k.product[1]+"=0"],["x=", ...numberParts(first)]],true);math([["x"+k.product[2]+"=0"],["x=", ...numberParts(second)]],true);
    blocks.push({type:"line",sets:[intervals],intervals,bounds:k.roots,signs:["+", "−", "+"]});
   }else if(k.b===0){const square=-k.c/k.a;const a=k.a===1?"":dec(k.a);const stages=[[...toTokens(a+"x^2="+dec(-k.c))]];if(k.a!==1)stages.push([{base:["x"],sup:["2"]},"=", ...numberParts(square)]);stages.push(["x₁=", ...numberParts(l),"; x₂=", ...numberParts(h)]);math(stages,true);note("a="+dec(k.a)+">0 — ветви параболы направлены вверх.");blocks.push({type:"parabola",...k});
   }else{math([["x("+dec(k.b)+"-x)=0"],["x₁=0; x₂=", ...numberParts(h)]],true);note("a="+dec(k.a)+"<0 — ветви параболы направлены вниз.");blocks.push({type:"parabola",...k});}
   note("Выбираем промежутки со знаком «"+(positive(k.o)?"+":"−")+"»"+(closed(k.o)?", включая корни.":", не включая корни."));result();
  }
  if(q.id<129){const opt=q.options[q.answer-1],expected=opt.image?parseIntervals(imageResults[q.id]):parseIntervals(plain(opt.tokens));if(!same(expected,intervals))throw Error("answer mismatch #"+q.id+" "+JSON.stringify(intervals));}
  return {blocks,intervals,answer};
 }
 if(typeof module!=="undefined"&&module.exports){module.exports={build,parseIntervals,quadratic,same};return;}
 const feedback=document.getElementById("feedback13"),question=document.getElementById("question13");if(!feedback||!question||document.getElementById("task13-help"))return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const root=el("section","task6-help");root.id="task13-help";root.hidden=true;
 const controls=el("div","task6-help-controls"),btn=el("button","task6-help-btn task6-help-primary","Показать решение"),panel=el("div","task6-solution");panel.id="task13-solution";panel.hidden=true;btn.type="button";btn.setAttribute("aria-controls",panel.id);btn.setAttribute("aria-expanded","false");btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute("aria-expanded",String(!panel.hidden));btn.textContent=panel.hidden?"Показать решение":"Скрыть решение";};controls.append(btn);root.append(controls,panel);feedback.after(root);
 const ns="http://www.w3.org/2000/svg";
 const svgEl=(tag,attrs={},text)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e;};
 const ink="currentColor",blue="var(--task13-blue)",surface="var(--task13-surface)";
 function svgBase(h,label){const svg=svgEl("svg",{viewBox:"0 0 420 "+h,role:"img","aria-label":label,class:"task13-plot"});return svg;}
 function line(svg,x1,y1,x2,y2,stroke=ink,width=1.5){svg.append(svgEl("line",{x1,y1,x2,y2,stroke,"stroke-width":width,"stroke-linecap":"round"}));}
 function path(svg,d,stroke=ink,width=1.5,fill="none"){svg.append(svgEl("path",{d,stroke,"stroke-width":width,fill,"stroke-linecap":"round","stroke-linejoin":"round"}));}
 function txt(svg,x,y,t,fill=ink,size=18){svg.append(svgEl("text",{x,y,fill,"font-size":size,"text-anchor":"middle","font-family":"system-ui, sans-serif"},t));}
 function dot(svg,x,y,inc,color=blue){svg.append(svgEl("circle",{cx:x,cy:y,r:4.7,fill:inc?color:surface,stroke:color,"stroke-width":2}));}
 function axis(svg,y){line(svg,17,y,400,y);path(svg,`M393 ${y-5} L400 ${y} L393 ${y+5}`);txt(svg,411,y+5,"x",ink,15);}
 function layout(bounds){const sorted=[...new Set(bounds.map(clean))].sort((a,b)=>a-b);const positions=sorted.length===1?[210]:[120,300];return {sorted,x:n=>n===-Infinity?19:n===Infinity?398:positions[sorted.findIndex(v=>eq(v,n))]};}
 function hatch(svg,l,r,y,dir,color=blue){if(r-l<1)return;const d=[];for(let x=l;x<r-1;x+=10){const dx=Math.min(9,r-x);d.push(`M${x.toFixed(1)} ${y} l${dx.toFixed(1)} ${dir*dx*1.25}`);}path(svg,d.join(" "),color,1.3);}
 function intervalLabel(sets){return sets.length?sets.map(v=>(v.lc?"[":"(")+valText(v.lo)+"; "+valText(v.hi)+(v.hc?"]":")")).join(" ∪ "):"нет решений";}
 function numberLine(b){
  const sys=b.sets.length===2,y=sys?55:48,h=sys?115:88,{sorted,x}=layout(b.bounds);const svg=svgBase(h,"Числовая прямая: "+intervalLabel(b.intervals));
  if(sys)for(const v of b.intervals){const left=x(v.lo),right=x(v.hi);if(right>left)svg.append(svgEl("rect",{x:left,y:35,width:right-left,height:40,fill:blue,opacity:.10,rx:2}));}
  axis(svg,y);for(let i=0;i<b.sets.length;i++){for(const v of b.sets[i])hatch(svg,x(v.lo),x(v.hi),y,i===0?-1:1);}
  if(sys){for(const v of b.intervals)line(svg,x(v.lo),y,x(v.hi),y,blue,3.2);}
  // Show each original boundary; filled only if its own ray includes it (or intersection includes it).
  for(const n of sorted){const isBoundary=b.sets.flat().filter(v=>eq(v.lo,n)||eq(v.hi,n));let inc=isBoundary.every(v=>eq(v.lo,n)?v.lc:v.hc);if(sys&&contains(b.intervals,n))inc=true;dot(svg,x(n),y,inc);txt(svg,x(n),sys?96:76,valText(n));}
  if(b.signs){const pos=[(19+x(sorted[0]))/2,(x(sorted[0])+x(sorted[1]))/2,(x(sorted[1])+398)/2];const samples=[sorted[0]-1,(sorted[0]+sorted[1])/2,sorted[1]+1];b.signs.forEach((s,i)=>txt(svg,pos[i],20,s,contains(b.intervals,samples[i])?blue:ink,18));}
  return svg;
 }
 function parabola(b){const svg=svgBase(155,"Парабола, корни "+b.roots.map(valText).join(" и ")+". Решение: "+intervalLabel(b.intervals));const y=73,sign=Math.sign(b.a),x1=120,x2=300;const f=x=>y-sign*.0024*(x-x1)*(x-x2);
  const curve=(a,c)=>{const mid=(a+c)/2,control=2*f(mid)-(f(a)+f(c))/2;return `M${a} ${f(a)} Q${mid} ${control} ${c} ${f(c)}`;};
  axis(svg,y);path(svg,curve(28,392),ink,2.1);
  const [l,h]=b.roots,segments=[[28,x1,l-1],[x1,x2,(l+h)/2],[x2,392,h+1]];
  for(const [a,c,value] of segments){const selected=contains(b.intervals,value);if(selected){path(svg,curve(a,c),blue,3);line(svg,a,y,c,y,blue,2.7);}const above=(value<l||value>h)?sign>0:sign<0;txt(svg,(a+c)/2,above?y-31:y+48,above?"+":"−",selected?blue:ink,19);}
  for(const [n,p] of [[l,x1],[h,x2]]){dot(svg,p,y,contains(b.intervals,n));txt(svg,p,sign>0?y+42:y+25,valText(n));}
  return svg;
 }
 function mathBox(tokens){const box=el("div","task13-math"),m=renderMath13(tokens);m.setAttribute("display","inline");box.append(m);return box;}
 function reset(){root.hidden=true;panel.hidden=true;btn.setAttribute("aria-expanded","false");btn.textContent="Показать решение";panel.replaceChildren();if(typeof sequence13==="undefined"||typeof renderMath13!=="function")return;const q=sequence13[index13];if(!q)return;try{const s=build(q);panel.append(el("h3","","Решение"));for(const b of s.blocks){
   if(b.type==="math"){const group=el("div","task13-chain");b.rows.forEach((r,i)=>{const unit=el("div","task13-unit");if(i&&b.arrows)unit.append(el("span","task13-arrow","⇒"));unit.append(mathBox(r));group.append(unit);});panel.append(group);}
   else if(b.type==="note")panel.append(el("p","task13-note",b.text));
   else{const graph=el("div","task13-graph");graph.append(b.type==="line"?numberLine(b):parabola(b));panel.append(graph);}
  }panel.append(el("div","task6-final","Ответ: "+s.answer));root.hidden=false;}catch(e){console.warn("Task 13 solution unavailable",e.message);}}
 new MutationObserver(reset).observe(document.getElementById("label13"),{childList:true,characterData:true,subtree:true});reset();
})();
