"use strict";
const studentKey7="oge-fipi7-answers-v1";
let attempts7=loadArray(studentKey7),sequence7=[],index7=0,chosen7=0,checked7=false,start7=Date.now();
let zoomed7=false;
try{$("identity7").value=practiceStorage.getItem("oge-fipi6-code")||"";}catch{}
$("identity7").addEventListener("change",()=>{$("identity7").value=validCode($("identity7").value);$("identity6").value=$("identity7").value;try{practiceStorage.setItem("oge-fipi6-code",$("identity7").value)}catch{}renderSummary7();renderSummary6();});
for(const g of new Set(FIPI7.map(q=>q.group))){let o=node("option","",g+" ("+FIPI7.filter(q=>q.group===g).length+")");o.value=g;$("type7").append(o);}
function legacyMathRow7(tokens){const e=node("span","math-row");for(const t of tokens){if(typeof t==="string"){if(t.trim())e.append(node("span","math-text",t));}else if(t.rad){const rad=node("span","radical"),mark=node("span","radical-symbol","√"),content=node("span","radical-content");content.append(mathRow7(t.rad));rad.append(mark,content);e.append(rad);}else if(t.num&&t.den){const f=node("span","fraction"),num=node("span","numerator"),den=node("span","denominator");num.append(mathRow7(t.num));den.append(mathRow7(t.den));f.append(num,den);e.append(f);}}return e;}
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

