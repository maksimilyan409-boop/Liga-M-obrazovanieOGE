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
 const get=id=>document.getElementById(id),root=get("favoritesView"),view=get("practiceView"),key="oge-favorites-v1",size=25;
 if(!root)return;
 const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!==undefined)a.textContent=text;return a;};
 const button=(label,cls,fn)=>{const b=el("button",cls,label);b.type="button";b.onclick=fn;return b;};
 const idOf=(n,id)=>n+":"+String(id);
 const clean=s=>String(s??"").toLocaleLowerCase("ru").replace(/ё/g,"е").trim();
 const list=get("favoritesList"),filter=get("favoritesFilter"),status=get("favoritesStatus"),bookmarkButtons=new Map(),layoutKey="oge-favorites-layout-v1";
 let rows=new Map(),selectedNumber=0,expanded=new Set(),limits=new Map(),opening=false,ticket=0,review=null;
 function load(){
  try{const data=JSON.parse(practiceStorage.getItem(key)||"[]");rows=new Map((Array.isArray(data)?data:[]).filter(r=>r&&Number.isInteger(r.number)&&r.number>=1&&r.number<=25&&typeof r.task==="string"&&r.task.length&&r.task.length<=64).map(r=>[idOf(r.number,r.task),{number:r.number,task:r.task,group:typeof r.group==="string"?r.group:""}]));}catch{rows=new Map();}
 }
 function persist(next){
  try{practiceStorage.setItem(key,JSON.stringify([...next.values()]));rows=next;status.textContent="";return true;}
  catch{status.textContent="Не удалось сохранить избранное в браузере.";return false;}
 }
 function currentTask(n){try{const [seq,i]=adapters[n]().get();return seq[i]||null;}catch{return null;}}
 function bookmarkIcon(){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d","M6 4h12v17l-6-4-6 4z");svg.append(path);return svg;
 }
 function syncButton(n){
  const b=bookmarkButtons.get(n),q=currentTask(n);if(!b)return;
  b.hidden=!q;const saved=q&&rows.has(idOf(n,q.id));b.setAttribute("aria-pressed",String(!!saved));
  b.lastElementChild.textContent=saved?"Сохранено":"В избранное";b.setAttribute("aria-label",saved?"Удалить из избранного":"Добавить в избранное");b.title=b.getAttribute("aria-label");
 }
 function syncAll(){for(const n of bookmarkButtons.keys())syncButton(n);}
 function toggle(n){
  const q=currentTask(n);if(!q)return;const next=new Map(rows),k=idOf(n,q.id);
  if(next.has(k))next.delete(k);else next.set(k,{number:n,task:String(q.id),group:q.group||""});
  if(!persist(next)){alert("Не удалось сохранить избранное в браузере.");return;}
  syncAll();if(!root.hidden)render();
 }
 for(let n=1;n<=25;n++){
  const label=get("label"+n);if(!label)continue;
  const b=button("","favorite-bookmark",()=>toggle(n));b.id="favoriteBookmark"+n;b.append(bookmarkIcon(),el("span","","В избранное"));b.hidden=true;label.parentElement.append(b);bookmarkButtons.set(n,b);
  new MutationObserver(()=>syncButton(n)).observe(label,{childList:true,characterData:true,subtree:true});
  new MutationObserver(()=>syncButton(n)).observe(get("fipi"+n+"Workspace"),{attributes:true,attributeFilter:["hidden"]});
 }
 function sorted(){return [...rows.values()].sort((a,b)=>a.number-b.number||a.task.localeCompare(b.task,"ru",{numeric:true}));}
 function tasks(n){return n+" "+(n%10===1&&n%100!==11?"задание":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"задания":"заданий");}
 function loadLayout(){selectedNumber=0;expanded=new Set();limits=new Map();try{const saved=JSON.parse(practiceStorage.getItem(layoutKey)||"null");if(saved&&Array.isArray(saved.expanded)){expanded=new Set(saved.expanded.filter(n=>Number.isInteger(n)&&n>=1&&n<=25));}else if(rows.size)expanded.add(sorted()[0].number);}catch{if(rows.size)expanded.add(sorted()[0].number);}}
 function saveLayout(){try{practiceStorage.setItem(layoutKey,JSON.stringify({expanded:[...expanded]}));}catch{}}
 function render(){
  const all=sorted(),groups=new Map();for(const r of all){if(!groups.has(r.number))groups.set(r.number,[]);groups.get(r.number).push(r);}
  if(!groups.has(selectedNumber))selectedNumber=0;
  get("favoritesCount").textContent=tasks(all.length);const start=get("favoritesStart");start.hidden=!all.length;start.onclick=()=>beginReview(all);
  filter.hidden=!all.length;filter.replaceChildren();list.replaceChildren();
  if(!all.length){const empty=el("div","favorites-empty"),copy=el("div");copy.append(el("strong","","Нет сохранённых заданий"),el("span","","Добавляй задачи из каталога, чтобы вернуться к ним позже."));empty.append(bookmarkIcon(),copy);list.append(empty);return;}
  for(const [n,count] of [[0,all.length],...[...groups].map(([n,items])=>[n,items.length])]){
   const b=button(n?"№"+n:"Все","favorite-filter",()=>{selectedNumber=n;if(n){expanded.add(n);saveLayout();}render();filter.querySelector('[data-number="'+n+'"]')?.focus({preventScroll:true});});b.dataset.number=n;b.setAttribute("aria-pressed",String(selectedNumber===n));b.append(el("span","",String(count)));filter.append(b);
  }
  for(const [n,items] of groups){
   if(selectedNumber&&selectedNumber!==n)continue;
   const group=el("section","favorites-group"),body=el("div","favorite-group-body"),head=button("","favorite-group-toggle",()=>{if(expanded.has(n))expanded.delete(n);else expanded.add(n);saveLayout();setOpen();});group.dataset.number=n;body.id="favoriteGroup"+n;
   head.append(el("span","favorite-group-title","№"+n+" · "+topics[n-1]),el("span","favorite-group-count",tasks(items.length)),el("span","favorite-chevron"));head.setAttribute("aria-controls",body.id);head.lastElementChild.setAttribute("aria-hidden","true");
   function setOpen(){const on=expanded.has(n);body.hidden=!on;head.setAttribute("aria-expanded",String(on));group.classList.toggle("is-expanded",on);}
   const limit=limits.get(n)||8;
   for(const r of items.slice(0,limit)){
    const row=el("div","favorite-row"),info=el("div","favorite-info"),actions=el("div","favorite-actions");info.append(el("strong","","Задача "+r.task));if(r.group)info.append(el("small","",r.group));
    const open=button("Решить →","secondary favorite-open",()=>openTask(r,open)),remove=button("","favorite-remove",()=>{const next=new Map(rows);next.delete(idOf(r.number,r.task));if(persist(next)){syncAll();render();}});
    remove.append(bookmarkIcon());remove.setAttribute("aria-label","Убрать №"+r.number+", задача "+r.task+" из избранного");remove.title="Убрать из избранного";row.dataset.number=r.number;row.dataset.task=r.task;actions.append(open,remove);row.append(info,actions);body.append(row);
   }
   if(items.length>limit){const more=button("Показать ещё "+Math.min(8,items.length-limit)+" · осталось "+(items.length-limit),"favorite-group-more",()=>{limits.set(n,limit+8);render();list.querySelector('[data-number="'+n+'"] .favorite-group-more')?.focus({preventScroll:true});});body.append(more);}
   group.append(head,body);list.append(group);setOpen();
  }
 }
 function updateTabs(on){const bank=get("catalogBankTab"),fav=get("catalogFavorites");for(const [b,yes] of [[bank,!on],[fav,on]]){b.classList.toggle("current",yes);if(yes)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");}}
 function close(cancel=true){if(cancel){ticket++;endReview();}root.hidden=true;view.classList.remove("favorites-open");updateTabs(false);}
 function open(saved){
  endReview();if(view.hidden)get("practiceNav").click();
  for(const w of view.querySelectorAll('section[id^="fipi"][id$="Workspace"]:not([hidden])'))w.querySelector(".workspace-head .close")?.click();
  window.OGEPracticeTopicNavigation?.close(false);view.classList.add("favorites-open");root.hidden=false;updateTabs(true);load();loadLayout();
  if(saved&&Number.isInteger(saved.selectedNumber)&&saved.selectedNumber>=0&&saved.selectedNumber<=25)selectedNumber=saved.selectedNumber;
  if(Array.isArray(saved?.limits))for(const entry of saved.limits){if(Array.isArray(entry)&&Number.isInteger(entry[0])&&entry[0]>=1&&entry[0]<=25&&Number.isInteger(entry[1])&&entry[1]>=8&&entry[1]<=4000)limits.set(entry[0],entry[1]);}
  render();window.scrollTo({top:0,behavior:"instant"});
 }
 function snapshot(){
  const saved={selectedNumber,limits:[...limits]};
  if(review&&review.items.length)saved.review={items:review.items.map(r=>({number:r.number,task:r.task,group:r.group||""})),index:review.index};
  return saved;
 }
 async function restore(saved){
  open(saved);
  const session=saved?.review;
  if(!session||!Array.isArray(session.items)||session.items.length>5000||!Number.isInteger(session.index)||session.index<0||session.index>=session.items.length)return;
  if(!session.items.every(r=>r&&Number.isInteger(r.number)&&r.number>=1&&r.number<=25&&typeof r.task==="string"&&r.task.length>0&&r.task.length<=64))return;
  review={items:session.items.map(r=>({number:r.number,task:r.task,group:typeof r.group==="string"?r.group:""})),index:session.index,active:null};
  await reviewStep(session.index);
 }
 function restoreReviewTask(){
  if(!review?.active)return;const a=review.active;review.active=null;for(const [control,handler,disabled,label] of a.controls){control.onclick=handler;control.disabled=disabled;control.textContent=label;}a.strip.remove();a.workspace.classList.remove("favorite-review-workspace");a.adapter.set(...a.old);
 }
 function endReview(){restoreReviewTask();review=null;}
 async function beginReview(items){if(opening||!items.length)return;endReview();review={items:items.slice(),index:0,active:null};await reviewStep(0);}
 async function reviewStep(i){if(!review||opening)return;if(i<0)return;if(i>=review.items.length){open();return;}review.index=i;await openTask(review.items[i],null,true);}
 function mountReview(n,a,q){
  const workspace=get("fipi"+n+"Workspace"),strip=el("div","favorite-review-strip"),title=el("div"),controls=[],old=a.get();
  title.append(el("strong","","Избранные задания"),el("small","","Задание "+(review.index+1)+" из "+review.items.length));strip.append(title,button("К избранному","secondary",open));workspace.prepend(strip);workspace.classList.add("favorite-review-workspace");review.active={workspace,strip,controls,old,adapter:a};
  a.set([q],0);
  const bind=(id,label,fn,disabled=false)=>{const b=get(id+n);if(!b)return;controls.push([b,b.onclick,b.disabled,b.textContent]);b.textContent=label;b.onclick=fn;b.disabled=disabled;};
  bind("previous","Предыдущее",()=>reviewStep(review.index-1),review.index===0);bind("skip","Пропустить",()=>reviewStep(review.index+1));bind("next",review.index+1===review.items.length?"Завершить":"Следующее задание",()=>reviewStep(review.index+1));bind("closeBottom","К избранному",open);
  // The bottom return button is named close<number>Bottom.
  const bottom=get("close"+n+"Bottom");if(bottom){controls.push([bottom,bottom.onclick,bottom.disabled,bottom.textContent]);bottom.textContent="К избранному";bottom.onclick=open;}
 }
 async function openTask(r,b,inReview=false){
  if(opening)return;opening=true;const t=++ticket;if(b)b.disabled=true;const session=inReview?review:null;status.textContent="";
  try{
   await loadSection(r.number);if(t!==ticket||view.hidden||(!inReview&&root.hidden)||(inReview&&review!==session))return;
   const a=adapters[r.number](),q=a.bank.find(x=>String(x.id)===r.task);if(!q)throw Error("Задание не найдено в текущей версии банка.");
   if(inReview)restoreReviewTask();
   const type=get("type"+r.number),mode=get("mode"+r.number),group=[...type.options].some(o=>o.value===q.group)?q.group:"";
   type.value=group;mode.value="order";close(false);
   await selectTask(r.number);if(t!==ticket||view.hidden||(inReview&&review!==session))return;
   const seq=a.bank.filter(x=>!group||x.group===group),i=seq.findIndex(x=>String(x.id)===r.task);if(i<0)throw Error("Не удалось открыть задачу.");
   a.set(seq,i);if(inReview)mountReview(r.number,a,q);syncButton(r.number);
  }catch(err){if(!view.hidden&&t===ticket){open();status.textContent=err.message||"Не удалось загрузить задание.";}}
  finally{opening=false;if(b)b.disabled=false;window.dispatchEvent(new Event("oge-favorites-settled"));}
 }
 get("catalogFavorites").onclick=open;get("catalogBankTab").onclick=()=>close();get("practiceNav").addEventListener("click",()=>close(),true);
 new MutationObserver(()=>{if(view.hidden){if(!root.hidden)close();else if(review){ticket++;endReview();}}}).observe(view,{attributes:true,attributeFilter:["hidden"]});
 for(let n=1;n<=25;n++){const w=get("fipi"+n+"Workspace");new MutationObserver(()=>{if(!opening&&review?.active?.workspace===w&&w.hidden)endReview();}).observe(w,{attributes:true,attributeFilter:["hidden"]});}
 window.addEventListener("storage",()=>{load();syncAll();if(!root.hidden)render();});
 load();syncAll();
 window.OGEFavorites={open,close,snapshot,restore,pending:()=>opening,reviewing:()=>!!review&&!view.hidden};
})();
