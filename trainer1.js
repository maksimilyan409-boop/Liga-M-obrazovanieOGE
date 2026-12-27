"use strict";
const studentKey1="oge-fipi1-answers-v1";
let attempts1=loadArray(studentKey1),sequence1=[],index1=0,checked1=false,start1=Date.now();
try{$("identity1").value=practiceStorage.getItem("oge-fipi6-code")||"";}catch{}
$("identity1").addEventListener("change",()=>{$("identity1").value=validCode($("identity1").value);try{practiceStorage.setItem("oge-fipi6-code",$("identity1").value)}catch{}renderSummary1();});
for(const g of new Set(FIPI1.map(q=>q.group))){let o=node("option","",g+" ("+FIPI1.filter(q=>q.group===g).length+")");o.value=g;$("type1").append(o);}
function makeSequence1(){const g=$("type1").value;sequence1=FIPI1.filter(q=>!g||q.group===g);if($("mode1").value==="random")shuffled(sequence1);index1=0;renderTask1();}
function normalize1(s){s=String(s).trim();return /^\d{1,16}$/.test(s)?s:null;}
const practicalTextVisible={2:false,3:false,4:false,5:false};
function renderPracticalSource(problem,q,exam){
  problem.replaceChildren();
  const commonParagraphs=[];
  if(exam>=2&&exam<=5){
    const toggle=node("button","secondary source-toggle","");
    toggle.type="button";
    const updateVisibility=()=>{const show=practicalTextVisible[exam];for(const paragraph of commonParagraphs)paragraph.hidden=!show;toggle.textContent=show?"Скрыть общее условие":"Показать общее условие";toggle.setAttribute("aria-expanded",String(show));};
    toggle.onclick=()=>{practicalTextVisible[exam]=!practicalTextVisible[exam];updateVisibility();};
    problem.append(toggle);
    for(const b of q.blocks)appendPracticalBlock(problem,q,b,commonParagraphs);
    updateVisibility();
  }else for(const b of q.blocks)appendPracticalBlock(problem,q,b,commonParagraphs);
}
function appendPracticalBlock(problem,q,b,commonParagraphs){
  if(b.kind==="p"){
    const paragraph=node("p",b.role==="question"?"question1 source-text":"context1 source-text",b.text);
    if(b.role==="common")commonParagraphs.push(paragraph);
    problem.append(paragraph);
  }else if(b.kind==="image"){
    const box=node("div","diagram7 diagram1"),scroll=node("div","diagram-scroll"),img=node("img","");
    img.src=IMG1[b.image];img.alt="Рисунок к заданию: "+q.group;scroll.append(img);
    const zoom=node("button","secondary diagram-zoom","Увеличить рисунок");zoom.type="button";
    let expanded=false;zoom.onclick=()=>{expanded=!expanded;box.classList.toggle("zoomed",expanded);zoom.textContent=expanded?"Уменьшить рисунок":"Увеличить рисунок";};
    box.append(scroll,zoom);problem.append(box);
  }else if(b.kind==="table"){
    const wrap=node("div","tableScroll1"),table=node("table","sourceTable1"),body=node("tbody","");
    b.rows.forEach((row,i)=>{const tr=node("tr","");row.forEach(c=>{const td=node(i===0?"th":"td","source-text",c.text||"");if(c.colspan>1)td.setAttribute("colspan",c.colspan);tr.append(td);});body.append(tr);});
    table.append(body);wrap.append(table);problem.append(wrap);
  }
}
function renderTask1(){const q=sequence1[index1];if(!q)return;checked1=false;start1=Date.now();$("answer1").value="";$("answer1").disabled=false;$("check1").disabled=false;$("label1").textContent="№1 · "+q.group+" · Вариант "+q.variant;$("counter1").textContent=(index1+1)+" из "+sequence1.length;renderPracticalSource($("problem1"),q,1);$("feedback1").textContent="";$("feedback1").className="feedback6";$("previous1").disabled=index1===0;$("next1").textContent=index1===sequence1.length-1?"Начать заново":"Следующее задание";renderSummary1();}
function renderSummary1(){const code=validCode($("identity1").value)||"Без кода",a=attempts1.filter(v=>v.code===code),ok=a.filter(v=>v.correct).length;$("attempted1").textContent=a.length;$("right1").textContent=ok;$("percent1").textContent=a.length?Math.round(ok/a.length*100)+"%":"—";}
function open1(){if($("fipi25Workspace"))$("fipi25Workspace").hidden=true;if($("fipi24Workspace"))$("fipi24Workspace").hidden=true;if($("fipi23Workspace"))$("fipi23Workspace").hidden=true;if($("fipi22Workspace"))$("fipi22Workspace").hidden=true;if($("fipi21Workspace"))$("fipi21Workspace").hidden=true;if($("fipi20Workspace"))$("fipi20Workspace").hidden=true;if($("fipi5Workspace"))$("fipi5Workspace").hidden=true;if($("fipi4Workspace"))$("fipi4Workspace").hidden=true;if($("fipi3Workspace"))$("fipi3Workspace").hidden=true;if($("fipi2Workspace"))$("fipi2Workspace").hidden=true;if($("fipi14Workspace"))$("fipi14Workspace").hidden=true;if($("fipi13Workspace"))$("fipi13Workspace").hidden=true;if($("fipi12Workspace"))$("fipi12Workspace").hidden=true;if($("fipi11Workspace"))$("fipi11Workspace").hidden=true;selected=1;$("workspace").hidden=true;for(let n=6;n<=19;n++)$("fipi"+n+"Workspace").hidden=true;$("fipi1Workspace").hidden=false;try{$("identity1").value=practiceStorage.getItem("oge-fipi6-code")||"";}catch{}renderCards();if(!sequence1.length)makeSequence1();else renderSummary1();$("fipi1Workspace").scrollIntoView({behavior:"smooth",block:"start"});}
function close1(){selected=0;$("fipi1Workspace").hidden=true;renderCards();$("partOne").scrollIntoView({behavior:"smooth",block:"start"});}
function nextTask1(){if(index1===sequence1.length-1){makeSequence1();return;}index1++;renderTask1();}
$("type1").onchange=makeSequence1;$("mode1").onchange=makeSequence1;$("close1").onclick=close1;$("close1Bottom").onclick=close1;$("previous1").onclick=()=>{if(index1>0){index1--;renderTask1()}};$("skip1").onclick=nextTask1;$("next1").onclick=nextTask1;
$("form1").onsubmit=e=>{e.preventDefault();if(checked1)return;const q=sequence1[index1],raw=$("answer1").value.trim(),v=normalize1(raw);if(v===null){$("feedback1").textContent="Введите только цифры без пробелов и запятых.";$("feedback1").className="feedback6 bad";return;}const correct=v===q.answer;const code=validCode($("identity1").value)||"Без кода";const row={id:device6+"-1-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),exam:1,code,task:q.id,group:q.group,answer:raw,correct,elapsed:Math.max(1,Math.round((Date.now()-start1)/1000)),timestamp:Date.now()};attempts1.push(row);if(typeof recordPractice==='function')recordPractice(1,row);const persisted=putData(studentKey1,attempts1);records.push({number:1,correct,code:"Задача "+q.id,answer:raw,time:Date.now()});save();update();renderSummary1();checked1=true;$("check1").disabled=true;$("answer1").disabled=true;$("feedback1").className="feedback6 "+(correct?"good":"bad");$("feedback1").textContent=(correct?"✓ Верно!":"Неверно. Правильный ответ: "+q.answer)+(!persisted?" (Результат не удалось сохранить в браузере.)":"");};
$("export1").onclick=()=>{const code=validCode($("identity1").value);if(!code){$("feedback1").textContent="Укажите код ученика.";$("identity1").focus();return;}const list=attempts1.filter(a=>a.code===code);if(!list.length){$("feedback1").textContent="У этого кода ещё нет результатов.";$("feedback1").className="feedback6 bad";return;}const blob=new Blob([JSON.stringify({format:"oge-fipi1-report-v1",student:code,attempts:list},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=node("a","");link.href=url;link.download="oge1-"+code+"-results.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);};
function cleanAttempt1(v,student){if(!v||!Number.isInteger(v.task)||v.task<1||v.task>79||typeof v.id!=="string"||v.id.length>120||typeof v.answer!=="string"||v.answer.length>80||!Number.isFinite(v.elapsed)||v.elapsed<0||!Number.isFinite(v.timestamp))return null;const q=FIPI1.find(t=>t.id===v.task),answer=normalize1(v.answer);if(!q||answer===null)return null;return {id:v.id,exam:1,code:student,task:q.id,group:q.group,answer:v.answer,correct:answer===q.answer,elapsed:Math.round(v.elapsed),timestamp:v.timestamp};}
renderSummary1();
