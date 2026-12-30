"use strict";
(()=>{
 const get=id=>document.getElementById(id),el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const root=get("studentPanel"),progress=get("cloudProgress"),notes=get("studentLessonNotes"),view=get("cloudView");
 if(!root||!progress||!notes||!view)return;
 const tabs=el("nav","sd-tabs"),panes=new Map(),buttons=new Map();let active="notes",account="";
 tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","Личный кабинет");
 const host=el("div","sd-host"),count=el("span","sd-tab-count");
 for(const [id,label] of [["notes","Конспекты"],["progress","Прогресс"],["activity","Активность"]]){
  const b=el("button","sd-tab",label);b.type="button";b.id="sd-tab-"+id;b.setAttribute("role","tab");b.setAttribute("aria-controls","sd-pane-"+id);b.onclick=()=>activate(id);
  if(id==="notes"){b.append(count);count.hidden=true;}
  const p=el("section","sd-pane");p.id="sd-pane-"+id;p.setAttribute("role","tabpanel");p.setAttribute("aria-labelledby",b.id);panes.set(id,p);buttons.set(id,b);tabs.append(b);host.append(p);
 }
 const progressHead=el("div","sd-head"),refreshProgress=get("refreshProgress");progressHead.append(el("h3","","Мой прогресс"),refreshProgress);
 refreshProgress.textContent="Обновить";
 panes.get("progress").append(progressHead,progress);
 panes.get("notes").append(notes);
 const activity=get("studentActivityCard");if(activity)panes.get("activity").append(activity);
 root.append(tabs,host);
 function activate(id){if(!panes.has(id))return;active=id;for(const [k,p] of panes){const yes=k===id;p.hidden=!yes;buttons.get(k).setAttribute("aria-selected",String(yes));buttons.get(k).tabIndex=yes?0:-1;}if(id==="activity")window.dispatchEvent(new Event("oge-student-activity-open"));}
 tabs.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;const keys=[...panes.keys()];let i=keys.indexOf(active);i=e.key==="Home"?0:e.key==="End"?keys.length-1:(i+(e.key==="ArrowRight"?1:-1)+keys.length)%keys.length;e.preventDefault();activate(keys[i]);buttons.get(keys[i]).focus();});
 const original=renderCloud;
 renderCloud=function(container,stats,history){
  original(container,stats,history);if(container!==progress)return;
  const summary=progress.querySelector(".cloud-summary"),grid=progress.querySelector(".cloud-grid");if(!grid)return;
  const firstMetric=summary?.querySelector(".cloud-metric span");if(firstMetric)firstMetric.textContent="Попытки";
  const second=el("div","cloud-grid"),group1=el("h3","sd-group","Первая часть"),group2=el("h3","sd-group","Вторая часть — просмотры"),legend=el("p","sd-legend","Верно / попытки · — нет ответов");
  [...grid.querySelectorAll(".cloud-number")].forEach((box,i)=>{const n=i+1,s=stats.find(x=>x.exam===n),label=box.querySelector("span");
   if(n<=19){if(s?.attempts){box.classList.add(s.right===s.attempts?"sd-correct":s.right===0?"sd-incorrect":"sd-partial");}else{label.textContent="—";box.title="Нет попыток";}}
   else{const num=(s?.views||0)+(s?.reveals||0);label.textContent=num?String(num):"—";box.title=num?"Просмотры: "+num:"Нет просмотров";if(num)box.classList.add("sd-viewed");second.append(box);}
  });
  // Student progress stays intact; the student tab is now activity, not an event log.
  while(grid.nextElementSibling)grid.nextElementSibling.remove();grid.before(group1,legend);grid.after(group2,second);
 };
 function roleState(){const yes=signedIn?.role==="student"&&!root.hidden;view.classList.toggle("student-dashboard-view",yes);if(yes){get("accountTitle").textContent="Мой кабинет · "+signedIn.alias;if(account!==signedIn.id){account=signedIn.id;active="notes";activate(active);}}else if(account){account="";progress.replaceChildren();}}
 function noteCount(){const v=notes.dataset.noteCount;count.hidden=v===undefined;count.textContent=v??"";}
 new MutationObserver(roleState).observe(root,{attributes:true,attributeFilter:["hidden"]});
 new MutationObserver(noteCount).observe(notes,{attributes:true,attributeFilter:["data-note-count"]});
 window.OGEStudentDashboard={openNote:async noteId=>{if(signedIn?.role!=="student")return false;const id=signedIn.id;const ready=openAccount();roleState();activate("notes");await ready;if(signedIn?.id!==id)return false;return !!(await window.OGELessonNotes?.reveal(noteId));}};
 Promise.resolve(window.OGEAccountReady).then(roleState);activate(active);noteCount();roleState();
})();
