"use strict";
function atom20(raw){
 let s=String(raw).replace(/[−–—]/g,"-").replace(/\s/g,"").replace(/,/g,".").replace(/√/g,"sqrt").replace(/·|×/g,"*").replace(/:/g,"/");if(s.length>200)return NaN;
 let i=0;function expr(){let a=prod();while(s[i]==="+"||s[i]==="-"){let op=s[i++],b=prod();a=op==="+"?a+b:a-b;}return a;}function prod(){let a=unit();while(s[i]==="*"||s[i]==="/"){let op=s[i++],b=unit();a=op==="*"?a*b:a/b;}return a;}function unit(){if(s[i]==="+"){i++;return unit();}if(s[i]==="-"){i++;return -unit();}if(s.startsWith("sqrt",i)){i+=4;return Math.sqrt(unit());}if(s[i]==="("){i++;let a=expr();if(s[i++]!==")")throw Error();return a;}let m=s.slice(i).match(/^(?:\d+(?:\.\d+)?|\.\d+)/);if(!m)throw Error();i+=m[0].length;return Number(m[0]);}try{let x=expr();return i===s.length&&Number.isFinite(x)?x:NaN;}catch{return NaN;}
}
const near20=(a,b)=>a===b||Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8;
function normalize20(raw,kind){
 let s=String(raw).trim().replace(/[−–—]/g,"-").replace(/\s+/g,"").replace(/^(?:ответ:|x∈)/i,"");if(!s||s.length>500)return null;
 if(kind==="number"){let n=atom20(s);return Number.isFinite(n)?[n]:null;}
 if(kind==="roots"){let vals=[];for(let t of s.split(";")){t=t.replace(/^x(?:_?[0123₁₂₃])?=/i,"");let p=t.includes("±")?[t.replace("±","+"),t.replace("±","-")]:[t];for(let z of p){let n=atom20(z);if(!Number.isFinite(n))return null;if(!vals.some(v=>near20(v,n)))vals.push(n);}}return vals.sort((a,b)=>a-b);}
 if(kind==="pairs"){let matches=[...s.matchAll(/\(([^;]+);([^;]+?)\)(?=;|$)/g)];if(!matches.length||matches.map(m=>m[0]).join(";")!==s)return null;let p=matches.map(m=>[atom20(m[1]),atom20(m[2])]);if(p.some(a=>a.some(x=>!Number.isFinite(x))))return null;return p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);}
 if(kind==="interval"){let all=[];const boundary=t=>/^[-](?:∞|inf|бесконечность)$/i.test(t)?-Infinity:/^\+?(?:∞|inf|бесконечность)$/i.test(t)?Infinity:atom20(t);
 for(let t of s.split(/∪|U|u|или/i)){if(/^\{.*\}$/.test(t)){let x=atom20(t.slice(1,-1));if(!Number.isFinite(x))return null;all.push([x,x,true,true]);continue;}if(!/^[\[(]/.test(t)||!/[\])]$/.test(t))return null;let a=t.slice(1,-1).split(";");if(a.length!==2)return null;let l=boundary(a[0]),r=boundary(a[1]),lc=t[0]==="[",rc=t.at(-1)==="]";if(Number.isNaN(l)||Number.isNaN(r)||l>r||l===r&&(!lc||!rc)||lc&&!Number.isFinite(l)||rc&&!Number.isFinite(r))return null;all.push([l,r,lc,rc]);}
 all.sort((a,b)=>a[0]-b[0]||Number(b[2])-Number(a[2]));let merged=[];for(let p of all){let m=merged.at(-1);if(m&&(p[0]<m[1]||near20(p[0],m[1])&&(m[3]||p[2]))){if(p[1]>m[1]){m[1]=p[1];m[3]=p[3];}else if(near20(p[1],m[1]))m[3]=m[3]||p[3];}else merged.push(p);}return merged;}
 return null;
}
function equal20(a,b){if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((x,i)=>equal20(x,b[i]));return typeof a==="boolean"?a===b:near20(a,b);}
function grade20(raw,q){const v=normalize20(raw,q.kind);return v===null?null:equal20(v,normalize20(q.answer,q.kind));}
function solutionTokens20(s){
 // Preserve explicit grouping. Convert powers and radical symbols into native math nodes.
 const out=[];let i=0;function push(x){out.push(x);}
 while(i<s.length){let r=s.slice(i).match(/^√(\d+)/);if(r){push({rad:[r[1]]});i+=r[0].length;continue;}
 r=s.slice(i).match(/^(\d+|[a-zA-Z])([²³⁴])/);if(r){push({base:[r[1]],sup:[{"²":"2","³":"3","⁴":"4"}[r[2]]]});i+=r[0].length;continue;}
 if(s[i]==="("){let d=1,j=i+1;for(;j<s.length&&d;j++){if(s[j]==="(")d++;if(s[j]===")")d--;}if(!d){const p=s[j],inner=solutionTokens20(s.slice(i+1,j-1));if(p&&"²³⁴".includes(p)){push({base:["(",...inner,")"],sup:[{"²":"2","³":"3","⁴":"4"}[p]]});i=j+1;continue;}if(p==="/"){let den=readDen(j+1);if(den){push({num:inner,den:solutionTokens20(den[0])});i=den[1];continue;}}push("(",...[]);out.push(...inner,")");i=j;continue;}}
 r=s.slice(i).match(/^(\d+|[a-zA-Z])(?:([²³⁴]))?\//);if(r){let den=readDen(i+r[0].length);if(den){push({num:solutionTokens20(r[1]+(r[2]||"")),den:solutionTokens20(den[0])});i=den[1];continue;}}
 push(s[i++]);
 }
 function readDen(start){if(s[start]==="("){let d=1,j=start+1;for(;j<s.length&&d;j++){if(s[j]==="(")d++;if(s[j]===")")d--;}if(!d)return [s.slice(start+1,j-1),j];}let m=s.slice(start).match(/^(?:\d+|[a-zA-Z])(?:[²³⁴])?/);return m?[m[0],start+m[0].length]:null;}
 return out;
}

"use strict";

let sequence20=[],index20=0;
for(const g of new Set(FIPI20.map(q=>q.group))){let o=node("option","",g+" ("+FIPI20.filter(q=>q.group===g).length+")");o.value=g;$("type20").append(o);}
function makeSequence20(){const g=$("type20").value;sequence20=FIPI20.filter(q=>!g||q.group===g);if($("mode20").value==="random")shuffled(sequence20);index20=0;renderTask20();}
function renderTask20(){const q=sequence20[index20];if(!q)return;$("label20").textContent="№20 · Задача "+q.id;$("counter20").textContent=(index20+1)+" из "+sequence20.length;$("prompt20").textContent=q.prompt;$("formula20").replaceChildren(renderMath13(q.tokens));$("formula20").setAttribute("aria-label",plainMath13(q.tokens));$("revealAnswer20").replaceChildren();$("revealAnswer20").hidden=true;$("showAnswer20").textContent="Показать ответ";$("showAnswer20").setAttribute("aria-expanded","false");$("previous20").disabled=index20===0;$("next20").textContent=index20===sequence20.length-1?"Начать заново":"Следующее задание";}
function open20(){if($("fipi25Workspace"))$("fipi25Workspace").hidden=true;if($("fipi24Workspace"))$("fipi24Workspace").hidden=true;if($("fipi23Workspace"))$("fipi23Workspace").hidden=true;if($("fipi22Workspace"))$("fipi22Workspace").hidden=true;if($("fipi21Workspace"))$("fipi21Workspace").hidden=true;selected=20;$("workspace").hidden=true;for(let n=1;n<=19;n++)$("fipi"+n+"Workspace").hidden=true;$("fipi20Workspace").hidden=false;renderCards();if(!sequence20.length)makeSequence20();else renderTask20();$("fipi20Workspace").scrollIntoView({behavior:"smooth",block:"start"});}
function close20(){selected=0;$("fipi20Workspace").hidden=true;renderCards();$("partTwo").scrollIntoView({behavior:"smooth",block:"start"});}
function nextTask20(){if(index20===sequence20.length-1){makeSequence20();return;}index20++;renderTask20();}
$("type20").onchange=makeSequence20;$("mode20").onchange=makeSequence20;$("close20").onclick=close20;$("close20Bottom").onclick=close20;$("previous20").onclick=()=>{if(index20>0){index20--;renderTask20()}};$("skip20").onclick=nextTask20;$("next20").onclick=nextTask20;
$("showAnswer20").onclick=()=>{const q=sequence20[index20],box=$("revealAnswer20"),btn=$("showAnswer20");if(!box.hidden){box.hidden=true;box.replaceChildren();btn.textContent="Показать ответ";btn.setAttribute("aria-expanded","false");return;}box.replaceChildren(node("strong","","Ответ:"),renderMath8(solutionTokens20(q.answer)));box.hidden=false;if(typeof recordView==='function')recordView(20,q.id,'reveal');btn.textContent="Скрыть ответ";btn.setAttribute("aria-expanded","true");};

function cleanAttempt20(v,student){if(!v||!Number.isInteger(v.task)||v.task<1||v.task>227||typeof v.id!=="string"||v.id.length>120||typeof v.answer!=="string"||v.answer.length>500||!Number.isFinite(v.elapsed)||v.elapsed<0||!Number.isFinite(v.timestamp))return null;const q=FIPI20.find(t=>t.id===v.task),answer=grade20(v.answer,q);if(!q||answer===null)return null;return {id:v.id,exam:20,code:student,task:q.id,group:q.group,answer:v.answer,work:typeof v.work==="string"?v.work.slice(0,8000):"",correct:answer,elapsed:Math.round(v.elapsed),timestamp:v.timestamp};}
