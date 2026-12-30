"use strict";
(()=>{
 const get=id=>document.getElementById(id),root=get("catalogHome");
 if(!root)return;
 const read=(key,fallback)=>{try{return JSON.parse(practiceStorage.getItem(key)||"null")??fallback;}catch{return fallback;}};
 const foldKey="oge-catalog-fold-v1",foldNames=["Practical","First","Second"],view=get("practiceView");
 const savedFolds=read(foldKey,[]),folds=foldNames.map((_,i)=>Array.isArray(savedFolds)&&savedFolds[i]===true);
 function renderFolds(){
  for(let i=0;i<foldNames.length;i++){
   const name=foldNames[i],button=get("catalogFold"+name);
   view.setAttribute("data-fold-"+name.toLowerCase(),folds[i]?"open":"closed");
   button.setAttribute("aria-expanded",String(folds[i]));
  }
  get("catalogFoldAll").textContent=folds.some(Boolean)?"Свернуть все":"Раскрыть все";
 }
 function saveFolds(){try{practiceStorage.setItem(foldKey,JSON.stringify(folds));}catch{}renderFolds();}
 foldNames.forEach((name,i)=>get("catalogFold"+name).onclick=()=>{folds[i]=!folds[i];saveFolds();});
 get("catalogFoldAll").onclick=()=>{folds.fill(!folds.some(Boolean));saveFolds();};
 renderFolds();
 const jumpCatalog=()=>get("catalogFoldToolbar")?.scrollIntoView({block:"start",behavior:"smooth"});
 const dailyKey="oge-catalog-daily-v1",resumeKey="oge-practice-resume-last-v1";
 const dt=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Kaliningrad",year:"numeric",month:"2-digit",day:"2-digit"});
 const iso=d=>{const parts=Object.fromEntries(dt.formatToParts(d).map(p=>[p.type,p.value]));return parts.year+"-"+parts.month+"-"+parts.day;};
 const today=()=>iso(new Date());
 const dateShort=s=>s.slice(8,10)+"."+s.slice(5,7);
 const dayWord=n=>n%10===1&&n%100!==11?"день":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"дня":"дней";
 const safeLast=()=>{const r=read(resumeKey,null);return r&&Number.isInteger(r.number)&&r.number>=1&&r.number<=25&&Number.isInteger(r.index)&&r.index>=0&&Number.isInteger(r.total)&&r.total>r.index?r:null;};
 function renderResume(){
  const last=safeLast(),head=get("homeResumeHeading"),name=get("homeResumeTitle"),detail=get("homeResumeDetail"),button=get("homeResumeButton"),track=get("homeResumeTrack");
  head.textContent=last?"Продолжить тренировку":"Начать тренировку";
  name.textContent=last?"№"+last.number+" · "+(last.number<=5&&last.group?last.group:topics[last.number-1]):"Выбери задание из каталога";
  detail.textContent=last?(last.number>=6&&last.group?last.group+" · ":"")+"Задание "+(last.index+1)+" из "+last.total:"Все номера ОГЭ в одном месте.";
  const p=last&&window.OGEPracticeMastery?.number(last.number,last.group||"");
  track.hidden=!p?.total;track.firstElementChild.style.width=p?.total?100*p.correct/p.total+"%":"0";
  track.setAttribute("aria-label",p?.total?"Решено "+p.correct+" из "+p.total:"");
  button.textContent=last?"Продолжить →":"К заданиям →";get("homeJumpCatalog").hidden=!last;
 }
 get("homeJumpCatalog").onclick=()=>jumpCatalog();
 get("homeResumeButton").onclick=()=>{
  const last=safeLast(),original=get("practiceResumeCard")?.querySelector("button");
  if(last&&original){original.click();return;}
  jumpCatalog();
 };
 function dailyHistory(){const r=read(dailyKey,{});return r&&typeof r==="object"&&!Array.isArray(r)?r:{};}
 function renderRecommendations(){
  const list=get("homeRecommendationsList"),empty=get("homeRecommendationsEmpty");
  const history=typeof records!=="undefined"&&Array.isArray(records)?records:read("oge-fipi-practice-v1",[]);
  const latest=new Map();
  for(const r of Array.isArray(history)?history:[]){
   const n=r?.number,id=String(r?.task??String(r?.code||"").replace(/^Задача\s+/,"")).trim();
   if(!Number.isInteger(n)||n<1||n>19||!id||typeof r.correct!=="boolean")continue;
   const k=n+":"+id,old=latest.get(k),time=Number(r.time)||0;
   if(!old||time>=old.time)latest.set(k,{n,correct:r.correct,time});
  }
  const numbers=new Map();
  for(const r of latest.values()){
   const p=numbers.get(r.n)||{n:r.n,total:0,correct:0};p.total++;p.correct+=Number(r.correct);numbers.set(r.n,p);
  }
  const ranked=[...numbers.values()].filter(p=>p.total>=3&&p.total-p.correct>=2&&p.correct/p.total<0.7)
   .sort((a,b)=>a.correct/a.total-b.correct/b.total||(b.total-b.correct)-(a.total-a.correct)||a.n-b.n).slice(0,2);
  const fingerprint=JSON.stringify(ranked);
  if(list.dataset.fingerprint!==fingerprint){
   list.dataset.fingerprint=fingerprint;list.replaceChildren();
   for(const p of ranked){
    const row=document.createElement("button");row.type="button";row.className="home-recommendation-row";
    const copy=document.createElement("span"),title=document.createElement("strong"),detail=document.createElement("small"),action=document.createElement("span");
    title.textContent="№"+p.n+" · "+topics[p.n-1];detail.textContent=p.correct+" из "+p.total+" верно";
    copy.append(title,detail);action.className="home-recommendation-action";action.textContent="Повторить →";
    row.append(copy,action);
    row.onclick=()=>{if(p.n>=6&&window.OGEPracticeTopicNavigation?.open)window.OGEPracticeTopicNavigation.open(p.n,false);else selectTask(p.n);};
    list.append(row);
   }
  }
  empty.hidden=ranked.length>0;
  empty.textContent=[...numbers.values()].some(p=>p.total>=3)?"Пока нет тем, которые нужно дополнительно повторить.":"Рекомендации появятся после решения нескольких разных задач.";
 }
 function renderActivity(){
  const countByDate=new Map(),add=(day,n=1)=>countByDate.set(day,(countByDate.get(day)||0)+n);
  const history=typeof records!=="undefined"&&Array.isArray(records)?records:read("oge-fipi-practice-v1",[]);
  const startDate=new Date(today()+"T00:00:00Z");startDate.setUTCDate(startDate.getUTCDate()-29);const first=startDate.toISOString().slice(0,10),last=today();
  if(Array.isArray(history))for(const r of history){if(!Number.isFinite(r?.time))continue;const d=iso(new Date(r.time));if(d>=first&&d<=last)add(d);}
  for(const [d,state] of Object.entries(dailyHistory()))if(state?.attempted&&d>=first&&d<=last)add(d);
  const grid=get("homeActivityGrid");if(!grid)return;grid.replaceChildren();
  let active=0;for(let i=0;i<30;i++){
   const d=new Date(startDate);d.setUTCDate(d.getUTCDate()+i);const key=d.toISOString().slice(0,10),n=countByDate.get(key)||0;active+=Number(n>0);
   const item=document.createElement("span");item.className="home-activity-day"+(i===29?" today":"");item.dataset.level=n===0?"0":n<4?"1":n<10?"2":"3";item.title=dateShort(key)+" · "+(n?n+" ответов":"Нет ответов");item.setAttribute("aria-label",item.title);grid.append(item);
  }
  get("homeActivityCount").textContent=active+" "+dayWord(active);get("homeActivityStart").textContent=dateShort(first);
 }
 function refresh(){renderResume();renderRecommendations();renderActivity();}
 refresh();
 const obs=new MutationObserver(refresh);
 for(const id of ["mastered","catalogSolvedCount","practiceResumeCard"]) {const e=get(id);if(e)obs.observe(e,{childList:true,subtree:true,characterData:true,attributes:id==="practiceResumeCard",attributeFilter:id==="practiceResumeCard"?["hidden"]:undefined});}
 obs.observe(get("practiceView"),{attributes:true,attributeFilter:["hidden","class"]});
 Promise.resolve(window.OGEAccountReady).then(refresh).catch(()=>{});
 window.addEventListener("oge-student-activity-open",renderActivity);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh();});
 setInterval(()=>{if(!document.hidden&&!get("practiceView").hidden)refresh();},60000);
})();
