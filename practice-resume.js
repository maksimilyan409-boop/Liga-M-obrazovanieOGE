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
  const lastKey="oge-practice-resume-last-v1",sectionKey=n=>"oge-practice-resume-section-v1:"+n;
  const installed=new Map();
  let suppress=0;
  const read=(k,fallback)=>{try{return JSON.parse(practiceStorage.getItem(k)||"null")??fallback;}catch{return fallback;}};
  const write=(k,v)=>{try{practiceStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
  const scope=n=>({group:$("type"+n).value,mode:$("mode"+n).value});
  const contextKey=c=>JSON.stringify([c.group,c.mode]);
  const position=n=>read(sectionKey(n),{contexts:{},last:null});
  const restoring=()=>!!(window.OGEPageRestoring||window.OGEPageRestorePending);
  const review=n=>$("fipi"+n+"Workspace")?.classList.contains("mistake-review-workspace");
  const visible=n=>!$("practiceView").hidden&&!$("fipi"+n+"Workspace").hidden&&!review(n)&&selected===n;
  function muted(fn){
    const was=window.OGEPageRestoring;suppress++;
    window.OGEPageRestoring=true;
    try{return fn();}finally{window.OGEPageRestoring=was;suppress--;}
  }
  function save(n){
    if(suppress||restoring()||!visible(n))return;
    try{
      const a=adapters[n](),[seq,index]=a.get(),c=scope(n);
      if(!seq.length||!seq[index]||!["order","random"].includes(c.mode)||c.group&&seq.some(q=>q.group!==c.group))return;
      const ids=seq.map(q=>String(q.id)),entry={...c,ids,index,task:ids[index]};
      const st=position(n),key=contextKey(c),old=st.contexts?.[key],last=read(lastKey,null);
      if(!old||old.task!==entry.task||old.index!==index||old.ids.join("\u0000")!==ids.join("\u0000")||st.last!==key){
        const contexts={...(st.contexts||{}),[key]:entry};
        if(!write(sectionKey(n),{contexts,last:key}))return;
      }
      if(!last||last.number!==n||last.group!==c.group||last.mode!==c.mode||last.index!==index||last.total!==ids.length){
        write(lastKey,{number:n,...c,index,total:ids.length});
      }
      refreshCard();
    }catch{}
  }
  function validContext(n,c){
    return c&&["order","random"].includes(c.mode)&&[...$("type"+n).options].some(o=>o.value===c.group&&!o.disabled);
  }
  function restoreContext(n,a,c){
    const stored=position(n).contexts?.[contextKey(c)];
    if(!stored||!Array.isArray(stored.ids)||!validContext(n,c))return false;
    const bank=a.bank.filter(q=>!c.group||q.group===c.group),byId=new Map(bank.map(q=>[String(q.id),q]));
    if(!bank.length)return false;
    let seq=bank;
    if(c.mode==="random"){
      const used=new Set();seq=[];
      for(const id of stored.ids){const k=String(id);if(byId.has(k)&&!used.has(k)){used.add(k);seq.push(byId.get(k));}}
      for(const q of bank)if(!used.has(String(q.id)))seq.push(q);
    }
    const idx=seq.findIndex(q=>String(q.id)===String(stored.task));
    if(idx<0)return false;
    muted(()=>a.set(seq,idx));
    const st=installed.get(n);if(st)st.context=contextKey(c);
    return true;
  }
  function install(n){
    if(installed.has(n))return;
    let a;try{a=adapters[n]();}catch{return;}
    const make=window["makeSequence"+n],render=window["renderTask"+n],open=window["open"+n];
    if(typeof make!=="function"||typeof render!=="function"||typeof open!=="function")return;
    const state={context:null};installed.set(n,state);
    window["renderTask"+n]=function(...args){
      const result=render.apply(this,args);
      if(!review(n)){
        state.context=contextKey(scope(n));
        save(n);
      }
      return result;
    };
    function rebuild(original,receiver,args){
      const c=scope(n),changed=state.context!==contextKey(c);
      if(!restoring()&&!review(n)&&(changed||!visible(n))&&restoreContext(n,a,c)){save(n);return;}
      return original.apply(receiver,args);
    }
    window["makeSequence"+n]=function(...args){return rebuild(make,this,args);};
    for(const f of [$("type"+n),$("mode"+n)]){
      const old=f.onchange;
      if(typeof old==="function")f.onchange=function(...args){return rebuild(old,this,args);};
    }
    window["open"+n]=function(...args){
      const [seq]=a.get();
      if(!seq.length&&!restoring()&&!review(n)){
        const st=position(n),c=st.contexts?.[st.last];
        if(validContext(n,c)){
          $("type"+n).value=c.group;$("mode"+n).value=c.mode;
          restoreContext(n,a,c);
        }
      }
      const result=open.apply(this,args);save(n);return result;
    };
    if(n<=5&&!restoring()&&!a.get()[0].length){
      const st=position(n),c=st.contexts?.[st.last];
      if(c&&["order","random"].includes(c.mode))$("mode"+n).value=c.mode;
    }
  }
  const originalLoad=loadSection;
  loadSection=async function(n){const result=await originalLoad(n);install(n);return result;};
  install(6);install(8);
  const card=document.createElement("section");card.id="practiceResumeCard";card.className="practice-resume-card";card.hidden=true;
  const info=document.createElement("div"),name=document.createElement("strong"),detail=document.createElement("span"),button=document.createElement("button");
  name.className="practice-resume-title";detail.className="practice-resume-detail";button.type="button";button.className="primary";button.textContent="Продолжить тренировку →";
  info.append(name,detail);card.append(info,button);$("practicalPrototypeBank").before(card);
  function refreshCard(){
    const last=read(lastKey,null),n=last?.number;
    const onBank=!$("practiceView").hidden&&![...document.querySelectorAll('#practiceView>section[id^="fipi"][id$="Workspace"]')].some(w=>!w.hidden);
    const valid=Number.isInteger(n)&&n>=1&&n<=25&&Number.isInteger(last.index)&&last.index>=0&&Number.isInteger(last.total)&&last.total>last.index;
    card.hidden=!onBank||!valid;
    if(!valid)return;
    const topic=n<=5?last.group||topics[n-1]:topics[n-1];
    name.textContent="№"+n+" · "+topic;
    detail.textContent=(n>=6&&last.group?last.group+" · ":"")+"Задание "+(last.index+1)+" из "+last.total;
  }
  button.onclick=async()=>{
    const last=read(lastKey,null),n=last?.number;
    if(!Number.isInteger(n)||n<1||n>25)return;
    button.disabled=true;
    try{
      await loadSection(n);
      if($("practiceView").hidden)return;
      if(validContext(n,last)){
        $("type"+n).value=last.group;$("mode"+n).value=last.mode;
        if(!restoreContext(n,adapters[n](),last))window["makeSequence"+n]();
      }
      await selectTask(n);
    }finally{button.disabled=false;refreshCard();}
  };
  const watch=new MutationObserver(refreshCard);
  watch.observe($("practiceView"),{attributes:true,attributeFilter:["hidden"]});
  for(let n=1;n<=25;n++)watch.observe($("fipi"+n+"Workspace"),{attributes:true,attributeFilter:["hidden"]});
  window.addEventListener("pagehide",()=>{if(Number.isInteger(selected)&&selected>=1&&selected<=25)save(selected);});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&Number.isInteger(selected)&&selected>=1&&selected<=25)save(selected);});
  refreshCard();
})();
