"use strict";
(()=>{
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  for(let n=1;n<=25;n++){
    const workspace=document.getElementById("fipi"+n+"Workspace"),previous=document.getElementById("previous"+n),next=document.getElementById("next"+n),label=document.getElementById("label"+n),counter=document.getElementById("counter"+n);
    if(!workspace||!previous||!next||!label||!counter||label.parentElement!==counter.parentElement)continue;
    const row=label.parentElement,bottom=previous.parentElement,meta=el("div","task-switch-meta");
    const backTop=el("button","task-switch-button task-switch-prev"),nextTop=el("button","task-switch-button task-switch-next");
    previous.textContent="Предыдущее задание";
    backTop.type=nextTop.type="button";
    row.classList.add("task-switch-row");bottom.classList.add("task-switch-bottom");
    meta.append(label,counter);row.append(backTop,meta,nextTop);
    function sync(){
      backTop.disabled=previous.disabled;nextTop.disabled=next.disabled;
      backTop.textContent="Предыдущее задание";nextTop.textContent=next.textContent.trim()||"Следующее задание";
    }
    function revealTask(){
      requestAnimationFrame(()=>{
        if(workspace.hidden||workspace.classList.contains("mistake-review-workspace"))return;
        const top=row.getBoundingClientRect().top,margin=innerWidth<=600?120:84;
        if(top<margin||top>innerHeight-100)row.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    backTop.onclick=()=>{if(!previous.disabled)previous.click();};
    nextTop.onclick=()=>{if(!next.disabled)next.click();};
    previous.addEventListener("click",revealTask);next.addEventListener("click",revealTask);
    const observer=new MutationObserver(sync);
    observer.observe(previous,{attributes:true,attributeFilter:["disabled"],childList:true});
    observer.observe(next,{attributes:true,attributeFilter:["disabled"],childList:true});
    sync();
  }
})();
