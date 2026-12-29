"use strict";
(()=>{
 const get=id=>document.getElementById(id),root=get("catalogHome");
 if(!root)return;
 const read=(key,fallback)=>{try{return JSON.parse(practiceStorage.getItem(key)||"null")??fallback;}catch{return fallback;}};
 const write=(key,value)=>{try{practiceStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
 const dailyKey="oge-catalog-daily-v1",resumeKey="oge-practice-resume-last-v1";
 const dt=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Kaliningrad",year:"numeric",month:"2-digit",day:"2-digit"});
 const iso=d=>{const parts=Object.fromEntries(dt.formatToParts(d).map(p=>[p.type,p.value]));return parts.year+"-"+parts.month+"-"+parts.day;};
 const today=()=>iso(new Date());
 const dateShort=s=>s.slice(8,10)+"."+s.slice(5,7);
 const dayWord=n=>n%10===1&&n%100!==11?"день":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"дня":"дней";
 const safeLast=()=>{const r=read(resumeKey,null);return r&&Number.isInteger(r.number)&&r.number>=1&&r.number<=25&&Number.isInteger(r.index)&&r.index>=0&&Number.isInteger(r.total)&&r.total>r.index?r:null;};
 function renderResume(){
  const last=safeLast(),head=get("homeResumeHeading"),name=get("homeResumeTitle"),detail=get("homeResumeDetail"),button=get("homeResumeButton"),track=get("homeResumeTrack");
  head.textContent=last?"Продолжить подготовку":"Начать подготовку";
  name.textContent=last?"№"+last.number+" · "+(last.number<=5&&last.group?last.group:topics[last.number-1]):"Выбери задание из каталога";
  detail.textContent=last?(last.number>=6&&last.group?last.group+" · ":"")+"Задание "+(last.index+1)+" из "+last.total:"Все номера ОГЭ в одном месте.";
  const p=last&&window.OGEPracticeMastery?.number(last.number,last.group||"");
  track.hidden=!p?.total;track.firstElementChild.style.width=p?.total?100*p.correct/p.total+"%":"0";
  track.setAttribute("aria-label",p?.total?"Решено "+p.correct+" из "+p.total:"");
  button.textContent=last?"Продолжить →":"К заданиям →";get("homeJumpCatalog").hidden=!last;
 }
 get("homeJumpCatalog").onclick=()=>get("practicalPrototypeBank")?.scrollIntoView({block:"start",behavior:"smooth"});
 get("homeResumeButton").onclick=()=>{
  const last=safeLast(),original=get("practiceResumeCard")?.querySelector("button");
  if(last&&original){original.click();return;}
  get("practicalPrototypeBank")?.scrollIntoView({block:"start",behavior:"smooth"});
 };
 function dailyProblem(date){
  const day=Math.floor(Date.parse(date+"T00:00:00Z")/86400000);
  const a=2+(day%7+7)%7,x=3+((day*7+Math.floor(day/5))%17+17)%17,b=4+((day%13+13)%13);
  switch((day%5+5)%5){
   case 0:return {topic:"№9 · Уравнения",question:a+"x + "+b+" = "+(a*x+b),prompt:"Найди x.",answer:x,explain:"Вычитаем "+b+" из обеих частей и делим на "+a+"."};
   case 1:return {topic:"№6 · Вычисления",question:(5*a)+" · "+x+" − "+(a*b),prompt:"Вычисли значение выражения.",answer:5*a*x-a*b,explain:"Сначала выполняем умножение, затем вычитание."};
   case 2:return {topic:"№15 · Геометрия",question:"Основание "+(2*a)+" см, высота "+x+" см.",prompt:"Найди площадь треугольника в см².",answer:a*x,explain:"Площадь равна половине произведения основания на высоту."};
   case 3:return {topic:"№14 · Прогрессии",question:"a₁ = "+x+", d = "+a+". Найди a₅.",prompt:"Арифметическая прогрессия.",answer:x+4*a,explain:"a₅ = a₁ + 4d."};
   default:return {topic:"№6 · Проценты",question:"Найди "+(5*a)+"% от "+(20*x)+".",prompt:"Вычисли значение.",answer:a*x,explain:"Умножаем число на процент и делим на 100."};
  }
 }
 function dailyHistory(){const r=read(dailyKey,{});return r&&typeof r==="object"&&!Array.isArray(r)?r:{};}
 function renderDaily(){
  const date=today(),q=dailyProblem(date),state=dailyHistory()[date];
  get("homeDailyDate").textContent=dateShort(date);
  get("homeDailyTopic").textContent=q.topic;
  get("homeDailyQuestion").textContent=q.question;
  get("homeDailyButton").textContent=state?.solved?"✓ Решено сегодня":"Решить задачу →";
 }
 const dialog=document.createElement("dialog");dialog.className="home-daily-dialog";dialog.setAttribute("aria-label","Задача дня");document.body.append(dialog);
 get("homeDailyButton").onclick=()=>{
  const day=today(),q=dailyProblem(day),prev=dailyHistory()[day];
  dialog.replaceChildren();
  const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
  const head=el("div","home-card-head"),close=el("button","sheet-picker-close","×");close.type="button";close.setAttribute("aria-label","Закрыть");close.onclick=()=>dialog.close();head.append(el("h2","","Задача дня"),close);
  const topic=el("p","home-activity-note",q.topic+" · "+q.prompt),question=el("p","daily-question",q.question),form=el("form"),input=el("input"),check=el("button","primary","Проверить ответ"),feedback=el("p","home-daily-feedback");
  input.inputMode="decimal";input.placeholder="Ответ";input.setAttribute("aria-label","Ответ");input.required=true;
  check.type="submit";feedback.setAttribute("role","status");
  function solved(){input.value=String(q.answer);input.disabled=true;check.disabled=true;check.textContent="Решено";feedback.className="home-daily-feedback correct";feedback.textContent="Верно! "+q.explain;}
  if(prev?.solved)solved();
  form.onsubmit=e=>{
   e.preventDefault();const raw=input.value.trim().replace(",",".");if(!raw||!Number.isFinite(Number(raw)))return;
   const good=Number(raw)===q.answer,history=dailyHistory();history[day]={attempted:true,solved:good||history[day]?.solved===true};
   const keep=Object.keys(history).sort().slice(-60);write(dailyKey,Object.fromEntries(keep.map(k=>[k,history[k]])));
   if(good)solved();else{feedback.className="home-daily-feedback incorrect";feedback.textContent="Пока неверно. Попробуй ещё раз.";}
   renderDaily();renderActivity();
  };
  form.append(input,check,feedback);dialog.append(head,topic,question,form);dialog.showModal();close.focus({preventScroll:true});
 };
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
 function renderActivity(){
  const countByDate=new Map(),add=(day,n=1)=>countByDate.set(day,(countByDate.get(day)||0)+n);
  const history=typeof records!=="undefined"&&Array.isArray(records)?records:read("oge-fipi-practice-v1",[]);
  const startDate=new Date(today()+"T00:00:00Z");startDate.setUTCDate(startDate.getUTCDate()-29);const first=startDate.toISOString().slice(0,10),last=today();
  if(Array.isArray(history))for(const r of history){if(!Number.isFinite(r?.time))continue;const d=iso(new Date(r.time));if(d>=first&&d<=last)add(d);}
  for(const [d,state] of Object.entries(dailyHistory()))if(state?.attempted&&d>=first&&d<=last)add(d);
  const grid=get("homeActivityGrid");grid.replaceChildren();
  let active=0;for(let i=0;i<30;i++){
   const d=new Date(startDate);d.setUTCDate(d.getUTCDate()+i);const key=d.toISOString().slice(0,10),n=countByDate.get(key)||0;active+=Number(n>0);
   const item=document.createElement("span");item.className="home-activity-day"+(i===29?" today":"");item.dataset.level=n===0?"0":n<4?"1":n<10?"2":"3";item.title=dateShort(key)+" · "+(n?n+" ответов":"Нет ответов");item.setAttribute("aria-label",item.title);grid.append(item);
  }
  get("homeActivityCount").textContent=active+" "+dayWord(active);get("homeActivityStart").textContent=dateShort(first);
 }
 get("homeNewsTheory").onclick=()=>get("theoryNav").click();
 get("homeNewsTrainer").onclick=()=>get("theoryTrainerNav").click();
 function refresh(){renderResume();renderDaily();renderActivity();}
 refresh();
 const obs=new MutationObserver(refresh);
 for(const id of ["mastered","catalogSolvedCount","practiceResumeCard"]) {const e=get(id);if(e)obs.observe(e,{childList:true,subtree:true,characterData:true,attributes:id==="practiceResumeCard",attributeFilter:id==="practiceResumeCard"?["hidden"]:undefined});}
 obs.observe(get("practiceView"),{attributes:true,attributeFilter:["hidden","class"]});
 Promise.resolve(window.OGEAccountReady).then(refresh).catch(()=>{});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh();});
 setInterval(()=>{if(!document.hidden&&!get("practiceView").hidden)refresh();},60000);
})();
