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
 const list=get("favoritesList"),filter=get("favoritesFilter"),search=get("favoritesSearch"),status=get("favoritesStatus"),bookmarkButtons=new Map();
 let rows=new Map(),page=0,opening=false,ticket=0;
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
 function render(){
  const all=[...rows.values()].sort((a,b)=>a.number-b.number||a.task.localeCompare(b.task,"ru",{numeric:true})),previous=filter.value;
  filter.replaceChildren(new Option("Все номера",""));for(const n of new Set(all.map(r=>r.number)))filter.append(new Option("№"+n+" · "+all.filter(r=>r.number===n).length,String(n)));
  filter.value=[...filter.options].some(o=>o.value===previous)?previous:"";
  const q=clean(search.value),shown=all.filter(r=>(!filter.value||String(r.number)===filter.value)&&(!q||clean("№"+r.number+" задача "+r.task+" "+topics[r.number-1]+" "+r.group).includes(q)));
  get("favoritesCount").textContent=all.length?all.length+" сохранено"+(shown.length!==all.length?" · найдено "+shown.length:""):"Нет сохранённых заданий";
  const pages=Math.max(1,Math.ceil(shown.length/size));page=Math.max(0,Math.min(page,pages-1));get("favoritesPagination").hidden=pages===1;get("favoritesPrev").disabled=page===0;get("favoritesNext").disabled=page===pages-1;get("favoritesPage").textContent=(page+1)+" / "+pages;
  list.replaceChildren();if(!shown.length){const empty=el("div","favorites-empty");empty.append(el("strong","",all.length?"Ничего не найдено":"Избранное пока пусто"),el("span","",all.length?"Попробуй изменить поиск или номер.":"Нажми «В избранное» рядом с любым заданием в каталоге."));if(all.length)empty.append(button("Сбросить фильтры","secondary",()=>{search.value="";filter.value="";page=0;render();}));list.append(empty);return;}
  let group=null,n=0;
  for(const r of shown.slice(page*size,(page+1)*size)){
   if(n!==r.number){n=r.number;group=el("section","favorites-group");group.append(el("h3","","№"+n+" · "+topics[n-1]));list.append(group);}
   const row=el("div","favorite-row"),info=el("div","favorite-info"),actions=el("div","favorite-actions");
   info.append(el("strong","","Задача "+r.task));if(r.group)info.append(el("small","",r.group));
   const open=button("Открыть →","secondary favorite-open",()=>openTask(r,open)),remove=button("Удалить","secondary favorite-remove",()=>{const next=new Map(rows);next.delete(idOf(r.number,r.task));if(persist(next)){syncAll();render();}});
   remove.setAttribute("aria-label","Удалить №"+r.number+", задача "+r.task+" из избранного");row.dataset.number=r.number;row.dataset.task=r.task;actions.append(open,remove);row.append(info,actions);group.append(row);
  }
 }
 function updateTabs(on){const bank=get("catalogBankTab"),fav=get("catalogFavorites");for(const [b,yes] of [[bank,!on],[fav,on]]){b.classList.toggle("current",yes);if(yes)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");}}
 function close(cancel=true){if(cancel)ticket++;root.hidden=true;view.classList.remove("favorites-open");updateTabs(false);}
 function open(){
  if(view.hidden)get("practiceNav").click();
  for(const w of view.querySelectorAll('section[id^="fipi"][id$="Workspace"]:not([hidden])'))w.querySelector(".workspace-head .close")?.click();
  window.OGEPracticeTopicNavigation?.close(false);view.classList.add("favorites-open");root.hidden=false;updateTabs(true);load();render();window.scrollTo({top:0,behavior:"instant"});
 }
 async function openTask(r,b){
  if(opening)return;opening=true;const t=++ticket;b.disabled=true;status.textContent="";
  try{
   await loadSection(r.number);if(t!==ticket||view.hidden||root.hidden)return;
   const a=adapters[r.number](),q=a.bank.find(x=>String(x.id)===r.task);if(!q)throw Error("Задание не найдено в текущей версии банка.");
   const type=get("type"+r.number),mode=get("mode"+r.number),group=[...type.options].some(o=>o.value===q.group)?q.group:"";
   type.value=group;mode.value="order";close(false);
   await selectTask(r.number);if(t!==ticket||view.hidden)return;
   const seq=a.bank.filter(x=>!group||x.group===group),i=seq.findIndex(x=>String(x.id)===r.task);if(i<0)throw Error("Не удалось открыть задачу.");
   a.set(seq,i);syncButton(r.number);
  }catch(err){if(!view.hidden&&t===ticket){open();status.textContent=err.message||"Не удалось загрузить задание.";}}
  finally{opening=false;b.disabled=false;window.dispatchEvent(new Event("oge-favorites-settled"));}
 }
 get("catalogFavorites").onclick=open;get("catalogBankTab").onclick=()=>close();get("practiceNav").addEventListener("click",()=>close(),true);
 filter.onchange=search.oninput=()=>{page=0;render();};get("favoritesPrev").onclick=()=>{page--;render();};get("favoritesNext").onclick=()=>{page++;render();};
 new MutationObserver(()=>{if(view.hidden&&!root.hidden)close();}).observe(view,{attributes:true,attributeFilter:["hidden"]});
 window.addEventListener("storage",()=>{load();syncAll();if(!root.hidden)render();});
 load();syncAll();
 window.OGEFavorites={open,close,pending:()=>opening};
})();
