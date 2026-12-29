"use strict";
(()=>{
 const get=id=>document.getElementById(id),el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const root=get("studentPanel"),progress=get("cloudProgress"),notes=get("studentLessonNotes"),view=get("cloudView");
 if(!root||!progress||!notes||!view)return;
 const tabs=el("nav","sd-tabs"),panes=new Map(),buttons=new Map();let active="notes",rawHistory=[],page=0,account="";
 tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","Личный кабинет");
 const host=el("div","sd-host"),count=el("span","sd-tab-count");
 for(const [id,label] of [["notes","Конспекты"],["progress","Прогресс"],["history","История"]]){
  const b=el("button","sd-tab",label);b.type="button";b.id="sd-tab-"+id;b.setAttribute("role","tab");b.setAttribute("aria-controls","sd-pane-"+id);b.onclick=()=>activate(id);
  if(id==="notes"){b.append(count);count.hidden=true;}
  const p=el("section","sd-pane");p.id="sd-pane-"+id;p.setAttribute("role","tabpanel");p.setAttribute("aria-labelledby",b.id);panes.set(id,p);buttons.set(id,b);tabs.append(b);host.append(p);
 }
 const progressHead=el("div","sd-head"),refreshProgress=get("refreshProgress");progressHead.append(el("h3","","Мой прогресс"),refreshProgress);
 refreshProgress.textContent="Обновить";
 panes.get("progress").append(progressHead,progress);
 panes.get("notes").append(notes);
 const historyHead=el("div","sd-head"),historyRefresh=el("button","secondary","Обновить");historyRefresh.type="button";historyRefresh.onclick=()=>loadProgress();historyHead.append(el("h3","","Последние действия"),historyRefresh);
 const filters=el("div","sd-filters"),filter=el("select"),number=el("select"),list=el("div","sd-history-list"),footer=el("div","sd-pager"),prev=el("button","secondary","← Назад"),next=el("button","secondary","Вперёд →"),pageInfo=el("span");
 filter.setAttribute("aria-label","Результат");number.setAttribute("aria-label","Номер задания");
 for(const [val,label] of [["all","Все действия"],["correct","Верно"],["incorrect","Неверно"],["views","Просмотры"]]){const o=el("option","",label);o.value=val;filter.append(o);}
 const all=el("option","","Все номера");all.value="";number.append(all);for(let n=1;n<=25;n++){const o=el("option","","№"+n);o.value=String(n);number.append(o);}
 prev.type=next.type="button";pageInfo.setAttribute("aria-live","polite");filters.append(filter,number);footer.append(prev,pageInfo,next);panes.get("history").append(historyHead,filters,list,footer);
 root.append(tabs,host);
 function activate(id){if(!panes.has(id))return;active=id;for(const [k,p] of panes){const yes=k===id;p.hidden=!yes;buttons.get(k).setAttribute("aria-selected",String(yes));buttons.get(k).tabIndex=yes?0:-1;}}
 tabs.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;const keys=[...panes.keys()];let i=keys.indexOf(active);i=e.key==="Home"?0:e.key==="End"?keys.length-1:(i+(e.key==="ArrowRight"?1:-1)+keys.length)%keys.length;e.preventDefault();activate(keys[i]);buttons.get(keys[i]).focus();});
 function renderHistory(){
  const rows=rawHistory.filter(r=>(!number.value||String(r.exam)===number.value)&&(filter.value==="all"||filter.value==="correct"&&r.kind==="attempt"&&!!r.correct||filter.value==="incorrect"&&r.kind==="attempt"&&!r.correct||filter.value==="views"&&r.kind!=="attempt"));
  const limit=10,pages=Math.max(1,Math.ceil(rows.length/limit));page=Math.min(page,pages-1);list.replaceChildren();
  if(!rows.length)list.append(el("p","notes-empty",rawHistory.length?"Нет действий по выбранным фильтрам.":"Здесь появятся твои решения и просмотры."));
  for(const r of rows.slice(page*limit,(page+1)*limit)){const line=el("div","sd-history-row"),label=r.kind==="attempt"?(r.correct?"Верно":"Неверно"):r.kind==="reveal"?"Ответ открыт":"Условие открыто",cls=r.kind==="attempt"?(r.correct?"good":"bad"):"view";line.append(el("strong","","№"+r.exam+" · Задача "+r.task),el("span","sd-history-result "+cls,label),el("small","",new Date(r.stamp).toLocaleString("ru-RU")));list.append(line);}
  prev.disabled=page===0;next.disabled=page>=pages-1;footer.hidden=rows.length<=limit;pageInfo.textContent=(page*limit+1)+"–"+Math.min(rows.length,(page+1)*limit)+" из "+rows.length;
 }
 filter.onchange=number.onchange=()=>{page=0;renderHistory();};prev.onclick=()=>{if(page>0){page--;renderHistory();}};next.onclick=()=>{page++;renderHistory();};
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
  // The original history is preserved in a separate, paginated pane.
  while(grid.nextElementSibling)grid.nextElementSibling.remove();grid.before(group1,legend);grid.after(group2,second);
  rawHistory=Array.isArray(history)?history:[];renderHistory();
 };
 function roleState(){const yes=signedIn?.role==="student"&&!root.hidden;view.classList.toggle("student-dashboard-view",yes);if(yes){get("accountTitle").textContent="Мой кабинет · "+signedIn.alias;if(account!==signedIn.id){account=signedIn.id;active="notes";page=0;rawHistory=[];filter.value="all";number.value="";activate(active);renderHistory();}}else if(account){account="";progress.replaceChildren();rawHistory=[];renderHistory();}}
 function noteCount(){const v=notes.dataset.noteCount;count.hidden=v===undefined;count.textContent=v??"";}
 new MutationObserver(roleState).observe(root,{attributes:true,attributeFilter:["hidden"]});
 new MutationObserver(noteCount).observe(notes,{attributes:true,attributeFilter:["data-note-count"]});
 window.OGEStudentDashboard={openNote:async noteId=>{if(signedIn?.role!=="student")return false;const id=signedIn.id;const ready=openAccount();roleState();activate("notes");await ready;if(signedIn?.id!==id)return false;return !!(await window.OGELessonNotes?.reveal(noteId));}};
 Promise.resolve(window.OGEAccountReady).then(roleState);activate(active);renderHistory();noteCount();roleState();
})();
