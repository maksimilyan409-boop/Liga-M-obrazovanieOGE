"use strict";
(()=>{
 const panels=new Map();
 function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
 function plural(n){return n+" "+(n%10===1&&n%100!==11?"задание":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"задания":"заданий");}
 function optionCount(o){const m=o.textContent.match(/\((\d+)\)\s*$/);return m?Number(m[1]):0;}
 function options(p){
  const all=[...p.type.options],total=all.reduce((sum,o)=>sum+(o.value?optionCount(o):0),0)||Number(p.workspace.querySelector(".fipi-count")?.textContent.match(/\d+/)?.[0]||0);
  let number=0;return all.filter(o=>!o.hidden&&!o.disabled).map(o=>({value:o.value,name:o.value?o.textContent.replace(/\s*\(\d+\)\s*$/,""):"Все задания",count:o.value?optionCount(o):total,number:o.value?++number:0}));
 }
 function sync(p){
  const items=options(p),active=items.find(o=>o.value===p.type.value);
  p.name.textContent=active?.name||p.type.value||"Все задания";p.count.textContent=active?plural(active.count):"";
  for(const [v,b] of p.modes)b.setAttribute("aria-pressed",String(p.mode.value===v));
  p.choice.disabled=p.type.disabled;p.modes.forEach((b)=>b.disabled=p.mode.disabled);
  if(p.quick)syncQuick(p,items,active);
 }
 const dialog=el("dialog","practice-type-dialog"),inner=el("div","practice-type-dialog-inner"),header=el("div","practice-dialog-head"),headerText=el("div"),title=el("h3","","Выбери тип заданий"),desc=el("p","","Можно решать все задания или тренировать один конкретный тип."),close=el("button","practice-dialog-close","×");
 title.id="practiceTypeDialogTitle";dialog.setAttribute("aria-labelledby",title.id);close.type="button";close.setAttribute("aria-label","Закрыть выбор типа");
 const searchWrap=el("div","practice-dialog-search-wrap"),search=el("input","practice-dialog-search");search.type="search";search.placeholder="Найти тип задания";search.setAttribute("aria-label","Поиск типа задания");searchWrap.append(search);const list=el("div","practice-dialog-list");
 headerText.append(title,desc);header.append(headerText,close);inner.append(header,searchWrap,list);dialog.append(inner);document.body.append(dialog);
 let picker=null,previewing=false,previousScroll=0,previousItem=null;
 const banks=[null,()=>FIPI1,()=>FIPI2,()=>FIPI3,()=>FIPI4,()=>FIPI5,()=>FIPI6,()=>FIPI7,()=>FIPI8,()=>FIPI9,()=>FIPI10,()=>FIPI11,()=>FIPI12,()=>FIPI13,()=>FIPI14,()=>FIPI15,()=>FIPI16,()=>FIPI17,()=>FIPI18,()=>FIPI19,()=>FIPI20,()=>FIPI21,()=>FIPI22,()=>FIPI23,()=>FIPI24,()=>FIPI25];
 const preview=el("section","practice-example"),previewContent=el("div","practice-example-content"),previewFooter=el("div","practice-example-footer"),back=el("button","secondary practice-example-back","← К списку типов"),train=el("button","primary practice-example-train","Тренировать этот тип →");
 preview.hidden=true;back.type="button";train.type="button";previewFooter.append(back,train);preview.append(previewContent,previewFooter);inner.append(preview);

 function setType(p,item){
  if(!item||p.type.disabled)return;
  if(p.type.value!==item.value){p.type.value=item.value;p.type.dispatchEvent(new Event("change",{bubbles:true}));}
  sync(p);
 }
 function currentPrototype(p,items){
  if(p.type.value)return items.find(o=>o.value===p.type.value);
  try{
   const label=$("label"+p.n)?.textContent||"",id=label.match(/Задача\s+(.+)$/)?.[1]?.trim();
   const q=banks[p.n]().find(q=>String(q.id)===id);
   if(q)return items.find(o=>o.value===q.group);
  }catch{}
  return null;
 }
 function syncQuick(p,items,active){
  const types=items.filter(o=>o.value),current=currentPrototype(p,items),idx=types.findIndex(o=>o.value===current?.value);
  p.quick.hidden=types.length<2;
  p.arrows.hidden=types.length<2;
  if(types.length<2)return;
  const signature=JSON.stringify(items.map(i=>[i.value,i.name,i.count,i.number]));
  if(signature!==p.signature){
   p.signature=signature;p.grid.replaceChildren();p.quickButtons=new Map();
   for(const item of items){
    const b=el("button","prototype-quick-button"+(!item.value?" all":"") ,item.value?String(item.number):"Все");b.type="button";b.title=item.value?"Прототип "+item.number+": "+item.name:item.name;
    b.setAttribute("aria-label",item.value?"Прототип "+item.number+": "+item.name:item.name);b.onclick=()=>setType(p,item);p.quickButtons.set(item.value,b);p.grid.append(b);
   }
  }
  for(const [value,b] of p.quickButtons){b.setAttribute("aria-pressed",String(p.type.value===value));b.classList.toggle("current-prototype",!p.type.value&&!!value&&value===current?.value);b.disabled=p.type.disabled;}
  p.prev.disabled=p.type.disabled||idx<=0;p.next.disabled=p.type.disabled||idx>=types.length-1;
  p.prev.onclick=()=>setType(p,types[idx-1]);p.next.onclick=()=>setType(p,types[idx+1]);
  if(active?.value)p.name.textContent="Прототип "+active.number+" · "+active.name;
  else if(current)p.count.textContent=plural(active?.count||0)+" · текущий: "+current.number+" из "+types.length;
 }

 function chooseType(p,item){setType(p,item);dialog.close();}
 function listHeader(p){
  title.textContent="Выбери тип заданий №"+p.n;
  desc.textContent=options(p).some(o=>!o.value)?"Можно решать все задания или тренировать один конкретный тип.":"Выбери нужный тип практических задач.";
 }
 function renderChoices(){
  if(!picker||previewing)return;const p=picker,all=options(p),q=search.value.trim().toLocaleLowerCase("ru");list.replaceChildren();
  for(const item of all.filter(o=>!q||o.name.toLocaleLowerCase("ru").includes(q))){
   const card=el("div","practice-dialog-card"+(!item.value?" all":"")),b=el("button","practice-dialog-option"+(!item.value?" all": "")),name=el("strong","",p.n>=6&&item.value?"Прототип "+item.number+" · "+item.name:item.name),count=el("span","practice-dialog-option-count",plural(item.count));b.type="button";b.dataset.value=item.value;b.setAttribute("aria-pressed",String(item.value===p.type.value));b.append(name,count);
   b.onclick=()=>chooseType(p,item);card.append(b);
   if(item.value){const example=el("button","practice-example-link","Пример ↗");example.type="button";example.setAttribute("aria-label","Пример: "+item.name);example.onclick=()=>showExample(p,item,example);card.append(example);}
   list.append(card);
  }
  if(!list.children.length)list.append(el("p","practice-dialog-empty","Ничего не найдено"));
 }
 function showExample(p,item,trigger){
  if(!dialog.open||picker!==p)return;
  previousScroll=list.scrollTop;previousItem=trigger;previewing=true;list.hidden=true;searchWrap.hidden=true;preview.hidden=false;
  title.textContent="Пример задания №"+p.n;desc.textContent=item.name;previewContent.replaceChildren();
  try{
   const q=banks[p.n]().find(q=>q.group===item.value);
   if(!q||!window.OGEQuestionUI?.draw)throw Error("Пример недоступен");
   window.OGEQuestionUI.draw(previewContent,q,p.n,{editable:false,value:"",onChoose:()=>{}});
   if(!previewContent.children.length)throw Error("Пример недоступен");
  }catch(e){previewContent.replaceChildren(el("p","practice-dialog-empty","Не удалось показать пример. Можно выбрать этот тип и открыть задания."));}
  train.onclick=()=>chooseType(p,item);previewContent.scrollTop=0;back.focus({preventScroll:true});
 }
 function backToList(){
  if(!picker)return;previewing=false;preview.hidden=true;previewContent.replaceChildren();list.hidden=false;searchWrap.hidden=options(picker).length<8;listHeader(picker);list.scrollTop=previousScroll;previousItem?.focus({preventScroll:true});previousItem=null;
 }
 function openPicker(p){
  picker=p;previewing=false;previousItem=null;search.value="";searchWrap.hidden=options(p).length<8;list.hidden=false;preview.hidden=true;previewContent.replaceChildren();listHeader(p);
  renderChoices();dialog.showModal();list.scrollTop=0;close.focus({preventScroll:true});
 }
 back.onclick=backToList;close.onclick=()=>dialog.close();search.oninput=renderChoices;
 dialog.addEventListener("cancel",e=>{if(previewing){e.preventDefault();backToList();}});
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener("close",()=>{const p=picker;picker=null;previewing=false;previousItem=null;previewContent.replaceChildren();if(p&&!p.workspace.hidden)p.choice.focus({preventScroll:true});});
 for(let n=1;n<=25;n++){
  const workspace=$("fipi"+n+"Workspace"),type=$("type"+n),mode=$("mode"+n),legacy=workspace.querySelector(".practice-settings");
  if(!workspace||!type||!mode||!legacy)continue;
  const panel=el("section","practice-settings practice-type-controls"),first=el("div"),second=el("div"),typeLabel=el("span","practice-control-label","Тип заданий"),choice=el("button","practice-type-choice"),copy=el("span","practice-type-choice-copy"),name=el("strong","practice-type-choice-name"),count=el("span","practice-type-choice-count"),action=el("span","practice-type-choice-action","Выбрать тип ▾");choice.type="button";choice.setAttribute("aria-haspopup","dialog");copy.append(name,count);choice.append(copy,action);first.append(typeLabel,choice);
  const modeLabel=el("span","practice-control-label","Порядок решения"),modeBox=el("div","practice-mode-buttons"),modes=new Map();modeBox.setAttribute("role","group");modeBox.setAttribute("aria-label","Порядок решения");
  for(const [value,text] of [["order","По порядку"],["random","Вперемешку"]]){const b=el("button","practice-mode-button",text);b.type="button";b.onclick=()=>{if(mode.value!==value){mode.value=value;mode.dispatchEvent(new Event("change",{bubbles:true}));}sync(p);};modeBox.append(b);modes.set(value,b);}
  second.append(modeLabel,modeBox);panel.append(first,second);
  const p={n,workspace,type,mode,choice,name,count,modes};panels.set(n,p);choice.onclick=()=>openPicker(p);
  if(n>=6){
   const quick=el("div","prototype-quick-nav"),head=el("div","prototype-quick-head"),grid=el("div","prototype-quick-grid"),arrows=el("div","prototype-quick-arrows"),prev=el("button","prototype-arrow","←"),next=el("button","prototype-arrow","→");
   typeLabel.textContent="Прототип";
   head.append(el("span","practice-control-label","Быстрый переход"));arrows.append(prev,next);head.append(arrows);quick.append(head,grid);panel.append(quick);
   prev.type=next.type="button";prev.title="Предыдущий прототип";next.title="Следующий прототип";prev.setAttribute("aria-label",prev.title);next.setAttribute("aria-label",next.title);grid.setAttribute("role","group");grid.setAttribute("aria-label","Номера прототипов");
   Object.assign(p,{quick,grid,arrows,prev,next});
  }
  const anchor=workspace.querySelector(".prototype-switch")||workspace.querySelector(".workspace-head");anchor.after(panel);
  legacy.classList.add("practice-legacy-code");legacy.open=false;legacy.querySelector("summary").textContent="Код ученика (для отчёта)";
  type.parentElement.hidden=true;mode.parentElement.hidden=true;const identity=$("identity"+n);if(!identity)legacy.hidden=true;
  const foot=workspace.querySelector(".workspace-foot");if(foot)foot.before(legacy);
  $("export"+n)?.addEventListener("click",()=>{if(identity&&!identity.value.trim())legacy.open=true;},true);
  type.addEventListener("change",()=>sync(p));mode.addEventListener("change",()=>sync(p));
  new MutationObserver(()=>sync(p)).observe(type,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","disabled"]});
  new MutationObserver(()=>{if(!workspace.hidden)sync(p);}).observe(workspace,{attributes:true,attributeFilter:["hidden"]});
  const label=$("label"+n);if(label)new MutationObserver(()=>sync(p)).observe(label,{childList:true,subtree:true,characterData:true});
  sync(p);
 }
})();

