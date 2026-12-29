"use strict";
(()=>{
 const SLOT=5000,MAX_IDLE=180000,SYNC=300000,QUEUE="oge-active-time-pending-v1",NOTICE="oge-active-time-notice-v1";
 const $id=id=>document.getElementById(id),el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const show=id=>{const e=$id(id);return !!e&&!e.hidden&&e.getClientRects().length>0;};
 const isStudent=()=>typeof signedIn!=="undefined"&&signedIn?.role==="student"&&signedIn.id===accountScope;
 let lastInput=Date.now(),previous=null,lastSent=0,inflight=null,unsupported=false,ready=false;
 function queue(){try{const data=JSON.parse(practiceStorage.getItem(QUEUE)||"{}");return data&&typeof data==="object"&&!Array.isArray(data)?data:{};}catch{return {};}}
 function saveQueue(data){try{practiceStorage.setItem(QUEUE,JSON.stringify(data));return true;}catch{return false;}}
 function record(slot,n){const q=queue();if(!Object.hasOwn(q,slot)||q[slot]===0&&n){q[slot]=n;saveQueue(q);}}
 function currentTask(){
  if(show("practiceView")&&!$id("practiceView").classList.contains("practice-topic-picking")){
   const w=[...$id("practiceView").querySelectorAll('section[id^="fipi"][id$="Workspace"]')].find(x=>!x.hidden&&x.getClientRects().length);
   if(w){const n=Number(w.id.match(/fipi(\d+)Workspace/)?.[1]);if(n>=1&&n<=25)return n;}
  }
  if(show("examView")&&show("examRun")&&!show("examResult")){const n=Number($id("examTaskTitle")?.textContent.match(/№\s*(\d+)/)?.[1]);return n>=1&&n<=25?n:26;}
  if(show("homeworkView")&&show("hwWork")&&show("hwSubmitCard")&&!$id("hwSubmit")?.disabled){const n=Number($id("hwTaskTitle")?.textContent.match(/№\s*(\d+)/)?.[1]);return n>=1&&n<=25?n:26;}
  return 0;
 }
 function visible(){return ready&&isStudent()&&!document.hidden&&document.hasFocus()&&(!window.OGEPageRestorePending&&!window.OGEPageRestoring);}
 function snapshot(){return {wall:Date.now(),mono:performance.now(),active:visible()&&Date.now()-lastInput<MAX_IDLE,n:currentTask()};}
 function tick(){const now=snapshot(),old=previous;previous=now;if(!old||!old.active||!now.active)return;const dt=now.mono-old.mono;if(dt<3500||dt>9000||Math.abs(now.wall-old.wall-dt)>3000)return;const slot=Math.floor(now.wall/SLOT)-1;if(slot>=0)record(slot,old.n);}
 async function flush(force=false){
  if(!ready||!isStudent()||unsupported||!navigator.onLine||!window.OGE_CLOUD_ENDPOINT)return;
  if(inflight)return inflight;
  if(!force&&Date.now()-lastSent<60000)return;
  const q=queue(),now=Math.floor(Date.now()/SLOT);let changed=false;
  for(const key of Object.keys(q)){const k=Number(key);if(!Number.isSafeInteger(k)||k<now-7*17280||k>now||!Number.isInteger(q[key])||q[key]<0||q[key]>26){delete q[key];changed=true;}}
  if(changed)saveQueue(q);
  const slots=Object.entries(q).slice(0,600).map(([k,v])=>[Number(k),v]);if(!slots.length)return;
  lastSent=Date.now();const scope=accountScope,token=sessionStorage.getItem(cloudSessionKey),url=new URL(window.OGE_CLOUD_ENDPOINT);url.searchParams.set("action","activity");
  inflight=(async()=>{try{const r=await fetch(url,{method:"POST",headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({slots}),keepalive:true,cache:"no-store"});if(r.status===404){unsupported=true;return;}if(!r.ok||!(await r.json()).ok||scope!==accountScope)return;const remaining=queue();for(const [k,v] of slots)if(remaining[k]===v)delete remaining[k];saveQueue(remaining);}catch{}finally{inflight=null;}})();return inflight;
 }
 for(const name of ["pointerdown","keydown","touchstart","scroll","wheel"])document.addEventListener(name,e=>{if(e.isTrusted)lastInput=Date.now();},{capture:true,passive:true});
 window.addEventListener("focus",()=>{lastInput=Date.now();previous=snapshot();});window.addEventListener("blur",()=>{previous=null;});
 document.addEventListener("visibilitychange",()=>{previous=null;if(document.hidden)flush(false);else lastInput=Date.now();});
 window.addEventListener("pagehide",()=>{previous=null;flush(true);});window.addEventListener("online",()=>flush(true));
 setInterval(tick,SLOT);setInterval(()=>flush(false),SYNC);
 // The notice is visible to students before measurement starts. No content of input events is stored.
 function studentNotice(){
  if(!isStudent())return;
  const note=$id("accountNote");if(note)note.textContent="Результаты и активное время занятий сохраняются в аккаунте и видны преподавателю. Учитывается только открытая активная вкладка; при бездействии таймер останавливается.";
  let acknowledged=false;try{acknowledged=practiceStorage.getItem(NOTICE)==="1";}catch{}
  if(acknowledged){ready=true;previous=snapshot();return;}
  const banner=el("div","activity-student-notice"),copy=el("div",""),title=el("strong","","Учёт времени занятий"),text=el("p","","Преподаватель видит активное время занятий по дням. Фоновые вкладки и длительное бездействие не учитываются. Содержимое ввода не записывается."),ok=el("button","secondary","Понятно");ok.type="button";
  copy.append(title,text);banner.append(copy,ok);document.querySelector("main")?.prepend(banner);ok.onclick=()=>{try{practiceStorage.setItem(NOTICE,"1");}catch{}banner.remove();ready=true;lastInput=Date.now();previous=snapshot();};
 }
 Promise.resolve(window.OGEAccountReady).then(studentNotice);
 const logout=$id("logoutBtn"),logoutOriginal=logout?.onclick;if(logoutOriginal)logout.onclick=async function(e){if(isStudent()){previous=null;await Promise.race([flush(true),new Promise(resolve=>setTimeout(resolve,1500))]);}return logoutOriginal.call(this,e);};
 // Teacher-only daily time summary. Refresh is independent of the existing five-second results poll.
 const panel=el("section","activity-panel"),top=el("div","activity-panel-head"),title=el("h3","","Время занятий"),controls=el("div","activity-controls"),date=el("input","activity-date"),today=el("button","secondary","Сегодня"),refresh=el("button","secondary","Обновить"),status=el("p","activity-status"),content=el("div","activity-content");
 panel.hidden=true;date.type="date";date.setAttribute("aria-label","Дата занятий");today.type=refresh.type="button";controls.append(date,today,refresh);top.append(title,controls);panel.append(top,status,content);$id("studentDetails")?.before(panel);
 let shownId="",ticket=0,data=null,busy=false;
 const minutes=seconds=>{const m=Math.floor((seconds||0)/60),h=Math.floor(m/60);return h?h+" ч "+m%60+" мин":m?m+" мин":seconds?"< 1 мин":"0 мин";};
 const dateText=d=>d.slice(8,10)+"."+d.slice(5,7)+"."+d.slice(0,4);
 function render(){
  content.replaceChildren();if(!data?.days?.length)return;const day=data.days[0];date.value=day.date;date.max=data.today;
  const metrics=el("div","activity-metrics");for(const [label,value] of [["Активное время на сайте",minutes(day.activeSeconds)],["Время в заданиях",minutes(day.practiceSeconds)],["Ответов",String(day.attempts)],["Верно решено",String(day.solved)]]){const card=el("div","activity-metric");card.append(el("span","",label),el("strong","",value));metrics.append(card);}content.append(metrics);
  const numbers=day.numbers.map((v,i)=>({n:i+1,v})).filter(o=>o.v>0).sort((a,b)=>a.n-b.n);
  if(numbers.length){const section=el("div","activity-numbers");section.append(el("h4","","Время по номерам"));const max=Math.max(...numbers.map(o=>o.v));for(const {n,v} of numbers){const row=el("div","activity-number-row"),track=el("div","activity-track"),fill=el("div","activity-fill");fill.style.width=(v/max*100)+"%";track.append(fill);row.append(el("span","",n===26?"Другие задания":"№"+n),track,el("strong","",minutes(v)));section.append(row);}content.append(section);}
  const history=el("div","activity-history");history.append(el("h4","","Последние 7 дней"));const head=el("div","activity-history-row activity-history-head");head.append(el("span","","Дата"),el("span","","На сайте"),el("span","","В задачах"));history.append(head);for(const d of data.days){const row=el("div","activity-history-row");if(d.date===day.date)row.classList.add("activity-day-selected");row.append(el("span","",dateText(d.date)),el("span","",minutes(d.activeSeconds)),el("span","",minutes(d.practiceSeconds)));history.append(row);}content.append(history,el("p","activity-footnote","Время приблизительное, обновляется после синхронизации. День сменяется в 00:00 (Калининград, UTC+2)."));
 }
 async function load(id,chosen=""){
  if(!id||signedIn?.role!=="teacher")return;const mine=++ticket;busy=true;status.textContent="Загружаем время занятий…";refresh.disabled=true;
  try{const response=await api("activity-history?id="+encodeURIComponent(id)+(chosen?"&date="+encodeURIComponent(chosen):""));if(mine!==ticket||id!==selectedStudentId)return;data=response;status.textContent="";render();}
  catch(e){if(mine!==ticket)return;status.textContent=e.status===404?"Сервер ещё не поддерживает статистику времени. Обновите Worker.":"Не удалось загрузить время. Нажмите «Обновить».";}
  finally{if(mine===ticket){busy=false;refresh.disabled=false;}}
 }
 function select(id){if(!id||signedIn?.role!=="teacher"){panel.hidden=true;shownId="";data=null;ticket++;return;}panel.hidden=false;if(shownId===id)return;shownId=id;data=null;content.replaceChildren();date.value="";date.removeAttribute("max");load(id);}
 const renderOld=renderStudentDetail;renderStudentDetail=function(d){renderOld(d);select(d.student.id);};
 $id("studentList")?.addEventListener("click",()=>{if(shownId!==selectedStudentId){panel.hidden=true;content.replaceChildren();ticket++;shownId="";} });
 new MutationObserver(()=>{if(!selectedStudentId)select("");}).observe($id("studentDetails"),{childList:true});
 date.onchange=()=>{if(date.value)load(shownId,date.value);};today.onclick=()=>load(shownId);refresh.onclick=()=>load(shownId,date.value);setInterval(()=>{if(!busy&&shownId&&signedIn?.role==="teacher"&&!document.hidden&&show("cloudView")&&!panel.hidden)load(shownId,date.value===data?.today?"":date.value);},SYNC);
})();
