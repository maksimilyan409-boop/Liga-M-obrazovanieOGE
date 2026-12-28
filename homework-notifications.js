"use strict";
(()=>{
 const key="oge-homework-notice-v1";const POLL=20000,FALLBACK_POLL=30000;
 const teacher=()=>signedIn?.role==="teacher";
 const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
 const button=(cls,txt,fn)=>{const a=el("button",cls,txt);a.type="button";a.onclick=fn;return a;};
 function icon(kind){const span=el("span",kind==="check"?"hw-notify-icon":"");span.setAttribute("aria-hidden","true");span.innerHTML=kind==="check"?'<svg viewBox="0 0 24 24"><path d="m5 12 4 4 10-10" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" stroke-linecap="round" stroke-linejoin="round"/></svg>';return span;}
 const launcher=button("hw-notify-launcher","",()=>{side.hidden=!side.hidden;launcher.setAttribute("aria-expanded",String(!side.hidden));if(!side.hidden){toasts.replaceChildren();render();poll();}}),badge=el("span","hw-notify-badge","0");
 launcher.append(icon("bell"),el("span","","ДЗ"),badge);launcher.setAttribute("aria-label","Уведомления о сданных домашних работах");launcher.setAttribute("aria-expanded","false");launcher.hidden=true;badge.hidden=true;
 const toasts=el("aside","hw-notify-toasts");toasts.hidden=true;toasts.setAttribute("aria-label","Новые сданные домашние работы");toasts.setAttribute("aria-live","polite");
 const side=el("aside","hw-notify-side");side.hidden=true;side.setAttribute("aria-label","Сданные домашние работы");
 const head=el("div","hw-notify-head"),title=el("h3","","Сданные ДЗ"),close=button("hw-notify-close","×",()=>{side.hidden=true;launcher.setAttribute("aria-expanded","false");});close.setAttribute("aria-label","Закрыть уведомления");head.append(title,close);
 const actions=el("div","hw-notify-actions"),refresh=button("","Обновить",()=>poll()),mark=button("","Отметить прочитанными",()=>{for(const r of rows)state.read.add(idOf(r));save();render();toasts.replaceChildren();});actions.append(refresh,mark);
 const list=el("div","hw-notify-list"),status=el("p","hw-notify-status");status.setAttribute("role","status");side.append(head,actions,list,status);document.body.append(launcher,toasts,side);
 let rows=[],state=null,scope="",timer=0,inflight=null,optimized=null,lastToasts=[];
 const idOf=r=>r.studentId+":"+r.homeworkId;
 const scopeOf=()=>teacher()?String(signedIn.id||"teacher"):"";
 const unread=r=>r.submitted>=state.since&&!state.read.has(idOf(r));
 function readState(){
  try{const x=JSON.parse(localStorage.getItem(key+":"+scope)||"null");if(x&&Number.isFinite(x.since))return {since:x.since,read:new Set(Array.isArray(x.read)?x.read:[]),announced:new Set(Array.isArray(x.announced)?x.announced:[])};}catch{}
  return {since:Date.now()-86400000,read:new Set(),announced:new Set()};
 }
 function save(){try{localStorage.setItem(key+":"+scope,JSON.stringify({since:state.since,read:[...state.read].slice(-5000),announced:[...state.announced].slice(-5000)}));}catch{}}
 function nameOf(r){return typeof teacherStudentLabel==="function"?teacherStudentLabel({alias:r.alias,teacherName:r.teacherName}):r.alias;}
 function when(r){return new Date(r.submitted).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});}
 async function openSubmission(r){
  if(!teacher())return;status.textContent="Открываем работу…";
  try{
   const ok=await window.OGEHomeworkNavigation?.openSubmission(r.studentId,r.homeworkId);
   if(ok){state.read.add(idOf(r));save();side.hidden=true;launcher.setAttribute("aria-expanded","false");toasts.replaceChildren();render();status.textContent="";}
   else{side.hidden=false;launcher.setAttribute("aria-expanded","true");status.textContent="Не удалось открыть работу. Возможно, она удалена или сейчас сохраняется другая работа.";}
  }catch{side.hidden=false;status.textContent="Не удалось открыть работу. Повтори попытку.";}
 }
 function copy(r,toast=false){const box=el("span","hw-notify-copy");box.append(el("strong","",nameOf(r)+" · ДЗ сдано"),el("span","",r.title),el("span","",when(r)+(r.answered<r.total?" · ответов "+r.answered+" из "+r.total:"")));if(toast)box.append(el("span","hw-notify-open","Открыть работу →"));return box;}
 function toast(r){
  const card=el("div","hw-notify-toast"),main=button("hw-notify-toast-main","",()=>openSubmission(r)),x=button("hw-notify-close","×",()=>card.remove());x.setAttribute("aria-label","Скрыть уведомление");main.append(icon("check"),copy(r,true));card.append(main,x);toasts.prepend(card);while(toasts.children.length>3)toasts.lastElementChild.remove();setTimeout(()=>card.remove(),14000);
 }
 function render(){
  if(!teacher()||!state)return;const count=rows.filter(unread).length;badge.hidden=!count;badge.textContent=count>99?"99+":String(count);launcher.setAttribute("aria-label","Уведомления о сданных домашних работах"+(count?", новых: "+count:""));mark.disabled=!count;list.replaceChildren();
  if(!rows.length){list.append(el("p","hw-notify-empty","Пока нет сданных работ."));return;}
  for(const r of rows.slice(0,100)){
   const b=button("hw-notify-row"+(unread(r)?" unread":""),"",()=>openSubmission(r));b.append(icon("check"),copy(r));if(unread(r))b.append(el("span","hw-notify-unread"));list.append(b);
  }
 }
 async function fallback(){
  const data=await api("students"),pupils=data.students||[],out=[];let cursor=0;
  async function worker(){while(cursor<pupils.length){const p=pupils[cursor++];if(!teacher())return;try{const d=await api("homework?id="+encodeURIComponent(p.id));for(const h of d.homeworks||[])if(h.status==="submitted"&&Number.isFinite(h.submitted))out.push({studentId:p.id,alias:p.alias,teacherName:p.teacherName,homeworkId:h.id,title:h.title,submitted:h.submitted,total:h.tasks?.length||0,answered:h.results?.filter(r=>typeof r.answer==="string"&&r.answer.trim()).length||0});}catch(e){if(e.status!==404)throw e;}}}
  await Promise.all(Array.from({length:Math.min(5,pupils.length)},worker));return out;
 }
 async function getRows(){
  if(optimized!==false)try{const d=await api("homework-notifications");if(!Array.isArray(d.submissions))throw Error("Некорректный список");optimized=true;return d.submissions;}catch(e){if(e.status!==404)throw e;optimized=false;}
  return fallback();
 }
 function poll(){
  if(!teacher()||document.hidden)return Promise.resolve();
  if(inflight)return inflight;
  if(!state||scope!==scopeOf()){scope=scopeOf();state=readState();rows=[];optimized=null;}
  const owner=scope;launcher.hidden=false;toasts.hidden=false;refresh.disabled=true;
  inflight=(async()=>{try{
   const fresh=await getRows();if(!teacher()||owner!==scopeOf())return;
   rows=fresh.filter(r=>/^[a-f0-9]{64}$/.test(r.studentId)&&/^[a-zA-Z0-9_-]{22}$/.test(r.homeworkId)&&Number.isFinite(r.submitted)).sort((a,b)=>b.submitted-a.submitted);
   const novel=rows.filter(r=>unread(r)&&!state.announced.has(idOf(r)));
   for(const r of novel)state.announced.add(idOf(r));
   if(side.hidden)for(const r of novel.slice(0,3).reverse())toast(r);save();render();status.textContent="";
  }catch{if(teacher())status.textContent="Не удалось обновить уведомления. Проверим снова автоматически.";}finally{inflight=null;refresh.disabled=false;clearTimeout(timer);if(teacher()&&!document.hidden)timer=setTimeout(poll,optimized===false?FALLBACK_POLL:POLL);}})();
  return inflight;
 }
 function init(){if(teacher()){launcher.hidden=false;poll();}else{launcher.hidden=true;side.hidden=true;toasts.hidden=true;toasts.replaceChildren();clearTimeout(timer);}}
 window.OGEAccountReady?.then(init);document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(timer);else init();});
 window.addEventListener("focus",()=>{if(teacher()&&!inflight)poll();});
 $("logoutBtn")?.addEventListener("click",()=>{launcher.hidden=true;side.hidden=true;toasts.hidden=true;clearTimeout(timer);});
})();
