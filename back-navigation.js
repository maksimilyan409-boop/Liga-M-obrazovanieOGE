"use strict";
(()=>{
 const NS="ogeScreenHistoryV1",get=id=>document.getElementById(id);
 const main=document.querySelector("main");if(!main)return;
 const button=document.createElement("button");button.type="button";button.className="oge-screen-back";button.textContent="← Назад";button.hidden=true;main.prepend(button);
 const navs={challenge:"challengeNav",homework:"homeworkNav",exam:"examNav",mistakes:"mistakesNav",account:"accountNav",theory:"theoryNav",trainer:"theoryTrainerNav",flashcards:"theoryFlashcardsNav",progress:"progressNav",teacher:"teacherNav"};
 const visible=id=>{const el=get(id);return !!el&&!el.hidden;};
 const workspaces=()=>[...document.querySelectorAll('#practiceView>section[id^="fipi"][id$="Workspace"]:not([hidden])')];
 const key=r=>r?JSON.stringify(r.kind==="teacher-student"?[r.kind,r.student]:[r.kind,r.number||0,r.group||""]):"";
 function snapshot(){
  if(window.OGEMistakesReviewActive?.())return {kind:"mistakes"};
  if(window.OGEFavorites?.reviewing())return {kind:"favorite-review"};
  if(visible("practiceView")){
   if(visible("favoritesView"))return {kind:"favorites"};
   const p=window.OGEPracticeTopicNavigation?.snapshot();if(p)return {kind:"topics",number:p.number};
   const w=workspaces().find(e=>!e.classList.contains("mistake-review-workspace"));
   if(w){const n=Number(w.id.match(/\d+/)?.[0]);return {kind:"exercise",number:n,group:get("type"+n)?.value||"",mode:get("mode"+n)?.value||"order"};}
   return {kind:"bank"};
  }
  if(visible("cloudView")){const teacherRoute=window.OGETeacherDashboard?.route();if(teacherRoute)return teacherRoute;}
  if(visible("theoryView"))return {kind:visible("theoryTrainerView")?"trainer":visible("theoryFlashcardsView")?"flashcards":"theory"};
  for(const [kind,id] of [["challenge","challengeView"],["homework","homeworkView"],["exam","examView"],["mistakes","mistakesView"],["account","cloudView"],["progress","progressView"],["teacher","teacherView"]])if(visible(id))return {kind};
  return null;
 }
 const current=()=>history.state?.[NS];
 function write(route,replace=false,parent="",depth=0){
  const s={...(history.state||{}),[NS]:{route,parent,depth}};
  if(replace)history.replaceState(s,"");else history.pushState(s,"");
 }
 let initialized=false,applying=false,requested=false,timer=0,queued=null,popSerial=0;
 function update(){
  const route=snapshot(),state=current(),can=!!state&&state.depth>0;
  button.hidden=!can||!route||["topics","exercise"].includes(route.kind);
  for(const w of workspaces()){
   const b=w.querySelector(".workspace-head .close");if(b&&!w.classList.contains("mistake-review-workspace")){b.textContent=can?"← Назад":"← К списку заданий";b.setAttribute("aria-label",can?"Назад":"К списку заданий");}
  }
 }
 function init(){
  if(initialized||window.OGEPageRestorePending||window.OGEPageRestoring)return;
  const r=snapshot();if(!r)return;
  initialized=true;
  const old=current();
  if(old&&key(old.route)===key(r)){write(r,true,old.parent,old.depth);update();return;}
  if(old){write(r,true,old.parent,old.depth);update();return;}
  const bank={kind:"bank"};
  write(bank,true,"",0);
  if(r.kind==="exercise"&&r.number>=6){const t={kind:"topics",number:r.number};write(t,false,key(bank),1);write(r,false,key(t),2);}
  else if(r.kind!=="bank")write(r,false,key(bank),1);
  update();
 }
 function record(){
  if(!initialized){init();return;}
  if(applying||requested||window.OGEPracticeTopicNavigation?.pending()||window.OGEFavorites?.pending())return;
  const r=snapshot(),old=current();if(!r||!old)return;
  if(key(r)===key(old.route)){if(r.mode!==old.route.mode)write(r,true,old.parent,old.depth);update();return;}
  if(key(r)===old.parent){back();return;}
  if(r.kind==="exercise"&&r.number>=6&&old.route.kind==="bank"){
   const t={kind:"topics",number:r.number};write(t,false,key(old.route),old.depth+1);write(r,false,key(t),old.depth+2);
  }else write(r,false,key(old.route),old.depth+1);
  update();
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(record,40);}
 function back(){
  if(!initialized||applying||requested||!(current()?.depth>0))return false;
  requested=true;clearTimeout(timer);history.back();
  setTimeout(()=>{if(requested){requested=false;schedule();}},1200);
  return true;
 }
 function closeWorkspaces(except=0){
  for(const w of workspaces()){const n=Number(w.id.match(/\d+/)?.[0]);if(n!==except)w.querySelector(".workspace-head .close")?.click();}
 }
 async function restore(r,serial){
  if(!r)return;
  const p=window.OGEPracticeTopicNavigation;
  if(r.kind==="favorites"||r.kind==="favorite-review"){window.OGEFavorites?.open();return;}
  if(["bank","topics","exercise"].includes(r.kind)){
   window.OGEFavorites?.close();
   if(!visible("practiceView"))get("practiceNav")?.click();
   p?.close(false);
   if(r.kind==="bank"){closeWorkspaces();window.scrollTo({top:0,behavior:"instant"});return;}
   if(r.kind==="topics"){closeWorkspaces();await p?.open(r.number,false);return;}
   closeWorkspaces(r.number);
   await loadSection(r.number);if(serial!==popSerial)return;
   const t=get("type"+r.number),m=get("mode"+r.number);
   if(t&&m){
    let changed=false;
    if([...t.options].some(o=>o.value===r.group)&&t.value!==r.group){t.value=r.group;changed=true;}
    if(["order","random"].includes(r.mode)&&m.value!==r.mode){m.value=r.mode;changed=true;}
    if(changed)t.dispatchEvent(new Event("change",{bubbles:true}));
   }
   await selectTask(r.number);
  }else if(r.kind==="teacher-student"){
   if(!visible("cloudView")){get("accountNav")?.click();await window.OGEAccountViewReady;}
   if(serial===popSerial)await window.OGETeacherDashboard?.openStudent(r.student);
  }else if(navs[r.kind]){p?.close(false);if(r.kind==="account"&&visible("cloudView"))window.OGETeacherDashboard?.showList(false);else get(navs[r.kind])?.click();window.scrollTo({top:0,behavior:"instant"});}
 }
 window.addEventListener("popstate",e=>{
  requested=false;clearTimeout(timer);const next=e.state?.[NS];if(!next){return;}
  queued={route:next.route,serial:++popSerial};if(applying)return;
  applying=true;
  (async()=>{try{while(queued){const job=queued;queued=null;try{await restore(job.route,job.serial);}catch(err){console.warn("Navigation restore failed",err);}}}finally{applying=false;update();}})();
 });
 button.onclick=back;
 document.addEventListener("click",e=>{
  if(!e.isTrusted)return;
  const b=e.target.closest(".practice-topic-back,.workspace-head .close");
  if(b&&!b.closest(".mistake-review-workspace")&&back()){e.preventDefault();e.stopImmediatePropagation();return;}
 },true);
 const watcher=new MutationObserver(schedule);
 for(const id of ["practiceView","challengeView","homeworkView","theoryView","theoryTrainerView","theoryFlashcardsView","examView","mistakesView","cloudView","progressView","teacherView","practiceTopicScreen","favoritesView",...Array.from({length:25},(_,i)=>"fipi"+(i+1)+"Workspace")]){
  const el=get(id);if(el)watcher.observe(el,{attributes:true,attributeFilter:["hidden"]});
 }
 document.addEventListener("change",schedule);window.addEventListener("oge-topic-settled",schedule);window.addEventListener("oge-teacher-screen",schedule);window.addEventListener("oge-favorites-settled",schedule);
 const initTimer=setInterval(()=>{init();if(initialized)clearInterval(initTimer);},50);
 // Only a deliberate horizontal gesture near the left edge, never a vertical scroll,
 // form interaction or an overflowing math/table section. Native browser Back is also supported.
 let gesture=null;
 document.addEventListener("touchstart",e=>{
  gesture=null;if(e.touches.length!==1||applying||requested||!current()?.depth)return;
  const t=e.touches[0],target=e.target;
  if(t.clientX>36||target.closest("input,textarea,select,dialog,[contenteditable=true]"))return;
  for(let el=target;el&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+3&&["auto","scroll"].includes(getComputedStyle(el).overflowX))return;}
  gesture={x:t.clientX,y:t.clientY,time:Date.now(),state:key(current().route),serial:popSerial,claimed:false};
 },{passive:true});
 document.addEventListener("touchmove",e=>{
  if(!gesture||e.touches.length!==1){gesture=null;return;}
  const t=e.touches[0],dx=t.clientX-gesture.x,dy=Math.abs(t.clientY-gesture.y);
  if(!gesture.claimed){if(dy>18&&dy>dx||dx< -12){gesture=null;return;}if(dx>17&&dx>dy*1.6){gesture.claimed=true;}}
  if(gesture.claimed&&e.cancelable)e.preventDefault();
 },{passive:false});
 document.addEventListener("touchend",e=>{
  const g=gesture;gesture=null;if(!g||!g.claimed||!e.changedTouches.length||g.serial!==popSerial||key(current()?.route)!==g.state)return;
  const t=e.changedTouches[0],dx=t.clientX-g.x,dy=Math.abs(t.clientY-g.y);
  if(dx>=85&&dx>dy*1.8&&Date.now()-g.time<1000){setTimeout(()=>{if(g.serial===popSerial&&key(current()?.route)===g.state)back();},120);}
 },{passive:true});
 document.addEventListener("touchcancel",()=>{gesture=null;},{passive:true});
})();
