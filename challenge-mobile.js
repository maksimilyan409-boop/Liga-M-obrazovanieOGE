"use strict";
(()=>{
 const get=id=>document.getElementById(id),view=get("challengeView"),nav=get("challengeNav"),calendar=get("challengeCalendar"),rows=get("challengeRows"),dialog=get("challengeInfoDialog"),form=get("challengeSettingsForm");
 const marksKey="oge-challenge-habits-v1",settingsKey="oge-challenge-personal-v1",startKey="oge-challenge-start-v1",days=21,total=42;
 const options={oge:"Решение заданий ОГЭ",english:"Изучение английского языка",podcast:"Просмотр подкаста",reading:"Чтение книги",custom:"Свой вариант"};
 const el=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label!==undefined)e.textContent=label;return e;};
 const read=(key,fallback)=>{try{return JSON.parse(practiceStorage.getItem(key)||"null")??fallback;}catch{return fallback;}};
 const write=(key,value)=>{try{practiceStorage.setItem(key,JSON.stringify(value));return true;}catch{get("challengeSaveStatus").textContent="Не удалось сохранить данные в браузере.";return false;}};
 const readMarks=()=>{const v=read(marksKey,null);return Array.isArray(v)&&v.length===total?v.map(x=>[0,1,-1].includes(x)?x:0):Array(total).fill(0);};
 const validTime=v=>typeof v==="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
 function readSettings(){const s=read(settingsKey,null);return s&&validTime(s.wake)&&validTime(s.sleep)&&Object.hasOwn(options,s.routine)&&(s.routine!=="custom"||String(s.custom||"").trim())?{wake:s.wake,sleep:s.sleep,routine:s.routine,custom:String(s.custom||"").trim().slice(0,100)}:null;}
 const formatter=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Kaliningrad",year:"numeric",month:"2-digit",day:"2-digit"});
 const dateOrdinal=(stamp=Date.now())=>{const p=Object.fromEntries(formatter.formatToParts(new Date(stamp)).map(x=>[x.type,x.value]));return Math.floor(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day))/86400000);};
 const authenticated=()=>typeof signedIn!=="undefined"&&!!signedIn?.id;
 let marks=readMarks(),settings=readSettings(),start=null,selected=0,lastToday=0,buttons=[];
 function hydrate(){marks=readMarks();settings=readSettings();const v=read(startKey,null);start=Number.isInteger(v)&&v>0?v:null;
  if(!authenticated())return;
  const serverStart=Number.isFinite(signedIn.challengeStartedAt)&&signedIn.challengeStartedAt>0?dateOrdinal(signedIn.challengeStartedAt):null;
  // Preserve earlier dates from an already-started legacy challenge.
  if(start===null){let last=-1;for(let i=0;i<total;i++)if(marks[i]!==0)last=i;start=last>=0?dateOrdinal()-Math.floor(last/2):(serverStart??dateOrdinal());}
  if(serverStart!==null)start=Math.min(start,serverStart);
  if(start!==v)write(startKey,start);
 }
 function rawDay(){return start===null?0:Math.max(0,dateOrdinal()-start);}
 function today(){return Math.min(days-1,rawDay());}
 function startIfNeeded(){if(authenticated()&&start===null)hydrate();}
 function setDay(n){selected=Math.max(0,Math.min(days-1,n));render(true);}
 function persist(){if(write(marksKey,marks))get("challengeSaveStatus").textContent="";}
 function setMark(i,value){if(!authenticated()||selected>today()||i<0||i>=total)return;startIfNeeded();marks[i]=marks[i]===value?0:value;persist();render(false);}
 function lockIcon(){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("class","cc-lock-icon");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","2");svg.setAttribute("stroke-linecap","round");svg.setAttribute("aria-hidden","true");svg.innerHTML='<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>';return svg;}
 function unlockText(n){if(n===1)return "Откроется завтра";const word=n%10===1&&n%100!==11?"день":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"дня":"дней";return "Откроется через "+n+" "+word;}
 function buildCalendar(){calendar.replaceChildren();buttons=[];for(let i=0;i<days;i++){const btn=el("button","cc-day",String(i+1));btn.type="button";const dots=el("span","cc-dots"),a=el("span","cc-dot"),b=el("span","cc-dot");dots.setAttribute("aria-hidden","true");dots.append(a,b);const lock=lockIcon();btn.append(dots,lock);btn.onclick=()=>setDay(i);calendar.append(btn);buttons.push({btn,dots:[a,b],dotsWrap:dots,lock});}}
 function scrollSelected(){const b=buttons[selected]?.btn;if(!b)return;const x=b.offsetLeft-calendar.offsetLeft;const left=calendar.scrollLeft;const w=calendar.clientWidth;if(x<left)calendar.scrollLeft=x-3;else if(x+b.offsetWidth>left+w)calendar.scrollLeft=x+b.offsetWidth-w+3;}
 function render(scroll=false){
  const done=marks.filter(x=>x===1).length,percent=Math.round(100*done/total),now=today(),future=selected>now;
  get("challengePercent").textContent=percent+"%";get("challengeDone").textContent=String(done);get("challengeProgressFill").style.width=(100*done/total)+"%";get("challengeProgress").setAttribute("aria-valuenow",String(percent));get("challengeProgress").setAttribute("aria-valuetext",done+" из 42 выполнено");
  buttons.forEach(({btn,dots,dotsWrap,lock},i)=>{const m=marks.slice(i*2,i*2+2),isLocked=!authenticated()||i>now;btn.setAttribute("aria-pressed",String(i===selected));btn.dataset.locked=String(isLocked);btn.dataset.complete=String(m.every(v=>v===1));dotsWrap.hidden=isLocked;lock.toggleAttribute("hidden",!isLocked);const status=!authenticated()?"Войди по коду":i>now?unlockText(i-now):m.filter(x=>x===1).length+" из 2 выполнено";btn.setAttribute("aria-label","День "+(i+1)+": "+status);btn.title=status;m.forEach((v,j)=>dots[j].dataset.state=String(v));});
  get("challengeSelectedDay").textContent="День "+(selected+1)+" / 21";get("challengeDayPrev").disabled=selected===0;get("challengeDayNext").disabled=selected===days-1;
  const locked=!authenticated()||future,todayLabel=get("challengeTodayLabel"),futureNote=get("challengeFuture");
  todayLabel.hidden=!locked&&selected!==now;todayLabel.classList.toggle("cc-locked",locked);todayLabel.textContent=locked?"День недоступен":rawDay()>=days?"Последний день":"Сегодня";if(locked)todayLabel.prepend(lockIcon());rows.dataset.locked=String(locked);
  get("challengeGoToday").hidden=locked||selected===now;get("challengeGoToday").textContent=rawDay()>=days?"К последнему":"К сегодня";
  futureNote.hidden=!locked;futureNote.textContent=!authenticated()?"Войди по коду, чтобы начать вызов.":future?unlockText(selected-now):"";
  const labels=[settings?"Подъём в "+settings.wake:"Подъём в запланированное время",settings?(settings.routine==="custom"?settings.custom:options[settings.routine]):"Утренняя рутина"];
  const subtitles=[settings?"Запланированное время сна — "+settings.sleep:"","Утренняя рутина"];
  rows.replaceChildren();
  labels.forEach((label,j)=>{const row=el("div","cc-row"),copy=el("div","cc-row-text",label),controls=el("div","cc-controls");if(subtitles[j]&&subtitles[j]!==label)copy.append(el("small","",subtitles[j]));const i=selected*2+j;
   for(const [sign,cls,description,symbol] of [[1,"challenge-yes","Выполнено","✓"],[-1,"challenge-no","Не выполнено","×"]]){const b=el("button","challenge-mark "+cls,symbol);b.type="button";b.title=description;b.setAttribute("aria-label",label+": "+description);b.setAttribute("aria-pressed",String(marks[i]===sign));b.disabled=locked;b.onclick=()=>setMark(i,sign);controls.append(b);}row.append(copy,controls);rows.append(row);
  });
  get("challengeReset").disabled=!authenticated()||!marks.some(Boolean);
  lastToday=now;if(scroll)requestAnimationFrame(scrollSelected);
 }
 function customState(){const custom=form.querySelector('input[name="challengeRoutine"]:checked')?.value==="custom";get("challengeCustomWrap").hidden=!custom;get("challengeCustom").required=custom;}
 function openInfo(){const s=settings||{wake:"07:00",sleep:"23:00",routine:"oge",custom:""};get("challengeWake").value=s.wake;get("challengeSleep").value=s.sleep;form.querySelectorAll('input[name="challengeRoutine"]').forEach(x=>x.checked=x.value===s.routine);get("challengeCustom").value=s.custom;customState();dialog.showModal();}
 get("challengeInfo").onclick=openInfo;get("challengeInfoClose").onclick=()=>dialog.close();dialog.addEventListener("click",e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
 form.addEventListener("change",customState);
 form.addEventListener("submit",e=>{e.preventDefault();const choice=form.querySelector('input[name="challengeRoutine"]:checked')?.value,s={wake:get("challengeWake").value,sleep:get("challengeSleep").value,routine:choice,custom:get("challengeCustom").value.trim()};if(!validTime(s.wake)||!validTime(s.sleep)||!Object.hasOwn(options,choice)||(choice==="custom"&&!s.custom)){get("challengeCustom").reportValidity();return;}if(!write(settingsKey,s))return;settings=s;startIfNeeded();render(false);dialog.close();});
 get("challengeReset").onclick=()=>{if(!authenticated()||!confirm("Сбросить все отметки за 21 день? Дата начала и настройки сохранятся."))return;marks=Array(total).fill(0);persist();setDay(today());dialog.close();};
 get("challengeDayPrev").onclick=()=>setDay(selected-1);get("challengeDayNext").onclick=()=>setDay(selected+1);get("challengeGoToday").onclick=()=>setDay(today());
 function tick(){if(view.hidden)return;const n=today();if(n!==lastToday){if(selected===lastToday)selected=n;render(true);}}
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick();});setInterval(tick,60000);
 function close(){if(dialog.open)dialog.close();view.hidden=true;nav.classList.remove("active");nav.removeAttribute("aria-current");}
 function open(){get("practiceNav").click();get("practiceView").hidden=true;document.querySelectorAll(".nav").forEach(e=>e.classList.toggle("active",e===nav));nav.setAttribute("aria-current","page");view.hidden=false;hydrate();selected=today();buildCalendar();render(true);window.scrollTo({top:0,behavior:"instant"});}
 nav.onclick=open;
 for(const id of ["practiceNav","homeworkNav","examNav","mistakesNav","accountNav","teacherNav","progressNav","cloudProgressLink","theoryNav","theoryTrainerNav","theoryFlashcardsNav"])get(id)?.addEventListener("click",close);
 window.OGEChallengeNavigation={open};
 // The account check runs after code entry and on restored sessions,
 // independently of whether the student ever opens the challenge.
 Promise.resolve(window.OGEAccountReady).then(()=>{if(!authenticated())return;hydrate();if(!view.hidden){selected=today();if(!buttons.length)buildCalendar();render(true);}}).catch(()=>{});
})();
