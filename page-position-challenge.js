"use strict";
(()=>{
  const adapters={
    1:()=>({bank:FIPI1,get:()=>[sequence1,index1],set:(seq,i)=>{sequence1=seq;index1=i;renderTask1();}}),
    2:()=>({bank:FIPI2,get:()=>[sequence2,index2],set:(seq,i)=>{sequence2=seq;index2=i;renderTask2();}}),
    3:()=>({bank:FIPI3,get:()=>[sequence3,index3],set:(seq,i)=>{sequence3=seq;index3=i;renderTask3();}}),
    4:()=>({bank:FIPI4,get:()=>[sequence4,index4],set:(seq,i)=>{sequence4=seq;index4=i;renderTask4();}}),
    5:()=>({bank:FIPI5,get:()=>[sequence5,index5],set:(seq,i)=>{sequence5=seq;index5=i;renderTask5();}}),
    6:()=>({bank:FIPI6,get:()=>[sequence6,index6],set:(seq,i)=>{sequence6=seq;index6=i;group6=$("type6").value;mode6=$("mode6").value;renderTask6();}}),
    7:()=>({bank:FIPI7,get:()=>[sequence7,index7],set:(seq,i)=>{sequence7=seq;index7=i;renderTask7();}}),
    8:()=>({bank:FIPI8,get:()=>[sequence8,index8],set:(seq,i)=>{sequence8=seq;index8=i;renderTask8();}}),
    9:()=>({bank:FIPI9,get:()=>[sequence9,index9],set:(seq,i)=>{sequence9=seq;index9=i;renderTask9();}}),
    10:()=>({bank:FIPI10,get:()=>[sequence10,index10],set:(seq,i)=>{sequence10=seq;index10=i;renderTask10();}}),
    11:()=>({bank:FIPI11,get:()=>[sequence11,index11],set:(seq,i)=>{sequence11=seq;index11=i;renderTask11();}}),
    12:()=>({bank:FIPI12,get:()=>[sequence12,index12],set:(seq,i)=>{sequence12=seq;index12=i;renderTask12();}}),
    13:()=>({bank:FIPI13,get:()=>[sequence13,index13],set:(seq,i)=>{sequence13=seq;index13=i;renderTask13();}}),
    14:()=>({bank:FIPI14,get:()=>[sequence14,index14],set:(seq,i)=>{sequence14=seq;index14=i;renderTask14();}}),
    15:()=>({bank:FIPI15,get:()=>[sequence15,index15],set:(seq,i)=>{sequence15=seq;index15=i;renderTask15();}}),
    16:()=>({bank:FIPI16,get:()=>[sequence16,index16],set:(seq,i)=>{sequence16=seq;index16=i;renderTask16();}}),
    17:()=>({bank:FIPI17,get:()=>[sequence17,index17],set:(seq,i)=>{sequence17=seq;index17=i;renderTask17();}}),
    18:()=>({bank:FIPI18,get:()=>[sequence18,index18],set:(seq,i)=>{sequence18=seq;index18=i;renderTask18();}}),
    19:()=>({bank:FIPI19,get:()=>[sequence19,index19],set:(seq,i)=>{sequence19=seq;index19=i;renderTask19();}}),
    20:()=>({bank:FIPI20,get:()=>[sequence20,index20],set:(seq,i)=>{sequence20=seq;index20=i;renderTask20();}}),
    21:()=>({bank:FIPI21,get:()=>[sequence21,index21],set:(seq,i)=>{sequence21=seq;index21=i;renderTask21();}}),
    22:()=>({bank:FIPI22,get:()=>[sequence22,index22],set:(seq,i)=>{sequence22=seq;index22=i;renderTask22();}}),
    23:()=>({bank:FIPI23,get:()=>[sequence23,index23],set:(seq,i)=>{sequence23=seq;index23=i;renderTask23();}}),
    24:()=>({bank:FIPI24,get:()=>[sequence24,index24],set:(seq,i)=>{sequence24=seq;index24=i;renderTask24();}}),
    25:()=>({bank:FIPI25,get:()=>[sequence25,index25],set:(seq,i)=>{sequence25=seq;index25=i;renderTask25();}})
  };
  let restoring=!!savedPagePosition,cancelled=false,saveTimer=0;
  window.OGEPageRestoring=restoring;
  const visible=id=>{const el=$(id);return !!el&&!el.hidden;};
  const active=id=>$(id)?.classList.contains("active");
  function snapshot(){
    const state={version:2,scope:accountScope,view:"practice",scroll:Math.max(0,window.scrollY||0)};
    if(visible("challengeView"))state.view="challenge";
    else if(visible("theoryView")){state.view="theory";state.theory=window.OGETheoryNavigation?.snapshot();}
    else if(visible("homeworkView")){state.view="homework";state.homework=window.OGEHomeworkNavigation?.snapshot();}
    else if(visible("examView"))state.view="exam";
    else if(visible("cloudView")){state.view="account";if(signedIn?.role==="teacher")state.studentId=selectedStudentId;}
    else if(visible("mistakesView")||active("mistakesNav")){state.view="mistakes";state.mistakes=window.OGEMistakesNavigation?.snapshot();}
    else if(visible("practiceView")&&(visible("favoritesView")||window.OGEFavorites?.reviewing())){
      state.view="favorites";state.favorites=window.OGEFavorites?.snapshot();
    }
    else if(visible("practiceView")&&Number.isInteger(selected)&&selected>=1&&selected<=25&&visible("fipi"+selected+"Workspace")){
      try{
        const n=selected,a=adapters[n](),[seq,i]=a.get();
        if(seq.length&&seq[i])state.practice={number:n,group:$("type"+n).value,mode:$("mode"+n).value,ids:seq.map(q=>q.id),index:i};
      }catch{}
    }
    return state;
  }
  function save(){
    if(restoring)return;
    try{sessionStorage.setItem(pagePositionKey,JSON.stringify(snapshot()));}catch{}
  }
  function later(){clearTimeout(saveTimer);saveTimer=setTimeout(save,180);}
  document.addEventListener("click",event=>{
    if(restoring&&event.isTrusted){cancelled=true;restoring=false;window.OGEPageRestoring=false;}
    later();
  },true);
  document.addEventListener("change",later);
  window.addEventListener("scroll",later,{passive:true});
  window.addEventListener("pagehide",save);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)save();});
  const watcher=new MutationObserver(later);
  for(const id of ["practiceView","favoritesView","homeworkView","examView","cloudView","mistakesView","theoryView","challengeView","hwWork",...Array.from({length:25},(_,i)=>"fipi"+(i+1)+"Workspace")]){
    const el=$(id);if(el)watcher.observe(el,{attributes:true,attributeFilter:["hidden"]});
  }
  window.addEventListener("oge-favorites-settled",later);
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  async function restoreScroll(value){
    const y=Number(value);
    // Keep the curtain up during layout and cancel the smooth top-scroll made by navigation.
    await frame();await frame();
    if(!cancelled&&Number.isFinite(y)&&y>=0)window.scrollTo({top:y,behavior:"instant"});
    await frame();
    if(!cancelled&&Number.isFinite(y)&&y>=0)window.scrollTo({top:y,behavior:"instant"});
  }
  async function restore(){
    const s=savedPagePosition;
    if(!s){window.OGEPageRestorePending=false;window.OGEFinishPageRestore?.();return;}
    try{
      if(accountScope&&["account","homework","mistakes"].includes(s.view))await window.OGEAccountReady;
      if(cancelled)return;
      if(s.view==="challenge"){window.OGEChallengeNavigation?.open();}else if(s.view==="theory"){window.OGETheoryNavigation?.restore(s.theory);}else if(s.view==="account"){
        if(signedIn?.role==="teacher"&&typeof s.studentId==="string"&&/^[a-f0-9]{64}$/.test(s.studentId))selectedStudentId=s.studentId;
        $("accountNav").click();
        if(window.OGEAccountViewReady)await window.OGEAccountViewReady;
      }else if(s.view==="homework"){
        if(window.OGEHomeworkNavigation)await window.OGEHomeworkNavigation.restore(s.homework||{});else $("homeworkNav").click();
      }else if(s.view==="exam")$("examNav").click();
      else if(s.view==="favorites"){
        // Favorites is loaded below this script; wait for its API before lifting the restore curtain.
        if(!window.OGEFavorites&&document.readyState==="loading")await new Promise(resolve=>document.addEventListener("DOMContentLoaded",resolve,{once:true}));
        if(cancelled)return;
        if(window.OGEFavorites?.restore)await window.OGEFavorites.restore(s.favorites||{});
      }
      else if(s.view==="mistakes"){
        if(window.OGEMistakesNavigation)await window.OGEMistakesNavigation.restore(s.mistakes||{});else $("mistakesNav").click();
      }else if(s.practice){
        const p=s.practice,n=p.number;
        if(Number.isInteger(n)&&n>=1&&n<=25){
          await selectTask(n);
          if(cancelled)return;
          if(visible("fipi"+n+"Workspace")&&selected===n){
            const a=adapters[n]();
            const groups=$("type"+n),mode=$("mode"+n);
            if([...groups.options].some(o=>o.value===p.group))groups.value=p.group;
            if(["order","random"].includes(p.mode))mode.value=p.mode;
            const byId=new Map(a.bank.map(q=>[String(q.id),q]));
            const ids=Array.isArray(p.ids)&&p.ids.length<=500?p.ids:[];
            const seq=ids.map(id=>byId.get(String(id)));
            if(seq.length&&seq.every(Boolean)&&Number.isInteger(p.index)&&p.index>=0&&p.index<seq.length)a.set(seq,p.index);
          }
        }
      }
      if(!cancelled)await restoreScroll(s.scroll);
    }catch(err){console.warn("Не удалось восстановить позицию",err);}
    finally{restoring=false;window.OGEPageRestoring=false;window.OGEPageRestorePending=false;window.OGEFinishPageRestore?.();later();}
  }
  restore();
})();
