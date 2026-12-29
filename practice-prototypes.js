
"use strict";
(()=>{
 const prototypes=[
  {name:"План участка",variants:9,sheet:null},{name:"Квартиры",variants:9,sheet:1},
  {name:"Деревни с клетками",variants:20,sheet:26},{name:"Деревни без клеток",variants:4,sheet:26},
  {name:"Тарифы",variants:7,sheet:2},{name:"Шины",variants:22,sheet:4},
  {name:"Печи",variants:3,sheet:27},{name:"Листы бумаги",variants:5,sheet:3}
 ];
 const byName=new Map(prototypes.map(p=>[p.name,p])),panels=new Map();
 function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
 function sequenceInfo(n){switch(n){case 1:return [sequence1,index1];case 2:return [sequence2,index2];case 3:return [sequence3,index3];case 4:return [sequence4,index4];case 5:return [sequence5,index5];default:return [[],0];}}
 function setIndex(n,index){switch(n){case 1:index1=index;renderTask1();break;case 2:index2=index;renderTask2();break;case 3:index3=index;renderTask3();break;case 4:index4=index;renderTask4();break;case 5:index5=index;renderTask5();break;}}
 function make(n){switch(n){case 1:makeSequence1();break;case 2:makeSequence2();break;case 3:makeSequence3();break;case 4:makeSequence4();break;case 5:makeSequence5();break;}}
 function countLabel(n){return n+" "+(n%10===1&&n%100!==11?"задача":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"задачи":"задач");}
 const grid=$("practicalPrototypeCards"),progressBadges=new Map();
 for(const p of prototypes){
  const card=el("button","task prototype-card"),top=el("div","prototype-card-top"),title=el("strong","prototype-card-title",p.name),count=el("span","task-signal",countLabel(p.variants*5));
  progressBadges.set(p.name,{card,count});card.type="button";top.append(title,count);card.append(top,el("span","prototype-card-subtitle","№1–5"));card.setAttribute("aria-label",p.name+": задания №1–5");card.onclick=()=>openPrototype(p.name,1);grid.append(card);
 }
 topics[16]="Четырёхугольники";
 const originalRender=renderCards;
 renderCards=function(){
  originalRender();const bank=$("partOne");for(let i=0;i<5;i++)bank.firstElementChild?.remove();
  const solved=window.OGEPracticeMastery.solved();
  for(const [name,{card,count}] of progressBadges){
   const progress=window.OGEPracticeMastery.prototype(name,solved);window.OGEPracticeMastery.badge(count,progress);
   card.classList.toggle("mastery-complete-card",progress.complete);
   card.setAttribute("aria-label",name+": задания №1–5. Решено "+progress.correct+" из "+progress.total+(progress.complete?". Пройдено":""));
   const sub=card.querySelector(".prototype-card-subtitle");sub.textContent=progress.complete?"№1–5 · ✓ Пройдено":"№1–5";
  }
 };
 renderCards();
 for(let n=1;n<=5;n++){
  const workspace=$("fipi"+n+"Workspace"),head=workspace.querySelector(".workspace-head"),title=head.querySelector("h2"),baseTitle=title.textContent;
  const tabs=el("div","prototype-switch");tabs.hidden=true;tabs.setAttribute("role","group");tabs.setAttribute("aria-label","Номера заданий выбранного прототипа");
  for(let target=1;target<=5;target++){
   const button=el("button","prototype-tab","№"+target);button.type="button";button.setAttribute("aria-pressed",String(n===target));
   if(n===target){button.classList.add("active");button.setAttribute("aria-current","page");}
   button.onclick=()=>{if(n===target)return;const group=$("type"+n).value;if(!byName.has(group))return;let variant=null;try{const [seq,i]=sequenceInfo(n);variant=seq[i]?.id??null;}catch{}openPrototype(group,target,variant,$("mode"+n).value);};tabs.append(button);
  }
  const original=workspace.querySelector(".practice-theory"),theory=el("details","practice-theory practice-prototype-theory"),summary=el("summary","","Шпаргалка"),content=el("div","practice-theory-content");theory.append(summary,content);theory.hidden=true;head.after(tabs);if(original)original.after(theory);else tabs.after(theory);
  panels.set(n,{tabs,title,baseTitle,original,theory,summary,content,group:""});
  const label=$("label"+n),type=$("type"+n);new MutationObserver(()=>refresh(n)).observe(label,{childList:true,subtree:true,characterData:true});
  type.addEventListener("change",()=>refresh(n));
  for(const id of ["close"+n,"close"+n+"Bottom"])$(id).addEventListener("click",()=>requestAnimationFrame(()=>{if($("practiceView").hidden||!workspace.hidden)return;$("practicalPrototypeBank").scrollIntoView({behavior:"smooth",block:"start"});}));
 }
 function refresh(n){
  const panel=panels.get(n),group=$("type"+n).value,p=byName.get(group);if(!panel)return;
  panel.tabs.hidden=!p;panel.title.textContent=p?p.name:panel.baseTitle;
  if(panel.original)panel.original.hidden=!!p;
  panel.theory.hidden=!p||p.sheet===null||typeof window.OGETheoryNavigation?.renderPractice!=="function";
  if(panel.group!==group){
   panel.group=group;panel.theory.open=false;
   if(p&&p.sheet!==null&&!panel.theory.hidden){panel.summary.textContent="Шпаргалка: "+(p.sheet===26?"Деревни":p.name);window.OGETheoryNavigation.renderPractice(panel.content,p.sheet);}
   else panel.content.replaceChildren();
  }
  const empty=[...$("type"+n).options].find(o=>o.value==="");if(empty){empty.hidden=!!p;empty.disabled=!!p;}
 }
 async function openPrototype(group,n,variant=null,mode=null){
  if(!byName.has(group)||n<1||n>5)return;
  const ticket=++sectionRequest;lazyStatus("Загружаем "+group.toLowerCase()+" · №"+n+"…");
  try{
   await loadSection(n);if(ticket!==sectionRequest||$("practiceView").hidden)return;
   const field=$("type"+n);if(![...field.options].some(o=>o.value===group))throw Error("Прототип недоступен");
   field.value=group;if(mode==="order"||mode==="random")$("mode"+n).value=mode;
   make(n);
   if(variant!==null){const [seq]=sequenceInfo(n),i=seq.findIndex(q=>String(q.id)===String(variant));if(i>=0)setIndex(n,i);}
   refresh(n);await selectTask(n);
  }catch{if(ticket===sectionRequest)lazyStatus("Не удалось открыть прототип. Повторите попытку.");}
 }
})();
