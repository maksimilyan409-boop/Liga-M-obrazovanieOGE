"use strict";
(()=>{
 const key="oge-homework-notice-v1";const POLL=20000,FALLBACK_POLL=30000,NOTES_POLL=90000;
 const teacher=()=>signedIn?.role==="teacher",student=()=>signedIn?.role==="student",eligible=()=>teacher()||student();
 const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
 const button=(cls,txt,fn)=>{const a=el("button",cls,txt);a.type="button";a.onclick=fn;return a;};
 function icon(kind,boxed=kind==="check"){const span=el("span",boxed?"hw-notify-icon":"");span.setAttribute("aria-hidden","true");span.innerHTML=kind==="check"?'<svg viewBox="0 0 24 24"><path d="m5 12 4 4 10-10" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" stroke-linecap="round" stroke-linejoin="round"/></svg>';return span;}
 const launcher=button("hw-notify-launcher","",()=>{setSideOpen(true);render();poll(true);if(mobile.matches)window.scrollTo({top:0,behavior:"smooth"});}),badge=el("span","hw-notify-badge","0");
 launcher.append(icon("bell"),el("span","hw-notify-launcher-label","ДЗ"),badge);launcher.setAttribute("aria-label","Уведомления о сданных домашних работах");launcher.setAttribute("aria-expanded","false");launcher.hidden=true;badge.hidden=true;
 const toasts=el("aside","hw-notify-toasts");toasts.hidden=true;toasts.setAttribute("aria-label","Новые сданные домашние работы");toasts.setAttribute("aria-live","polite");
 const side=el("aside","hw-notify-side");side.hidden=true;side.setAttribute("aria-label","Сданные домашние работы");
 const head=el("div","hw-notify-head"),title=el("h3","","Сданные ДЗ"),close=button("hw-notify-close","×",()=>setSideOpen(false));close.setAttribute("aria-label","Закрыть уведомления");head.append(title,close);
 const actions=el("div","hw-notify-actions"),refresh=button("","Обновить",()=>poll(true)),mark=button("","Отметить прочитанными",()=>{for(const r of visibleRows()){state.read.add(idOf(r));state.active.delete(idOf(r));}save();render();renderToasts();});actions.append(refresh,mark);
 const swipeHint=el("p","hw-notify-swipe-hint","Смахните уведомление влево, чтобы скрыть"),list=el("div","hw-notify-list"),status=el("p","hw-notify-status"),undoBar=el("div","hw-notify-undo"),undoText=el("span","","Уведомление скрыто"),undoButton=button("","Отменить",undoDismiss);undoBar.hidden=true;undoBar.setAttribute("role","status");undoBar.append(undoText,undoButton);status.setAttribute("role","status");side.append(head,actions,swipeHint,list,undoBar,status);document.body.append(launcher,toasts,side);
 const mobile=window.matchMedia("(max-width: 720px)"),header=document.querySelector("header"),headerInner=header?.querySelector(".header"),mobileArea=el("div","hw-notify-mobile-area");
 if(header)header.after(mobileArea);
 function positionNotices(){
  if(mobile.matches&&headerInner){
   headerInner.append(launcher);mobileArea.append(toasts,side);mobileArea.hidden=false;
  }else{
   document.body.append(launcher,toasts,side);mobileArea.hidden=true;
  }
 }
 positionNotices();
 if(mobile.addEventListener)mobile.addEventListener("change",positionNotices);else mobile.addListener(positionNotices);
 let lastDismissed=null,swipe=null,suppressClickUntil=0,renderPending=false,renderSignature="";
 let rows=[],hwRows=[],noteRows=[],noteStamp=0,noteLoaded=false,state=null,scope="",timer=0,inflight=null,optimized=null,enabled=true;
 const idOf=r=>r.kind==="note"?"note:"+r.studentId+":"+r.noteId:r.studentId+":"+r.homeworkId;
 const scopeOf=()=>teacher()?String(signedIn.id||"teacher"):student()?"student:"+signedIn.id:"";
 const visibleRows=()=>rows.filter(r=>!state?.dismissed.has(idOf(r)));
 const unread=r=>!state.dismissed.has(idOf(r))&&(student()||r.submitted>=state.since)&&!state.read.has(idOf(r));
 function readState(){
  try{
   const x=JSON.parse(localStorage.getItem(key+":"+scope)||"null");
   if(x&&Number.isFinite(x.since)){
    const read=new Set(Array.isArray(x.read)?x.read:[]),announced=new Set(Array.isArray(x.announced)?x.announced:[]);
    return {since:x.since,read,announced,dismissed:new Set(Array.isArray(x.dismissed)?x.dismissed:[]),active:new Set(Array.isArray(x.active)?x.active:[...announced].filter(id=>!read.has(id))),sideOpen:x.sideOpen===true,notesInitialized:x.notesInitialized===true};
   }
  }catch{}
  return {since:Date.now()-86400000,read:new Set(),announced:new Set(),dismissed:new Set(),active:new Set(),sideOpen:false,notesInitialized:false};
 }
 function save(){if(!state)return;try{localStorage.setItem(key+":"+scope,JSON.stringify({since:state.since,read:[...state.read],announced:[...state.announced],dismissed:[...state.dismissed],active:[...state.active],sideOpen:state.sideOpen,notesInitialized:state.notesInitialized}));}catch{}}
 function setSideOpen(open){if(!state||!eligible())return;if(!open){lastDismissed=null;undoBar.hidden=true;}state.sideOpen=open;side.hidden=!open;launcher.setAttribute("aria-expanded",String(open));save();}
 function nameOf(r){return typeof teacherStudentLabel==="function"?teacherStudentLabel({alias:r.alias,teacherName:r.teacherName}):r.alias;}
 function when(r){return new Date(r.submitted).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});}
 async function openSubmission(r){
  if(!eligible())return;const owner=scope;status.textContent=r.kind==="note"?"Открываем конспект…":"Открываем работу…";
  try{
   const ok=r.kind==="note"?await window.OGEStudentDashboard?.openNote(r.noteId):student()?await window.OGEHomeworkNavigation?.openAssignment(r.homeworkId):await window.OGEHomeworkNavigation?.openSubmission(r.studentId,r.homeworkId);
   if(owner!==scopeOf()||!enabled)return;
   if(ok){state.read.add(idOf(r));state.active.delete(idOf(r));if(r.kind==="note")setSideOpen(false);save();render();renderToasts();status.textContent="";}
   else{setSideOpen(true);status.textContent=r.kind==="note"?"Конспект не найден. Возможно, преподаватель его удалил.":"Не удалось открыть работу. Возможно, она удалена или сейчас сохраняется другая работа.";}
  }catch{if(owner===scopeOf()&&enabled){setSideOpen(true);status.textContent=r.kind==="note"?"Не удалось открыть конспект. Повтори попытку.":"Не удалось открыть работу. Повтори попытку.";}}
 }
 function copy(r,toast=false){
  const box=el("span","hw-notify-copy");
  if(r.kind==="note"){box.append(el("strong","","Новый конспект"),el("span","",r.title),el("span","","PDF · "+when(r)));}
  else if(student()){
   box.append(el("strong","","Новое домашнее задание"),el("span","",r.title),el("span","",r.total+" заданий"+(r.due?" · до "+r.due.split("-").reverse().join("."):"")+" · "+when(r)));
  }else{
   box.append(el("strong","",nameOf(r)+" — ДЗ сдано"),el("span","",r.title),el("span","",when(r)+(r.answered<r.total?" · ответов "+r.answered+" из "+r.total:"")));
  }
  if(toast)box.append(el("span","hw-notify-open",r.kind==="note"?"К конспекту →":student()?"Открыть ДЗ →":"Открыть работу →"));return box;
 }
 function noticeIcon(r){if(r.kind==="note"){const i=el("span","hw-notify-icon note-notify-icon","PDF");i.setAttribute("aria-hidden","true");return i;}return icon(student()?"bell":"check",true);}
 function toast(r){
  const id=idOf(r),card=el("div","hw-notify-toast"),main=button("hw-notify-toast-main","",()=>openSubmission(r)),x=button("hw-notify-close","×",()=>{state.active.delete(id);save();card.remove();});
  card.dataset.noticeId=id;x.setAttribute("aria-label","Закрыть уведомление");main.append(noticeIcon(r),copy(r,true));card.append(main,x);return card;
 }
 function renderToasts(){
  const wanted=visibleRows().filter(r=>state.active.has(idOf(r))&&!state.read.has(idOf(r))),existing=new Map([...toasts.children].map(c=>[c.dataset.noticeId,c]));
  for(const [id,card] of existing)if(!wanted.some(r=>idOf(r)===id))card.remove();
  for(let i=0;i<wanted.length;i++){
   const r=wanted[i],id=idOf(r),card=existing.get(id)||toast(r);
   if(toasts.children[i]!==card)toasts.insertBefore(card,toasts.children[i]||null);
  }
 }
 function dismissNotice(r){
  if(!eligible()||!state||scope!==scopeOf())return;const id=idOf(r);
  state.dismissed.add(id);state.active.delete(id);state.announced.add(id);
  lastDismissed={id,scope};undoBar.hidden=false;save();render();renderToasts();
 }
 function undoDismiss(){
  if(!state||!lastDismissed||lastDismissed.scope!==scopeOf())return;
  state.dismissed.delete(lastDismissed.id);lastDismissed=null;undoBar.hidden=true;save();render();renderToasts();
 }
 function swipeEnd(e,cancel=false){
  if(!swipe||swipe.pointer!==e.pointerId)return;const g=swipe;swipe=null;
  g.item.classList.remove("swiping");g.front.style.transform="";
  if(g.claimed){suppressClickUntil=Date.now()+350;if(e.cancelable)e.preventDefault();}
  const dx=e.clientX-g.x,dy=Math.abs(e.clientY-g.y);
  if(!cancel&&g.claimed&&dx<=-Math.min(85,g.item.clientWidth*.3)&&-dx>dy*1.35){renderPending=false;dismissNotice(g.row);}
  else if(renderPending){renderPending=false;render();}
 }
 function bindSwipe(item,front,r){
  item.addEventListener("pointerdown",e=>{
   if(!mobile.matches||e.pointerType!=="touch"||!e.isPrimary||e.target.closest(".hw-notify-dismiss")||swipe)return;
   swipe={pointer:e.pointerId,x:e.clientX,y:e.clientY,item,front,row:r,claimed:false};
  });
  item.addEventListener("pointermove",e=>{
   if(!swipe||swipe.pointer!==e.pointerId||swipe.item!==item)return;
   const g=swipe,dx=e.clientX-g.x,dy=Math.abs(e.clientY-g.y);
   if(!g.claimed){
    if(dy>12&&dy>Math.abs(dx)||dx>12){swipeEnd(e,true);return;}
    if(dx< -12&&-dx>dy*1.35){g.claimed=true;item.classList.add("swiping");try{item.setPointerCapture(e.pointerId);}catch{}}
   }
   if(g.claimed){front.style.transform="translateX("+Math.max(-item.clientWidth,Math.min(0,dx))+"px)";if(e.cancelable)e.preventDefault();}
  });
  item.addEventListener("pointerup",e=>swipeEnd(e));item.addEventListener("pointercancel",e=>swipeEnd(e,true));item.addEventListener("lostpointercapture",e=>{if(e.target===item)swipeEnd(e,true);});
 }
 list.addEventListener("click",e=>{if(Date.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
 function render(){
  if(!eligible()||!state)return;const count=visibleRows().filter(unread).length;badge.hidden=!count;badge.textContent=count>99?"99+":String(count);launcher.setAttribute("aria-label",(student()?"Уведомления о заданиях и конспектах":"Уведомления о сданных домашних работах")+(count?", новых: "+count:""));mark.disabled=!count;const visible=visibleRows();swipeHint.hidden=!visible.length;const signature=JSON.stringify([scope,visible.slice(0,100).map(r=>[r,unread(r)])]);if(signature===renderSignature)return;if(swipe){renderPending=true;return;}renderSignature=signature;list.replaceChildren();
  if(!visible.length){list.append(el("p","hw-notify-empty","Пока нет уведомлений."));return;}
  for(const r of visible.slice(0,100)){
   const b=button("hw-notify-row"+(unread(r)?" unread":""),"",()=>openSubmission(r));b.append(noticeIcon(r),copy(r));if(unread(r))b.append(el("span","hw-notify-unread"));
   const item=el("div","hw-notify-item"+(unread(r)?" unread":"")),front=el("div","hw-notify-front"),behind=el("div","hw-notify-behind","Скрыть"),x=button("hw-notify-dismiss","×",()=>dismissNotice(r));
   x.setAttribute("aria-label","Скрыть уведомление: "+r.title);x.title="Скрыть уведомление";behind.setAttribute("aria-hidden","true");front.append(b,x);item.append(behind,front);list.append(item);bindSwipe(item,front,r);
  }
 }
 async function fallback(){
  const data=await api("students"),pupils=data.students||[],out=[];let cursor=0;
  async function worker(){while(cursor<pupils.length){const p=pupils[cursor++];if(!teacher())return;try{const d=await api("homework?id="+encodeURIComponent(p.id));for(const h of d.homeworks||[])if(h.status==="submitted"&&Number.isFinite(h.submitted))out.push({studentId:p.id,alias:p.alias,teacherName:p.teacherName,homeworkId:h.id,title:h.title,submitted:h.submitted,total:h.tasks?.length||0,answered:h.results?.filter(r=>typeof r.answer==="string"&&r.answer.trim()).length||0});}catch(e){if(e.status!==404)throw e;}}}
  await Promise.all(Array.from({length:Math.min(5,pupils.length)},worker));return out;
 }
 async function getRows(){
  if(student()){const owner=signedIn.id,d=await api("homework");if(student()&&signedIn.id===owner){const payload={id:owner,assigned:(d.homeworks||[]).filter(h=>h.status==="assigned").length};window.OGEStudentHomeworkCount=payload;document.dispatchEvent(new CustomEvent("oge-student-homework-count",{detail:payload}));}return (d.homeworks||[]).filter(h=>h.status==="assigned"||state.announced.has(signedIn.id+":"+h.id)).map(h=>({studentId:signedIn.id,homeworkId:h.id,title:h.title,submitted:h.created,total:h.tasks?.length||0,due:h.due||""}));}
  if(optimized!==false)try{const d=await api("homework-notifications");if(!Array.isArray(d.submissions))throw Error("Некорректный список");optimized=true;return d.submissions;}catch(e){if(e.status!==404)throw e;optimized=false;}
  return fallback();
 }
 function mergeAndRender(){
  rows=[...hwRows,...noteRows].sort((a,b)=>b.submitted-a.submitted);
  const novel=rows.filter(r=>unread(r)&&!state.announced.has(idOf(r)));
  let noteToasts=0;
  for(const r of novel){state.announced.add(idOf(r));if(r.kind!=="note"||noteToasts++<1)state.active.add(idOf(r));}
  // Deleted PDFs must not keep an unread badge or a toast.
  const current=new Set(noteRows.map(idOf));for(const id of state.active)if(noteLoaded&&id.startsWith("note:")&&!current.has(id))state.active.delete(id);
  save();render();renderToasts();
 }
 function acceptNotes(items){
  if(!student()||!state||scope!==scopeOf()||!Array.isArray(items))return;
  noteRows=items.filter(n=>/^[a-f0-9]{32}$/.test(n.id)&&typeof n.title==="string"&&Number.isFinite(Date.parse(n.created))&&(!n.state||n.state==="ready")).map(n=>({kind:"note",studentId:signedIn.id,noteId:n.id,title:n.title,submitted:Date.parse(n.created)}));
  if(!state.notesInitialized){for(const r of noteRows)if(r.submitted<Date.now()-86400000){state.read.add(idOf(r));state.announced.add(idOf(r));}state.notesInitialized=true;}
  const noteIndex={id:signedIn.id,notes:noteRows.map(r=>({id:r.noteId,state:'ready'}))};window.OGEStudentNoteIndex=noteIndex;document.dispatchEvent(new CustomEvent('oge-student-note-index',{detail:noteIndex}));
  noteLoaded=true;noteStamp=Date.now();mergeAndRender();
 }
 document.addEventListener("oge-student-notes-loaded",e=>{if(enabled&&student()&&e.detail?.id===signedIn.id)acceptNotes(e.detail.notes);});
 document.addEventListener("oge-student-note-opened",e=>{if(!enabled||!state||!student()||scope!==scopeOf()||e.detail?.id!==signedIn.id)return;const id="note:"+signedIn.id+":"+e.detail.noteId;state.read.add(id);state.active.delete(id);save();render();renderToasts();});
 function poll(forceNotes=false){
  if(!enabled||!eligible()||document.hidden)return Promise.resolve();
  if(inflight)return inflight;
  if(!state||scope!==scopeOf()){scope=scopeOf();state=readState();lastDismissed=null;undoBar.hidden=true;rows=[];hwRows=[];noteRows=[];noteStamp=0;noteLoaded=false;optimized=null;toasts.replaceChildren();setSideOpen(state.sideOpen);title.textContent=student()?"Уведомления":"Сданные ДЗ";launcher.querySelector(".hw-notify-launcher-label").textContent=student()?"Уведомления":"ДЗ";toasts.setAttribute("aria-label",student()?"Новые задания и конспекты":"Новые сданные домашние работы");side.setAttribute("aria-label",student()?"Уведомления":"Сданные домашние работы");}
  const owner=scope;launcher.hidden=false;toasts.hidden=false;refresh.disabled=true;
  inflight=(async()=>{try{
   const checkNotes=student()&&(forceNotes||Date.now()-noteStamp>=NOTES_POLL);
   const [hw,notes]=await Promise.allSettled([getRows(),checkNotes?api("notes-list"):Promise.resolve(null)]);
   if(!enabled||!eligible()||owner!==scopeOf())return;
   if(hw.status==="fulfilled")hwRows=hw.value.filter(r=>/^[a-f0-9]{64}$/.test(r.studentId)&&/^[a-zA-Z0-9_-]{22}$/.test(r.homeworkId)&&Number.isFinite(r.submitted));
   if(checkNotes&&notes.status==="fulfilled"&&Array.isArray(notes.value?.notes)){acceptNotes(notes.value.notes);}
   else mergeAndRender();
   if(checkNotes&&notes.status==="rejected")noteStamp=Date.now();
   status.textContent=hw.status==="rejected"?"Не удалось обновить уведомления о ДЗ.":checkNotes&&notes.status==="rejected"?"Не удалось проверить новые конспекты.":"";
  }catch{if(enabled&&eligible())status.textContent="Не удалось обновить уведомления. Проверим снова автоматически.";}finally{inflight=null;refresh.disabled=false;clearTimeout(timer);if(enabled&&eligible()&&!document.hidden)timer=setTimeout(poll,optimized===false?FALLBACK_POLL:POLL);}})();
  return inflight;
 }
 function init(){if(enabled&&eligible()){launcher.hidden=false;poll();}else{launcher.hidden=true;side.hidden=true;toasts.hidden=true;toasts.replaceChildren();clearTimeout(timer);}}
 window.OGEAccountReady?.then(init);document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(timer);else init();});
 window.addEventListener("focus",()=>{if(enabled&&eligible()&&!inflight)poll();});
 $("logoutBtn")?.addEventListener("click",()=>{enabled=false;launcher.hidden=true;side.hidden=true;toasts.hidden=true;clearTimeout(timer);});
})();
