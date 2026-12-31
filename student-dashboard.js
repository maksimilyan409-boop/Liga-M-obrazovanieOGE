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

 const title=get('accountTitle'),cloudTop=title.parentElement;
 const renameButton=el('button','sd-edit-display-name');renameButton.type='button';renameButton.id='sdEditDisplayName';renameButton.title='Изменить имя';renameButton.setAttribute('aria-label','Изменить имя');renameButton.hidden=true;renameButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1 12-12a2.1 2.1 0 0 0-5-5L4 14z"/></svg>';title.after(renameButton);
 const nameForm=el('form','sd-display-name-form');nameForm.id='sdDisplayNameForm';nameForm.hidden=true;
 const nameLabel=el('label','','Имя в кабинете'),nameInput=el('input');nameInput.id='sdDisplayNameInput';nameInput.type='text';nameInput.maxLength=32;nameInput.autocomplete='off';nameInput.placeholder='U001';nameLabel.htmlFor=nameInput.id;
 const nameHint=el('p','sd-name-hint','Имя видно только тебе в этом браузере. Код ученика не меняется.');const nameActions=el('div','sd-name-actions'),saveName=el('button','primary','Сохранить'),cancelName=el('button','secondary','Отмена'),resetName=el('button','secondary','Сбросить');saveName.type='submit';cancelName.type=resetName.type='button';resetName.id='sdResetDisplayName';const nameStatus=el('p','sd-name-status');nameStatus.setAttribute('role','status');nameStatus.hidden=true;nameActions.append(saveName,cancelName,resetName);nameForm.append(nameLabel,nameInput,nameHint,nameActions,nameStatus);
 function nicknameKey(){return signedIn?.role==='student'?'oge-student-display-name:'+signedIn.id:'';}
 function ownNickname(){const key=nicknameKey();if(!key)return '';try{return (localStorage.getItem(key)||'').trim().slice(0,32);}catch{return '';}}
 function renderOwnName(){if(signedIn?.role==='student')title.textContent='Мой кабинет · '+(ownNickname()||signedIn.alias);}
 function closeName(){nameForm.hidden=true;nameStatus.hidden=true;renameButton.setAttribute('aria-expanded','false');}
 function persistName(value){const key=nicknameKey();if(!key)return;try{const next=String(value).trim().slice(0,32);if(next)localStorage.setItem(key,next);else localStorage.removeItem(key);renderOwnName();closeName();renameButton.focus();}catch{nameStatus.hidden=false;nameStatus.textContent='Не удалось сохранить имя в браузере.';}}
 renameButton.onclick=()=>{if(signedIn?.role!=='student')return;if(!nameForm.hidden){closeName();return;}nameInput.value=ownNickname();nameInput.placeholder=signedIn.alias;nameForm.hidden=false;nameStatus.hidden=true;renameButton.setAttribute('aria-expanded','true');nameInput.focus();};renameButton.setAttribute('aria-expanded','false');renameButton.setAttribute('aria-controls',nameForm.id);
 nameForm.onsubmit=e=>{e.preventDefault();persistName(nameInput.value);};cancelName.onclick=()=>{closeName();renameButton.focus();};resetName.onclick=()=>persistName('');nameForm.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeName();renameButton.focus();}});window.addEventListener('storage',e=>{if(e.key===nicknameKey())renderOwnName();});
 const homeworkEntry=el('button','sd-mobile-homework');homeworkEntry.id='sdMobileHomework';homeworkEntry.type='button';homeworkEntry.innerHTML='<svg class="sd-homework-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/></svg><span>Домашние задания</span><svg class="sd-homework-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';homeworkEntry.onclick=()=>{if(signedIn?.role==='student')get('homeworkNav').click();};
 const homeworkBack=el('button','secondary sd-homework-back','← К кабинету');homeworkBack.id='sdHomeworkBack';homeworkBack.type='button';homeworkBack.onclick=()=>get('accountNav').click();get('homeworkView')?.querySelector('.section-head')?.append(homeworkBack);
 root.append(nameForm,homeworkEntry,tabs,host);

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
 function roleState(){const yes=signedIn?.role==="student"&&!root.hidden;view.classList.toggle("student-dashboard-view",yes);document.documentElement.classList.toggle('oge-student-session',yes);renameButton.hidden=!yes;if(yes){renderOwnName();if(account!==signedIn.id){account=signedIn.id;closeName();active="notes";activate(active);}}else{closeName();if(account){account="";progress.replaceChildren();}}}
 function noteCount(){const v=notes.dataset.noteCount;count.hidden=v===undefined;count.textContent=v??"";}
 new MutationObserver(roleState).observe(root,{attributes:true,attributeFilter:["hidden"]});
 new MutationObserver(noteCount).observe(notes,{attributes:true,attributeFilter:["data-note-count"]});
 window.OGEStudentDashboard={openNote:async noteId=>{if(signedIn?.role!=="student")return false;const id=signedIn.id;const ready=openAccount();roleState();activate("notes");await ready;if(signedIn?.id!==id)return false;return !!(await window.OGELessonNotes?.reveal(noteId));}};
 Promise.resolve(window.OGEAccountReady).then(roleState);activate(active);noteCount();roleState();
})();
