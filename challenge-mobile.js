
"use strict";
(()=>{
 const key="oge-challenge-habits-v1",days=21,tasks=["Встал в запланированное время","Выполнил утреннюю рутину"],total=days*tasks.length;
 const view=$("challengeView"),rows=$("challengeRows"),nav=$("challengeNav");
 function read(){try{const v=JSON.parse(practiceStorage.getItem(key)||"null");if(Array.isArray(v)&&v.length===total)return v.map(x=>[0,1,-1].includes(x)?x:0);}catch{}return Array(total).fill(0);}
 let marks=read(),cells=[],calendarButtons=[],selectedDay=0;
 const dayKey="oge-challenge-selected-day-v1";
 function getDay(){try{const raw=practiceStorage.getItem(dayKey),n=Number(raw);if(raw!==null&&Number.isInteger(n)&&n>=0&&n<days)return n;}catch{}const i=marks.findIndex(x=>x===0);return i<0?days-1:Math.floor(i/tasks.length);}
 function setDay(day){selectedDay=Math.max(0,Math.min(days-1,day));try{practiceStorage.setItem(dayKey,String(selectedDay));}catch{}refresh();}
 function persist(){try{practiceStorage.setItem(key,JSON.stringify(marks));$("challengeSaveStatus").textContent="";}catch{$("challengeSaveStatus").textContent="Не удалось сохранить отметки в браузере.";}}
 function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
 function refresh(){
  const done=marks.filter(x=>x===1).length,failed=marks.filter(x=>x===-1).length,percent=Math.round(100*done/total);
  $("challengePercent").textContent=percent+"%";$("challengeDone").textContent=String(done);
  $("challengeSkipped").textContent=String(failed);$("challengeRemaining").textContent=String(total-done-failed);
  $("challengeProgressFill").style.width=(100*done/total)+"%";
  $("challengeProgress").setAttribute("aria-valuenow",String(percent));
  $("challengeProgress").setAttribute("aria-valuetext",done+" из "+total+" выполнено");
  $("challengeReset").disabled=marks.every(x=>x===0);
  for(let i=0;i<cells.length;i++){const value=marks[i],c=cells[i];c.root.dataset.state=value===1?"done":value===-1?"failed":"unset";c.yes.setAttribute("aria-pressed",String(value===1));c.no.setAttribute("aria-pressed",String(value===-1));}
  for(let day=0;day<days;day++){
   const d=rows.children[day],m=marks.slice(day*2,day*2+2);d.dataset.dayState=m.every(x=>x===1)?"done":m.some(x=>x===-1)?"failed":"unset";d.dataset.selected=String(day===selectedDay);
   const item=calendarButtons[day];if(item){item.button.setAttribute("aria-pressed",String(day===selectedDay));item.button.dataset.complete=String(m.every(x=>x===1));m.forEach((value,i)=>item.dots[i].dataset.state=value===1?"done":value===-1?"failed":"unset");item.button.setAttribute("aria-label","День "+(day+1)+": "+m.filter(x=>x===1).length+" из 2 выполнено, "+m.filter(x=>x===-1).length+" не выполнено");}
  }
  $("challengeSelectedDay").textContent="День "+(selectedDay+1)+" из "+days;
  $("challengeDayPrev").disabled=selectedDay===0;$("challengeDayNext").disabled=selectedDay===days-1;
 }
 function setMark(i,value){marks[i]=marks[i]===value?0:value;persist();refresh();}
 function build(){
  rows.replaceChildren();cells=[];calendarButtons=[];const calendar=$("challengeCalendar");calendar.replaceChildren();
  for(let day=0;day<days;day++){const button=make("button","challenge-calendar-day"),number=make("span","",String(day+1)),dots=make("span","challenge-calendar-dots");button.type="button";const markers=tasks.map(()=>make("span","challenge-calendar-dot"));dots.append(...markers);dots.setAttribute("aria-hidden","true");button.append(number,dots);button.onclick=()=>setDay(day);calendar.append(button);calendarButtons.push({button,dots:markers});}
  for(let day=0;day<days;day++){
   const row=make("div","challenge-day");row.setAttribute("role","row");const label=make("div","challenge-day-name","День "+(day+1));label.setAttribute("role","rowheader");row.append(label);
   for(let j=0;j<tasks.length;j++){
    const i=day*tasks.length+j,cell=make("div","challenge-cell");cell.setAttribute("role","cell");const mobileLabel=make("span","challenge-mobile-label",tasks[j]);mobileLabel.setAttribute("aria-hidden","true");const controls=make("div","challenge-controls");controls.setAttribute("role","group");controls.setAttribute("aria-label","День "+(day+1)+": "+tasks[j]);
    const yes=make("button","challenge-mark challenge-yes","✓"),no=make("button","challenge-mark challenge-no","×");
    for(const [button,sign,description] of [[yes,1,"Выполнено"],[no,-1,"Не выполнено"]]){button.type="button";button.title=description;button.setAttribute("aria-label","День "+(day+1)+", "+tasks[j]+": "+description);button.onclick=()=>setMark(i,sign);}
    controls.append(yes,no);cell.append(mobileLabel,controls);row.append(cell);cells.push({root:cell,yes,no});
   }
   rows.append(row);
  }
  refresh();
 }
 function close(){view.hidden=true;nav.classList.remove("active");nav.removeAttribute("aria-current");}
 function open(){
  $("practiceNav").click();$("practiceView").hidden=true;
  document.querySelectorAll(".nav").forEach(el=>el.classList.toggle("active",el===nav));
  nav.setAttribute("aria-current","page");view.hidden=false;marks=read();selectedDay=getDay();build();window.scrollTo({top:0,behavior:"smooth"});
 }
 $("challengeReset").onclick=()=>{if(!confirm("Сбросить все отметки за 21 день?"))return;marks=Array(total).fill(0);persist();setDay(0);};
 $("challengeDayPrev").onclick=()=>setDay(selectedDay-1);$("challengeDayNext").onclick=()=>setDay(selectedDay+1);
 nav.onclick=open;
 for(const id of ["practiceNav","homeworkNav","examNav","mistakesNav","accountNav","teacherNav","progressNav","cloudProgressLink","theoryNav","theoryTrainerNav","theoryFlashcardsNav"])$(id)?.addEventListener("click",close);
 window.OGEChallengeNavigation={open};
})();
