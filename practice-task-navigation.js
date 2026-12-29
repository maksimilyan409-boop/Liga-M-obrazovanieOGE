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
    const nextTheme=el("button","primary task-switch-next-theme"),themeHint=el("div","task-switch-theme-hint");
    nextTheme.type="button";nextTheme.hidden=true;themeHint.hidden=true;bottom.append(nextTheme,themeHint);
    function endTarget(){return !next.disabled&&next.textContent.trim()==="Начать заново"?window.OGEPracticeThemes?.next(n):null;}
    function sync(){
      backTop.disabled=previous.disabled;nextTop.disabled=next.disabled;
      const target=endTarget();
      backTop.textContent="Предыдущее задание";nextTop.textContent=target?.label||next.textContent.trim()||"Следующее задание";
      nextTop.classList.toggle("task-switch-theme-primary",!!target);bottom.classList.toggle("task-switch-theme-end",!!target);
      nextTheme.hidden=!target;nextTheme.textContent=target?target.label+" →":"";
      themeHint.hidden=!target?.name;themeHint.textContent=target?.name||"";
      if(target?.name){nextTop.title=target.name;nextTheme.setAttribute("aria-label",target.label+": "+target.name);}else{nextTop.removeAttribute("title");nextTheme.removeAttribute("aria-label");}
    }
    function revealTask(){
      requestAnimationFrame(()=>{
        if(workspace.hidden||workspace.classList.contains("mistake-review-workspace"))return;
        const top=row.getBoundingClientRect().top,margin=innerWidth<=600?120:84;
        if(top<margin||top>innerHeight-100)row.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    backTop.onclick=()=>{if(!previous.disabled)previous.click();};
    const changeTheme=()=>{if(endTarget())window.OGEPracticeThemes.advance(n);};
    nextTheme.onclick=changeTheme;
    nextTop.onclick=()=>{if(endTarget())changeTheme();else if(!next.disabled)next.click();};
    previous.addEventListener("click",revealTask);next.addEventListener("click",revealTask);
    const observer=new MutationObserver(sync);
    observer.observe(previous,{attributes:true,attributeFilter:["disabled"],childList:true});
    observer.observe(next,{attributes:true,attributeFilter:["disabled"],childList:true});
    observer.observe(workspace,{attributes:true,attributeFilter:["hidden","class"]});
    document.getElementById("type"+n)?.addEventListener("change",sync);
    const type=document.getElementById("type"+n);if(type)observer.observe(type,{childList:true,subtree:true});
    sync();
  }
})();
