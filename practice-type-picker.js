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
 function topicProgress(p,item,solved){
  const mastery=window.OGEPracticeMastery;
  if(!mastery||!item||!item.count)return null;
  try{
   const snapshot=solved||mastery.solved(),progress=mastery.number(p.n,item.value,snapshot);
   if(progress.total===item.count)return progress;
   // The loaded bank is authoritative if a topic has changed since the catalog was built.
   const ids=new Set(banks[p.n]().filter(q=>!item.value||q.group===item.value).map(q=>String(q.id)));
   if(!ids.size)return null;
   const ok=snapshot.get(p.n)||new Set();let correct=0;for(const id of ids)if(ok.has(id))correct++;
   return {correct,total:ids.size,complete:correct===ids.size};
  }catch{return null;}
 }
 function progressText(p){return "Решено "+p.correct+" из "+p.total;}
 function paintProgress(host,progress,item){
  const label=host.querySelector(".practice-topic-progress-label"),bar=host.querySelector(".practice-topic-progress-track"),fill=bar.firstElementChild;
  label.textContent=progress?progressText(progress):plural(item.count);
  bar.hidden=!progress;host.classList.toggle("practice-topic-progress-complete",!!progress?.complete);
  if(progress){fill.style.width=(100*progress.correct/progress.total)+"%";bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax",String(progress.total));bar.setAttribute("aria-valuenow",String(progress.correct));bar.setAttribute("aria-label","Решено верно");}
 }
 function addTopicProgress(copy,p,item,solved){
  const host=el("span","practice-topic-progress"),label=el("small","practice-topic-progress-label"),bar=el("span","practice-topic-progress-track"),fill=el("span","practice-topic-progress-fill");
  host.dataset.topicValue=item.value;bar.setAttribute("role","progressbar");bar.append(fill);host.append(label,bar);copy.append(host);paintProgress(host,topicProgress(p,item,solved),item);
 }
 function refreshTopicProgress(){
  if(!window.OGEPracticeMastery)return;
  const solved=window.OGEPracticeMastery.solved();
  if(topicPanel){const items=options(topicPanel);for(const host of topicList.querySelectorAll(".practice-topic-progress")){const item=items.find(o=>o.value===host.dataset.topicValue);if(item)paintProgress(host,topicProgress(topicPanel,item,solved),item);}}
  for(const p of panels.values()){if(p.n<6||p.workspace.hidden)continue;const item=options(p).find(o=>o.value===p.type.value);if(!item)continue;updateCurrentProgress(p,item,solved);}
 }
 function updateCurrentProgress(p,active,solved){
  const progress=active&&!p.workspace.hidden?topicProgress(p,active,solved):null;
  p.count.textContent=progress?progressText(progress):active?plural(active.count):"";
  p.count.classList.toggle("practice-topic-current-complete",!!progress?.complete);
 }
 function syncQuick(p,items,active){
  p.name.textContent=active?.value?active.name:"Все темы";
  updateCurrentProgress(p,active);
  p.shuffle.checked=p.mode.value==="random";p.shuffle.disabled=p.mode.disabled;
 }
 function chooseType(p,item){dialog.close();if(topicPanel===p)enterTopic(p,item);else setType(p,item);}
 function listHeader(p){
  title.textContent=p.n>=6?"Прототипы задания №"+p.n:"Выбери тип заданий №"+p.n;
  desc.textContent=options(p).some(o=>!o.value)?"Можно решать все задания или тренировать один конкретный тип.":"Выбери нужный тип практических задач.";
 }
 function renderChoices(){
  if(!picker||previewing)return;const p=picker,all=options(p),q=search.value.trim().toLocaleLowerCase("ru");list.replaceChildren();
  for(const item of all.filter(o=>!q||o.name.toLocaleLowerCase("ru").includes(q)||String(o.number)===q&&!!o.value)){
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
 dialog.addEventListener("close",()=>{const p=picker;picker=null;previewing=false;previousItem=null;previewContent.replaceChildren();if(p&&topicPanel===p){topicScreen.querySelector(".practice-topic-select")?.focus({preventScroll:true});}else if(p&&!p.workspace.hidden)p.choice.focus({preventScroll:true});});

 // Topic screen: opening a number from the bank does not start a training session.
 const topicScreen=el("section","practice-topic-screen"),topicHead=el("header","practice-topic-head"),topicTitle=el("h2",""),topicBack=el("button","secondary practice-topic-back"),topicHeading=el("h3","","Выбери тему"),topicSearch=el("input","practice-topic-search"),topicList=el("div","practice-topic-list"),topicStatus=el("p","practice-topic-status");
 topicScreen.id="practiceTopicScreen";topicScreen.hidden=true;topicBack.type="button";topicSearch.type="search";topicSearch.placeholder="Найти тему";topicSearch.setAttribute("aria-label","Найти тему");topicHead.append(topicTitle,topicBack);topicScreen.append(topicHead,topicHeading,topicSearch,topicStatus,topicList);$("practicalPrototypeBank").before(topicScreen);
 let topicPanel=null,topicFromExercise=false,topicTicket=0;
 function closeTopics(scroll=false){
  const was=topicFromExercise;topicTicket++;topicPanel=null;topicFromExercise=false;topicScreen.hidden=true;$("practiceView").classList.remove("practice-topic-picking");
  if(scroll){if(was){const w=$("fipi"+selected+"Workspace");if(w&&!w.hidden)w.scrollIntoView({block:"start",behavior:"instant"});}else window.scrollTo({top:0,behavior:"instant"});}
 }
 topicBack.onclick=()=>closeTopics(true);
 topicSearch.oninput=()=>renderTopics();
 function sample(p,item,host){
  try{
   const q=banks[p.n]().find(q=>q.group===item.value);if(!q)return false;
   let rendered;
   if(p.n===8)rendered=renderMath8(split8(q.tokens).expr);
   else if(p.n===6)rendered=mathRow(q.tokens);
   else if(p.n===7&&q.question?.length)rendered=mathRow7(q.question);
   if(!rendered)return false;
   const box=el("div","practice-topic-example");box.append(rendered);host.append(box);return true;
  }catch{return false;}
 }
 function themeGroups(p,themes){
  const isRoot=o=>/(кор[не]|иррацион|радикал)/i.test(o.name);
  return p.n===8?[["Степени",themes.filter(o=>!isRoot(o))],["Квадратные корни",themes.filter(isRoot)]]:[["",themes]];
 }
 function nextTheme(n){
  const p=panels.get(n);if(!p||n<6||p.type.disabled||p.workspace.hidden||p.workspace.classList.contains("mistake-review-workspace"))return null;
  const themes=themeGroups(p,options(p).filter(o=>o.value&&o.count>0)).flatMap(g=>g[1]);
  if(!themes.length)return null;
  const i=themes.findIndex(o=>o.value===p.type.value),item=i>=0?themes[i+1]:null;
  if(item)return {label:"Следующая тема",name:item.name,item};
  if(themes.length>1||i<0)return {label:"Выбрать тему",name:"",item:null};
  return null;
 }
 window.OGEPracticeThemes={next:nextTheme,advance(n){
  const p=panels.get(n),target=nextTheme(n);if(!target)return;
  if(!target.item){openTopics(n,true);return;}
  setType(p,target.item);p.workspace.scrollIntoView({block:"start",behavior:"instant"});
 }};
 function renderTopics(){
  const p=topicPanel;if(!p)return;
  topicList.replaceChildren();const solved=window.OGEPracticeMastery?.solved(),all=options(p),q=topicSearch.value.trim().toLocaleLowerCase("ru"),filtered=all.filter(o=>!q||o.name.toLocaleLowerCase("ru").includes(q));
  topicSearch.hidden=all.length<9;
  const everything=all.find(o=>!o.value);
  if(everything&&!q){
   const b=el("button","practice-topic-all"),copy=el("span","practice-topic-copy");copy.append(el("strong","","Решать все темы"));addTopicProgress(copy,p,everything,solved);b.type="button";b.append(copy,el("span","practice-topic-chevron","→"));b.onclick=()=>enterTopic(p,everything);topicList.append(b);
  }
  const themes=filtered.filter(o=>o.value);
  const groups=themeGroups(p,themes);
  if(p.n===8&&!q){
   const jumps=el("div","practice-topic-jumps");
   for(const [title,items] of groups){if(!items.length)continue;const b=el("button","secondary",title+" · "+items.length);b.type="button";b.onclick=()=>[...topicList.querySelectorAll(".practice-topic-group-title")].find(h=>h.textContent===title)?.scrollIntoView({block:"start",behavior:"instant"});jumps.append(b);}
   topicList.append(jumps);
  }
  for(const [title,items] of groups){if(!items.length)continue;
   if(title)topicList.append(el("h4","practice-topic-group-title",title));
   const grid=el("div","practice-topic-grid");
   for(const item of items){
    const card=el("div","practice-topic-card"),b=el("button","practice-topic-select"),copy=el("span","practice-topic-copy");
    b.type="button";b.dataset.value=item.value;copy.append(el("strong","",item.name));addTopicProgress(copy,p,item,solved);b.append(copy,el("span","practice-topic-chevron","→"));
    b.onclick=()=>enterTopic(p,item);card.append(b);
    if(!sample(p,item,b)){const ex=el("button","practice-topic-example-link","Пример");ex.type="button";ex.setAttribute("aria-label","Пример: "+item.name);ex.onclick=()=>{openPicker(p);showExample(p,item,ex);};card.append(ex);}
    grid.append(card);
   }
   topicList.append(grid);
  }
  if(!themes.length&&q)topicList.append(el("p","practice-dialog-empty","Темы не найдены"));
 }
 async function openTopics(n,fromExercise=false){
  const p=panels.get(n);if(!p||n<6)return;
  if($("practiceView").hidden)return;
  const ticket=++topicTicket;topicPanel=p;topicFromExercise=fromExercise;topicTitle.textContent="№"+n+" · "+topics[n-1];topicBack.textContent=fromExercise?"← К заданию":"← К списку заданий";
  topicSearch.value="";topicSearch.hidden=true;topicList.replaceChildren();topicStatus.textContent="Загружаем темы…";topicStatus.hidden=false;topicScreen.hidden=false;$("practiceView").classList.add("practice-topic-picking");
  window.scrollTo({top:0,behavior:"instant"});
  try{await loadSection(n);if(ticket!==topicTicket||$("practiceView").hidden)return;topicStatus.hidden=true;renderTopics();}
  catch{if(ticket===topicTicket)topicStatus.textContent="Не удалось загрузить темы. Вернись к списку и попробуй снова.";}
 }
 async function enterTopic(p,item){
  if(topicPanel!==p)return;
  const was=topicFromExercise;
  closeTopics(false);
  if(was&&p.type.value===item.value){p.workspace.scrollIntoView({block:"start",behavior:"instant"});return;}
  if(p.type.value!==item.value)setType(p,item);
  else if(p.workspace.hidden)window["makeSequence"+p.n]?.();
  await selectTask(p.n);
 }
 // Intercept only bank-card navigation. Resume, page restoration and other flows still open the saved exercise.
 for(const id of ["partOne","partTwo"]){$(id).addEventListener("click",e=>{
  const card=e.target.closest("button.task");if(!card||!$(id).contains(card))return;
  const n=Number(card.querySelector(".num")?.textContent.replace(/\D/g,""));
  if(n>=6&&n<=25){e.preventDefault();e.stopImmediatePropagation();openTopics(n,false);}
 },true);}
 $("practiceNav").addEventListener("click",()=>{if(topicPanel)closeTopics(false);},true);
 new MutationObserver(()=>{if($("practiceView").hidden&&topicPanel)closeTopics(false);}).observe($("practiceView"),{attributes:true,attributeFilter:["hidden"]});

 const progressWatcher=new MutationObserver(refreshTopicProgress);
 for(const id of ["partOne","partTwo"])progressWatcher.observe($(id),{childList:true});
 for(let n=1;n<=25;n++){
  const workspace=$("fipi"+n+"Workspace"),type=$("type"+n),mode=$("mode"+n),legacy=workspace.querySelector(".practice-settings");
  if(!workspace||!type||!mode||!legacy)continue;
  const panel=el("section","practice-settings practice-type-controls"),first=el("div"),second=el("div"),typeLabel=el("span","practice-control-label","Тип заданий"),choice=el("button","practice-type-choice"),copy=el("span","practice-type-choice-copy"),name=el("strong","practice-type-choice-name"),count=el("span","practice-type-choice-count"),action=el("span","practice-type-choice-action","Выбрать тип ▾");choice.type="button";choice.setAttribute("aria-haspopup","dialog");copy.append(name,count);choice.append(copy,action);first.append(typeLabel,choice);
  const modeLabel=el("span","practice-control-label","Порядок решения"),modeBox=el("div","practice-mode-buttons"),modes=new Map();modeBox.setAttribute("role","group");modeBox.setAttribute("aria-label","Порядок решения");
  for(const [value,text] of [["order","По порядку"],["random","Вперемешку"]]){const b=el("button","practice-mode-button",text);b.type="button";b.onclick=()=>{if(mode.value!==value){mode.value=value;mode.dispatchEvent(new Event("change",{bubbles:true}));}sync(p);};modeBox.append(b);modes.set(value,b);}
  second.append(modeLabel,modeBox);panel.append(first,second);
  const p={n,workspace,type,mode,choice,name,count,modes};panels.set(n,p);choice.onclick=()=>openPicker(p);
  if(n>=6){
   panel.classList.add("practice-simple-theme");first.classList.add("practice-theme-current");
   const meta=el("div","practice-theme-meta"),sub=el("span","practice-control-label","Текущая тема"),shuffle=el("input"),shuffleLabel=el("label","practice-theme-shuffle");
   first.replaceChildren();meta.append(sub,name);first.append(meta,count);
   choice.replaceChildren(el("span","","Сменить тему"),el("span",""," →"));choice.removeAttribute("aria-haspopup");choice.setAttribute("aria-label","Сменить тему");
   choice.onclick=()=>openTopics(n,true);
   shuffle.type="checkbox";shuffle.setAttribute("aria-label","Решать вперемешку");shuffleLabel.append(shuffle,el("span","","Вперемешку"));shuffle.onchange=()=>{mode.value=shuffle.checked?"random":"order";mode.dispatchEvent(new Event("change",{bubbles:true}));sync(p);};
   second.replaceChildren(choice,shuffleLabel);second.className="practice-theme-actions";
   Object.assign(p,{quick:true,shuffle});
   const label=$("label"+n),counter=$("counter"+n);
   if(label&&counter&&label.parentElement===counter.parentElement){label.parentElement.classList.add("prototype-compact-counter");}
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

