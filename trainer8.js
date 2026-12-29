"use strict";
const studentKey8="oge-fipi8-answers-v1";
let attempts8=loadArray(studentKey8),sequence8=[],index8=0,checked8=false,start8=Date.now();
try{$("identity8").value=practiceStorage.getItem("oge-fipi6-code")||"";}catch{}
$("identity8").addEventListener("change",()=>{$("identity8").value=validCode($("identity8").value);$("identity6").value=$("identity8").value;$("identity7").value=$("identity8").value;try{practiceStorage.setItem("oge-fipi6-code",$("identity8").value)}catch{}renderSummary8();renderSummary6();renderSummary7();});
for(const g of new Set(FIPI8.map(q=>q.group))){let o=node("option","",g+" ("+FIPI8.filter(q=>q.group===g).length+")");o.value=g;$("type8").append(o);}
const mathNS8="http://www.w3.org/1998/Math/MathML";
function mathElement8(tag,text){const e=document.createElementNS(mathNS8,tag);if(text!==undefined)e.textContent=text;return e;}
function mathRowNative8(tokens){
  const r=mathElement8("mrow"),children=[];
  const strings=[];
  function appendText(t){
    t=t.replace(/[−–-]/g,"−");
    const re=/\d+(?:[,.]\d+)?|sin|cos|tan|[A-Za-zα-ωΑ-Ω]|[А-Яа-яЁё]+|\s+|[^\s]/gu;
    for(const m of t.matchAll(re)){
      const v=m[0];if(/^\s+$/u.test(v))continue;
      if(/^\d/u.test(v)){children.push(mathElement8("mn",v));continue;}
      if(/^(?:sin|cos|tan)$/u.test(v)){const e=mathElement8("mi",v);e.setAttribute("mathvariant","normal");children.push(e);continue;}
      if(/^[A-Za-zα-ωΑ-Ω]$/u.test(v)){children.push(mathElement8("mi",v));continue;}
      if(/^[А-Яа-яЁё]+$/u.test(v)){const e=mathElement8("mtext"," "+v+" ");children.push(e);continue;}
      children.push(mathElement8("mo",v));
    }
  }
  for(const t of tokens){
    if(typeof t==="string"){strings.push(t);continue;}
    if(strings.length){appendText(strings.join(""));strings.length=0;}
    if(t.abs){const e=mathElement8("mrow"),a=mathElement8("mo","|"),b=mathElement8("mo","|");for(const [f,form] of [[a,"prefix"],[b,"postfix"]]){f.setAttribute("fence","true");f.setAttribute("stretchy","true");f.setAttribute("symmetric","true");f.setAttribute("form",form);f.setAttribute("lspace","0em");f.setAttribute("rspace","0em");}e.append(a,mathRowNative8(t.abs),b);children.push(e);}
    else if(t.rad){const e=mathElement8("msqrt");e.append(mathRowNative8(t.rad));children.push(e);}
    else if(t.num&&t.den){const e=mathElement8("mfrac");e.append(mathRowNative8(t.num),mathRowNative8(t.den));children.push(e);}
    else if(t.base&&t.sub){const e=mathElement8("msub");e.append(mathRowNative8(t.base),mathRowNative8(t.sub));children.push(e);}
    else if(t.base&&(t.exp||t.sup)){const e=mathElement8("msup");e.append(mathRowNative8(t.base),mathRowNative8(t.exp||t.sup));children.push(e);}
    else if(t.sup){const e=mathElement8("msup"),base=children.pop()||mathElement8("mrow");e.append(base,mathRowNative8(t.sup));children.push(e);}
  }
  if(strings.length)appendText(strings.join(""));
  r.append(...children);return r;
}
function renderMath8(tokens){
  const math=mathElement8("math");math.setAttribute("display","block");math.setAttribute("aria-label",plainMath8(tokens));math.append(mathRowNative8(tokens));return math;
}
function plainMath8(ts){return ts.map(t=>typeof t==="string"?t:t.abs?"модуль ("+plainMath8(t.abs)+")":t.rad?"корень из ("+plainMath8(t.rad)+")":t.num?"("+plainMath8(t.num)+")/("+plainMath8(t.den)+")":t.base&&t.sub?"("+plainMath8(t.base)+")_("+plainMath8(t.sub)+")":t.base?"("+plainMath8(t.base)+")^("+plainMath8(t.exp||t.sup)+")":"^("+plainMath8(t.sup)+")").join("");}
function split8(ts){let expr=[],cond=[],found=false;for(const t of ts){if(typeof t==="string"&&!found&&t.includes("при")){let k=t.indexOf("при");if(t.slice(0,k).trim())expr.push(t.slice(0,k));if(t.slice(k+3).trim())cond.push(t.slice(k+3));found=true;}else(found?cond:expr).push(t);}return {expr,cond};}
function makeSequence8(){const g=$("type8").value;sequence8=FIPI8.filter(q=>!g||q.group===g);if($("mode8").value==="random")shuffled(sequence8);index8=0;renderTask8();}
function renderTask8(){const q=sequence8[index8];if(!q)return;checked8=false;start8=Date.now();$("answer8").value="";$("answer8").disabled=false;$("check8").disabled=false;$("label8").textContent="№8 · Задача "+q.id;$("counter8").textContent=(index8+1)+" из "+sequence8.length;const {expr,cond}=split8(q.tokens);$("formula8").replaceChildren(renderMath8(expr));$("formula8").setAttribute("aria-label",plainMath8(expr));$("condition8").hidden=!cond.length;$("variables8").replaceChildren(renderMath8(cond));$("feedback8").textContent="";$("feedback8").className="feedback6";$("previous8").disabled=index8===0;$("next8").textContent=index8===sequence8.length-1?"Начать заново":"Следующее задание";renderSummary8();}
function renderSummary8(){const code=validCode($("identity8").value)||"Без кода",a=attempts8.filter(v=>v.code===code),ok=a.filter(v=>v.correct).length;$("attempted8").textContent=a.length;$("right8").textContent=ok;$("percent8").textContent=a.length?Math.round(ok/a.length*100)+"%":"—";}
function open8(){if($("fipi25Workspace"))$("fipi25Workspace").hidden=true;if($("fipi24Workspace"))$("fipi24Workspace").hidden=true;if($("fipi23Workspace"))$("fipi23Workspace").hidden=true;if($("fipi22Workspace"))$("fipi22Workspace").hidden=true;if($("fipi21Workspace"))$("fipi21Workspace").hidden=true;if($("fipi20Workspace"))$("fipi20Workspace").hidden=true;if($("fipi5Workspace"))$("fipi5Workspace").hidden=true;if($("fipi4Workspace"))$("fipi4Workspace").hidden=true;if($("fipi3Workspace"))$("fipi3Workspace").hidden=true;if($("fipi2Workspace"))$("fipi2Workspace").hidden=true;if($("fipi1Workspace"))$("fipi1Workspace").hidden=true;if($("fipi19Workspace"))$("fipi19Workspace").hidden=true;if($("fipi18Workspace"))$("fipi18Workspace").hidden=true;if($("fipi17Workspace"))$("fipi17Workspace").hidden=true;if($("fipi16Workspace"))$("fipi16Workspace").hidden=true;if($("fipi15Workspace"))$("fipi15Workspace").hidden=true;if($("fipi14Workspace"))$("fipi14Workspace").hidden=true;if($("fipi13Workspace"))$("fipi13Workspace").hidden=true;if($("fipi12Workspace"))$("fipi12Workspace").hidden=true;if($("fipi11Workspace"))$("fipi11Workspace").hidden=true;if($("fipi10Workspace"))$("fipi10Workspace").hidden=true;if($("fipi9Workspace"))$("fipi9Workspace").hidden=true;selected=8;$("workspace").hidden=true;$("fipi6Workspace").hidden=true;$("fipi7Workspace").hidden=true;$("fipi8Workspace").hidden=false;try{$("identity8").value=practiceStorage.getItem("oge-fipi6-code")||"";}catch{}renderCards();if(!sequence8.length)makeSequence8();else renderSummary8();$("fipi8Workspace").scrollIntoView({behavior:"smooth",block:"start"});}
function close8(){selected=0;$("fipi8Workspace").hidden=true;renderCards();$("partOne").scrollIntoView({behavior:"smooth",block:"start"});}
function nextTask8(){if(index8===sequence8.length-1){makeSequence8();return;}index8++;renderTask8();}
$("type8").onchange=makeSequence8;$("mode8").onchange=makeSequence8;$("close8").onclick=close8;$("close8Bottom").onclick=close8;$("previous8").onclick=()=>{if(index8>0){index8--;renderTask8()}};$("skip8").onclick=nextTask8;$("next8").onclick=nextTask8;
$("form8").onsubmit=e=>{e.preventDefault();if(checked8)return;const q=sequence8[index8],raw=$("answer8").value.trim(),v=normalizeNumber(raw);if(v===null){$("feedback8").textContent="Введите число, например −1,25.";$("feedback8").className="feedback6 bad";return;}const correct=Math.abs(v-normalizeNumber(q.answer))<1e-9;const code=validCode($("identity8").value)||"Без кода";const row={id:device6+"-8-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),exam:8,code,task:q.id,group:q.group,answer:raw,correct,elapsed:Math.max(1,Math.round((Date.now()-start8)/1000)),timestamp:Date.now()};attempts8.push(row);if(typeof recordPractice==='function')recordPractice(8,row);const persisted=putData(studentKey8,attempts8);records.push({number:8,correct,code:"Задача "+q.id,answer:raw,time:Date.now()});save();update();renderSummary8();checked8=true;$("check8").disabled=true;$("answer8").disabled=true;$("feedback8").className="feedback6 "+(correct?"good":"bad");$("feedback8").textContent=(correct?"✓ Верно!":"Неверно. Правильный ответ: "+q.answer)+(!persisted?" (Результат не удалось сохранить в браузере.)":"");};
$("export8").onclick=()=>{const code=validCode($("identity8").value);if(!code){$("feedback8").textContent="Укажите код ученика.";$("identity8").focus();return;}const list=attempts8.filter(a=>a.code===code);if(!list.length){$("feedback8").textContent="У этого кода ещё нет результатов.";$("feedback8").className="feedback6 bad";return;}const blob=new Blob([JSON.stringify({format:"oge-fipi8-report-v1",student:code,attempts:list},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=node("a","");link.href=url;link.download="oge8-"+code+"-results.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);};
function cleanAttempt8(v,student){if(!v||!Number.isInteger(v.task)||v.task<1||v.task>267||typeof v.id!=="string"||v.id.length>120||typeof v.answer!=="string"||v.answer.length>80||!Number.isFinite(v.elapsed)||v.elapsed<0||!Number.isFinite(v.timestamp))return null;const q=FIPI8.find(t=>t.id===v.task),answer=normalizeNumber(v.answer);if(!q||answer===null)return null;return {id:v.id,exam:8,code:student,task:q.id,group:q.group,answer:v.answer,correct:Math.abs(answer-normalizeNumber(q.answer))<1e-9,elapsed:Math.round(v.elapsed),timestamp:v.timestamp};}
renderSummary8();


