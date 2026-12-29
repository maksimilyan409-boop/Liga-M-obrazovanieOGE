"use strict";
(()=>{
 const mastery=window.OGEPracticeMastery;
 if(!mastery)return;
 for(let n=20;n<=25;n++){
  const workspace=document.getElementById("fipi"+n+"Workspace"),label=document.getElementById("label"+n),answer=document.getElementById("revealAnswer"+n),controls=workspace?.querySelector(".fipi-controls");
  if(!workspace||!label||!controls)continue;
  const box=document.createElement("div"),note=document.createElement("p"),btn=document.createElement("button");
  box.className="practice-selfcheck";box.hidden=true;note.className="muted6";btn.type="button";btn.className="secondary";box.append(note,btn);controls.before(box);
  const currentId=()=>label.textContent.match(/Задача\s+(\S+)$/)?.[1];
  function refresh(){
   const id=currentId(),valid=id&&mastery.number(n).total>0;
   box.hidden=!(valid&&(n===24||!answer?.hidden));
   if(!valid)return;
   const complete=mastery.solved().get(n)?.has(id);
   btn.disabled=!!complete;btn.textContent=complete?"✓ Решено":n===24?"Доказательство проверено":"Решение верное";
   note.textContent=complete?"Задание засчитано в прогрессе.":n===24?"Отметь только после проверки полного доказательства.":"Сравни собственное решение с ответом, затем отметь верное решение.";
   note.classList.toggle("mastery-checked",!!complete);
  }
  btn.onclick=()=>{const id=currentId();if(!id||box.hidden||btn.disabled)return;if(mastery.selfCheck(n,id))refresh();};
  const watcher=new MutationObserver(refresh);watcher.observe(label,{childList:true,subtree:true,characterData:true});
  if(answer)watcher.observe(answer,{attributes:true,attributeFilter:["hidden"]});
  new MutationObserver(refresh).observe(workspace,{attributes:true,attributeFilter:["hidden"]});
  refresh();
 }
})();
