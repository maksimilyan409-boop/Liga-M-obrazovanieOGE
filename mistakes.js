"use strict";
(() => {
  const versions={2:2,3:3,4:4,6:2};
  const keyOf=(n,id)=>n+":"+String(id);
  const recent=new Map();
  let cloudHistory=[], cloudLoaded=false, cloudRequest=null, review=null, queue=[], ticket=0, reviewTotal=0, previewKey="";
  const isStudent=()=>typeof signedIn!=="undefined"&&signedIn?.role==="student";
  const localRows=n=>{try{const rows=JSON.parse(practiceStorage.getItem("oge-fipi"+n+"-answers-v"+(versions[n]||1))||"[]");return Array.isArray(rows)?rows:[];}catch{return [];}};
  function collect(){
    const latest=new Map(), pending=new Set(typeof pendingEvents==="function"?pendingEvents().map(x=>x.id):[]);
    const put=(n,r,priority=0)=>{
      n=Number(n);if(!Number.isInteger(n)||n<1||n>19||r.task==null||!(r.correct===true||r.correct===false||r.correct===0||r.correct===1))return;
      const k=keyOf(n,r.task), old=latest.get(k), time=Number(r.timestamp??r.stamp)||0;
      if(!old||priority>old.priority||(priority===old.priority&&time>=old.time))latest.set(k,{exam:n,task:r.task,group:r.group||old?.group||"",correct:!!r.correct,time,priority});
    };
    if(isStudent())for(const r of [...cloudHistory].reverse())if(r.kind==="attempt")put(r.exam,r);
    for(let n=1;n<=19;n++)for(const r of localRows(n))put(n,r,pending.has(r.id)?1:0);
    for(const r of recent.values())put(r.exam,r,pending.has(r.id)?1:0);
    return [...latest.values()].filter(r=>!r.correct).sort((a,b)=>a.exam-b.exam||b.time-a.time);
  }
  const element=(tag,cls,label)=>{const e=document.createElement(tag);e.className=cls||"";if(label!=null)e.textContent=label;return e;};
  const visibleErrors=()=>collect().filter(r=>!Number($("mistakeFilter").value)||r.exam===Number($("mistakeFilter").value));
  function plural(n,one,few,many){return n+" "+(n%10===1&&n%100!==11?one:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?few:many);}
  const numberNames={1:"Практические задачи",2:"Практические задачи",3:"Практические задачи",4:"Практические задачи",5:"Практические задачи",6:"Числа и вычисления",7:"Координатная прямая",8:"Алгебраические выражения",9:"Уравнения",10:"Вероятность",11:"Графики функций",12:"Формулы",13:"Неравенства",14:"Прогрессии",15:"Треугольники",16:"Окружности",17:"Четырёхугольники",18:"Геометрия на клетках",19:"Геометрические утверждения"};
  function render(){
    const all=collect(), filter=$("mistakeFilter"), selectedFilter=filter.value, counts=new Map();
    for(const r of all)counts.set(r.exam,(counts.get(r.exam)||0)+1);
    filter.replaceChildren();const allOption=element("option","","Все номера");allOption.value="";filter.append(allOption);
    const numbers=[...new Set([...counts.keys(),...(selectedFilter?[Number(selectedFilter)]:[])])].sort((a,b)=>a-b);
    for(const n of numbers){const option=element("option","","№"+n+" · "+(counts.get(n)||0));option.value=String(n);filter.append(option);}
    filter.value=selectedFilter;
    const nav=$("mistakeNumberNav"),activeNav=document.activeElement?.dataset?.filter,scrollLeft=nav.scrollLeft;nav.replaceChildren();
    for(const n of ["",...numbers.map(String)]){const btn=element("button","mistake-nav-button"),content=element("span","mistake-nav-text",n?"№"+n:"Все номера"),count=element("span","mistake-nav-count",String(n?(counts.get(Number(n))||0):all.length));if(n)content.append(element("small","",numberNames[n]||""));btn.type="button";btn.dataset.filter=n;btn.title=n?"№"+n+" · "+numberNames[n]:"Все номера";btn.setAttribute("aria-label",btn.title+" · "+count.textContent);btn.setAttribute("aria-pressed",String(n===selectedFilter));btn.append(content,count);btn.onclick=()=>{filter.value=n;render();};nav.append(btn);if(activeNav===n)btn.focus({preventScroll:true});}nav.scrollLeft=scrollLeft;
    const shown=visibleErrors(),list=$("mistakeList");
    $("mistakeCount").textContent=String(all.length);
    $("mistakeNumberCount").textContent=all.length?"В "+plural(counts.size,"номере","номерах","номерах"):"Нет заданий для повторения";
    const start=$("mistakeStart");start.disabled=!shown.length;start.textContent=shown.length?(selectedFilter?"Повторить №"+selectedFilter:"Повторить все")+" · "+shown.length+" →":"Начать повторение";
    $("mistakeShown").textContent=plural(shown.length,"задание","задания","заданий");
    $("mistakeListTitle").textContent=selectedFilter?"№"+selectedFilter+" · "+numberNames[selectedFilter]:"Все ошибки";list.dataset.filtered=String(!!selectedFilter);
    list.replaceChildren();
    if(!shown.length){const empty=element("div","mistake-empty");const icon=element("div","mistake-empty-icon",all.length?"↻":"✓");icon.setAttribute("aria-hidden","true");empty.append(icon,element("strong","",all.length?"В этом номере нет ошибок":"Список ошибок пуст"),element("p","muted",all.length?"Выбери другой номер.":"Задания для повторения появятся здесь автоматически."));
      if(all.length){const reset=element("button","secondary","Показать все задания");reset.onclick=()=>{filter.value="";render();};empty.append(reset);}list.append(empty);return;}
    let current=null,rows=null;
    for(const r of shown){
      if(current!==r.exam){
        current=r.exam;
        const n=current,group=element("section","mistake-group"),head=element("div","mistake-group-head"),groupLabel=element("div","mistake-group-label"),groupButton=element("button","secondary mistake-group-repeat","Повторить номер →");
        groupLabel.append(element("h4","","№"+n+" · "+numberNames[n]),element("span","mistake-group-count",plural(counts.get(n),"ошибка","ошибки","ошибок")));
        groupButton.type="button";groupButton.setAttribute("aria-label","Повторить все ошибки номера "+n);groupButton.onclick=()=>begin(shown.filter(q=>q.exam===n));
        head.append(groupLabel,groupButton);rows=element("div","mistake-group-rows");group.append(head,rows);list.append(group);
      }
      const item=element("div","mistake-row"),info=element("div","mistake-info"),actions=element("div","mistake-row-actions"),key=keyOf(r.exam,r.task);
      info.append(element("strong","","Задача "+r.task));if(r.group)info.append(element("span","muted",r.group));
      const peek=element("button","secondary mistake-preview-toggle","Условие"),button=element("button","secondary mistake-repeat","Повторить →"),preview=element("div","mistake-preview");
      preview.hidden=true;preview.id="mistakePreview"+r.exam+"-"+String(r.task).replace(/[^a-zA-Z0-9_-]/g,"_");
      peek.type="button";peek.setAttribute("aria-expanded","false");peek.setAttribute("aria-controls",preview.id);
      peek.setAttribute("aria-label","Посмотреть условие №"+r.exam+", задача "+r.task);
      async function loadPreview(){
        preview.replaceChildren(element("p","muted","Загрузка задания…"));
        try{
          const q=await window.OGEQuestionUI.load(r.exam,r.task);
          if(!preview.isConnected||preview.hidden)return;
          if(!q)throw Error("Задание недоступно");
          const body=element("div","mistake-preview-body");window.OGEQuestionUI.draw(body,q,r.exam,{editable:false});preview.replaceChildren(body);
        }catch(error){
          if(!preview.isConnected||preview.hidden)return;
          const retry=element("button","secondary","Повторить загрузку");retry.type="button";retry.onclick=loadPreview;
          preview.replaceChildren(element("p","muted","Не удалось загрузить условие."),retry);
        }
      }
      function expand(){
        for(const other of list.querySelectorAll(".mistake-preview:not([hidden])"))if(other!==preview){other.hidden=true;const p=other.parentElement.querySelector(".mistake-preview-toggle");p.textContent="Условие";p.setAttribute("aria-expanded","false");}
        previewKey=key;preview.hidden=false;peek.textContent="Скрыть";peek.setAttribute("aria-expanded","true");loadPreview();
      }
      peek.onclick=()=>{if(preview.hidden)expand();else{previewKey="";preview.hidden=true;peek.textContent="Условие";peek.setAttribute("aria-expanded","false");}};
      button.type="button";button.setAttribute("aria-label","Повторить №"+r.exam+", задача "+r.task);button.onclick=()=>begin([r]);
      actions.append(peek,button);item.append(info,actions,preview);rows.append(item);
      if(previewKey===key)expand();
    }
  }
  function sync(force=false){
    if(!isStudent()){ $("mistakeStatus").textContent="Ошибки сохраняются в этом браузере. Войдите для синхронизации.";return;}
    if(cloudRequest||(!force&&cloudLoaded))return cloudRequest;
    $("mistakeStatus").textContent="Загружаем недавние результаты…";
    cloudRequest=(async()=>{try{
      const data=await api("progress");cloudHistory=Array.isArray(data.history)?data.history:[];cloudLoaded=true;
      $("mistakeStatus").textContent="Учтены локальные попытки и последние 100 действий с сервера.";
      render();
    }catch{$("mistakeStatus").textContent="Сервер недоступен. Показаны сохранённые в браузере ошибки.";}finally{cloudRequest=null;}})();
    return cloudRequest;
  }
  const adapters={
    1:()=>({bank:FIPI1,get:()=>[sequence1,index1],set:(seq,i)=>{sequence1=seq;index1=i;renderTask1();}}),
    2:()=>({bank:FIPI2,get:()=>[sequence2,index2],set:(seq,i)=>{sequence2=seq;index2=i;renderTask2();}}),
    3:()=>({bank:FIPI3,get:()=>[sequence3,index3],set:(seq,i)=>{sequence3=seq;index3=i;renderTask3();}}),
    4:()=>({bank:FIPI4,get:()=>[sequence4,index4],set:(seq,i)=>{sequence4=seq;index4=i;renderTask4();}}),
    5:()=>({bank:FIPI5,get:()=>[sequence5,index5],set:(seq,i)=>{sequence5=seq;index5=i;renderTask5();}}),
    6:()=>({bank:FIPI6,get:()=>[sequence6,index6],set:(seq,i)=>{sequence6=seq;index6=i;renderTask6();}}),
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
  };
  function restore(){
    if(!review)return;
    const r=review;review=null;
    for(const [el,onclick,disabled,txt] of r.controls){el.onclick=onclick;el.disabled=disabled;if(txt!==null)el.textContent=txt;}
    r.banner.hidden=true;r.banner.remove?.();r.workspace.classList.remove("mistake-review-workspace");
    r.adapter.set(r.old[0],r.old[1]);
  }
  function leave(){
    ticket++;sectionRequest++;restore();queue=[];$("mistakesView").hidden=true;$("mistakesNav").classList.remove("active");
  }
  function showList(refresh=true){
    ticket++;sectionRequest++;restore();queue=[];lazyStatus("");
    show(false);$("practiceView").hidden=true;$("progressView").hidden=true;$("teacherView").hidden=true;$("cloudView").hidden=true;
    for(const n of ["practiceNav","progressNav","teacherNav","accountNav"])$(n).classList.remove("active");
    $("mistakesNav").classList.add("active");$("mistakesView").hidden=false;
    render();if(refresh)sync();window.scrollTo({top:0,behavior:"smooth"});
  }
  const ordinarySelect=selectTask;
  selectTask=async function(n){leave();return ordinarySelect(n);};
  async function begin(items){
    queue=items.slice();reviewTotal=queue.length;await advance();
  }
  async function advance(){
    const t=++ticket;
    restore();
    const unresolved=new Set(collect().map(r=>keyOf(r.exam,r.task)));
    let item;while(queue.length){const candidate=queue.shift();if(unresolved.has(keyOf(candidate.exam,candidate.task))){item=candidate;break;}}
    if(!item){showList(false);return;}
    show(false);$("mistakesView").hidden=true;$("cloudView").hidden=true;$("accountNav").classList.remove("active");$("practiceNav").classList.remove("active");$("mistakesNav").classList.add("active");
    await ordinarySelect(item.exam);
    if(t!==ticket)return;
    if(selected!==item.exam||$("fipi"+item.exam+"Workspace").hidden){showList(false);$("mistakeStatus").textContent="Не удалось загрузить задание. Повторите попытку.";return;}
    const n=item.exam, adapter=adapters[n](), q=adapter.bank.find(task=>String(task.id)===String(item.task));
    if(!q){showList(false);$("mistakeStatus").textContent="Это задание больше не найдено в текущей версии банка.";return;}
    const old=adapter.get(), controls=[], workspace=$("fipi"+n+"Workspace");
    const remember=(id,change,text=null)=>{const el=$(id+n);controls.push([el,el.onclick,el.disabled,text===null?null:el.textContent]);change(el);if(text!==null)el.textContent=text;};
    const banner=element("div","review-strip");
    const status=element("span","review-feedback","Решите задание ещё раз.");status.setAttribute("aria-live","polite");
    const back=element("button","secondary","К ошибкам");back.type="button";back.onclick=()=>showList(false);
    const pos=reviewTotal-queue.length,title=element("div","review-title"),progress=element("progress","review-progress");title.append(element("strong","","Работа над ошибками"),element("small","","Задание "+pos+" из "+reviewTotal));progress.max=reviewTotal;progress.value=pos;progress.setAttribute("aria-label","Позиция в повторении");banner.append(title,back,progress,status);workspace.classList.add("mistake-review-workspace");
    if(workspace.prepend)workspace.prepend(banner);else workspace.append(banner);
    review={item,adapter,old,controls,banner,status,workspace};
    adapter.set([q],0);
    remember("next",e=>e.onclick=advance,queue.length?"Следующая ошибка":"К списку ошибок");
    remember("skip",e=>e.onclick=advance,"Пропустить");
    remember("close",e=>e.onclick=()=>showList(false));
    const bottom=$("close"+n+"Bottom");controls.push([bottom,bottom.onclick,bottom.disabled,bottom.textContent]);bottom.onclick=()=>showList(false);bottom.textContent="К списку ошибок";
    for(const id of ["type","mode","previous"])remember(id,e=>e.disabled=true);
    workspace.scrollIntoView({behavior:"smooth",block:"start"});
  }
  const originalRecord=typeof recordPractice==="function"?recordPractice:null;
  if(originalRecord)recordPractice=function(n,row){
    originalRecord(n,row);
    if(n>=1&&n<=19){
      recent.set(keyOf(n,row.task),{...row,exam:n});
      if(review&&keyOf(n,row.task)===keyOf(review.item.exam,review.item.task)){review.status.textContent=row.correct?"Ошибка исправлена!":"Пока неверно. Задание останется в списке.";review.status.dataset.result=row.correct?"correct":"wrong";}
      if(!$("mistakesView").hidden)render();
    }
  };
  $("mistakesNav").onclick=()=>showList();
  $("mistakeRefresh").onclick=()=>{render();sync(true);};
  $("mistakeFilter").onchange=render;
  $("mistakeStart").onclick=()=>begin(visibleErrors());
  for(const n of ["practiceNav","progressNav","accountNav","teacherNav","cloudProgressLink"])$(n).addEventListener("click",leave);
  for(let n=1;n<=19;n++){const option=element("option","","№"+n);option.value=String(n);$("mistakeFilter").append(option);}
})();