function mathRow7(tokens){return hasRoot(tokens)?nativeRow(tokens):legacyMathRow7(tokens);}
function plainMath7(ts){return ts.map(t=>typeof t==="string"?t:t.rad?"корень из "+plainMath7(t.rad):"("+plainMath7(t.num)+")/("+plainMath7(t.den)+")").join(" ");}
function makeSequence7(){let group=$("type7").value;sequence7=FIPI7.filter(q=>!group||q.group===group);if($("mode7").value==="random")shuffled(sequence7);index7=0;renderTask7();}
function renderChoices7(q){const box=$("options7");box.replaceChildren();for(let key=1;key<=4;key++){let selected=chosen7===key,cls="option7"+(selected?" selected":"");if(checked7){if(key===q.answer)cls+=" correct";else if(selected)cls+=" wrong";}const button=node("button",cls);button.type="button";button.disabled=checked7;button.setAttribute("aria-label","Вариант "+key+": "+plainMath7(q.options[key]));button.setAttribute("aria-pressed",String(selected));const label=node("span","choice-label",String(key));const v=node("span","choice-value");v.append(mathRow7(q.options[key]));button.append(label,v);button.onclick=()=>{if(!checked7){chosen7=key;renderChoices7(q);box.children[key-1].focus();$("check7").disabled=false;}};box.append(button);}}
function renderTask7(){const q=sequence7[index7];if(!q)return;chosen7=0;checked7=false;start7=Date.now();$("label7").textContent="№7 · Задача "+q.id;$("counter7").textContent=(index7+1)+" из "+sequence7.length;$("prompt7").textContent=q.prompt;$("question7").replaceChildren();$("question7").classList.toggle("long",q.g===14);if(q.question.length)$("question7").append(mathRow7(q.question));$("diagram7").hidden=!q.images.length;if(q.images.length)$("image7").src=IMG7[q.images[0]];else $("image7").removeAttribute("src");zoomed7=false;$("diagram7").classList.remove("zoomed");$("zoom7").textContent="Увеличить рисунок";$("check7").disabled=true;$("feedback7").textContent="";$("feedback7").className="feedback6";$("previous7").disabled=index7===0;$("next7").textContent=index7===sequence7.length-1?"Начать заново":"Следующее задание";renderChoices7(q);renderSummary7();}
function renderSummary7(){const code=validCode($("identity7").value)||"Без кода",a=attempts7.filter(v=>v.code===code),ok=a.filter(v=>v.correct).length;$("attempted7").textContent=a.length;$("right7").textContent=ok;$("percent7").textContent=a.length?Math.round(ok/a.length*100)+"%":"—";}
function open7(){if($("fipi25Workspace"))$("fipi25Workspace").hidden=true;if($("fipi24Workspace"))$("fipi24Workspace").hidden=true;if($("fipi23Workspace"))$("fipi23Workspace").hidden=true;if($("fipi22Workspace"))$("fipi22Workspace").hidden=true;if($("fipi21Workspace"))$("fipi21Workspace").hidden=true;if($("fipi20Workspace"))$("fipi20Workspace").hidden=true;if($("fipi5Workspace"))$("fipi5Workspace").hidden=true;if($("fipi4Workspace"))$("fipi4Workspace").hidden=true;if($("fipi3Workspace"))$("fipi3Workspace").hidden=true;if($("fipi2Workspace"))$("fipi2Workspace").hidden=true;if($("fipi1Workspace"))$("fipi1Workspace").hidden=true;if($("fipi19Workspace"))$("fipi19Workspace").hidden=true;if($("fipi18Workspace"))$("fipi18Workspace").hidden=true;if($("fipi17Workspace"))$("fipi17Workspace").hidden=true;if($("fipi16Workspace"))$("fipi16Workspace").hidden=true;if($("fipi15Workspace"))$("fipi15Workspace").hidden=true;if($("fipi14Workspace"))$("fipi14Workspace").hidden=true;if($("fipi13Workspace"))$("fipi13Workspace").hidden=true;if($("fipi12Workspace"))$("fipi12Workspace").hidden=true;if($("fipi11Workspace"))$("fipi11Workspace").hidden=true;if($("fipi10Workspace"))$("fipi10Workspace").hidden=true;if($("fipi9Workspace"))$("fipi9Workspace").hidden=true;if($("fipi8Workspace"))$("fipi8Workspace").hidden=true;selected=7;$("workspace").hidden=true;$("fipi6Workspace").hidden=true;$("fipi7Workspace").hidden=false;try{$("identity7").value=practiceStorage.getItem("oge-fipi6-code")||"";}catch{}renderCards();if(!sequence7.length)makeSequence7();else renderSummary7();$("fipi7Workspace").scrollIntoView({behavior:"smooth",block:"start"});}
function close7(){selected=0;$("fipi7Workspace").hidden=true;renderCards();$("partOne").scrollIntoView({behavior:"smooth",block:"start"});}
function nextTask7(){if(index7===sequence7.length-1){makeSequence7();return;}index7++;renderTask7();}
$("type7").onchange=makeSequence7;$("mode7").onchange=makeSequence7;$("close7").onclick=close7;$("close7Bottom").onclick=close7;$("previous7").onclick=()=>{if(index7>0){index7--;renderTask7()}};$("skip7").onclick=nextTask7;$("next7").onclick=nextTask7;$("zoom7").onclick=()=>{zoomed7=!zoomed7;$("diagram7").classList.toggle("zoomed",zoomed7);$("zoom7").textContent=zoomed7?"Уменьшить рисунок":"Увеличить рисунок";};
$("check7").onclick=()=>{if(!chosen7||checked7)return;const q=sequence7[index7],correct=chosen7===q.answer;const code=validCode($("identity7").value)||"Без кода";const row={id:device6+"-7-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),exam:7,code,task:q.id,group:q.group,answer:String(chosen7),correct,elapsed:Math.max(1,Math.round((Date.now()-start7)/1000)),timestamp:Date.now()};attempts7.push(row);if(typeof recordPractice==='function')recordPractice(7,row);const persisted=putData(studentKey7,attempts7);records.push({number:7,correct,code:"Задача "+q.id,answer:String(chosen7),time:Date.now()});save();update();renderSummary7();checked7=true;$("check7").disabled=true;renderChoices7(q);$("feedback7").className="feedback6 "+(correct?"good":"bad");$("feedback7").textContent=(correct?"✓ Верно!":"Неверно. Правильный вариант: "+q.answer)+(!persisted?" (Результат не удалось сохранить в браузере.)":"");};
$("export7").onclick=()=>{const code=validCode($("identity7").value);if(!code){$("feedback7").textContent="Укажите код ученика.";$("identity7").focus();return;}const list=attempts7.filter(a=>a.code===code);if(!list.length){$("feedback7").textContent="У этого кода ещё нет результатов.";$("feedback7").className="feedback6 bad";return;}const blob=new Blob([JSON.stringify({format:"oge-fipi7-report-v1",student:code,attempts:list},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=node("a","");link.href=url;link.download="oge7-"+code+"-results.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);};
function cleanAttempt7(v,student){if(!v||typeof v.task!=="string"||typeof v.id!=="string"||v.id.length>120||!Number.isFinite(v.elapsed)||v.elapsed<0||!Number.isFinite(v.timestamp))return null;const q=FIPI7.find(t=>t.id===v.task),answer=Number(v.answer);if(!q||!Number.isInteger(answer)||answer<1||answer>4)return null;return {id:v.id,exam:7,code:student,task:q.id,group:q.group,answer:String(answer),correct:answer===q.answer,elapsed:Math.round(v.elapsed),timestamp:v.timestamp};}
renderSummary7();


