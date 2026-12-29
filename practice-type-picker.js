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
  bar.hidden=!progress;host.classList.toggle("practice-topic-progress-complete",!!progress?.complete);host.closest(".practice-topic-card")?.classList.toggle("practice-topic-card-complete",!!progress?.complete);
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
  if(p.progressTrack){
   p.progressTrack.hidden=!progress;p.progressWrap.classList.toggle("practice-topic-progress-complete",!!progress?.complete);
   if(progress){p.progressFill.style.width=(100*progress.correct/progress.total)+"%";p.progressTrack.setAttribute("aria-valuemin","0");p.progressTrack.setAttribute("aria-valuemax",String(progress.total));p.progressTrack.setAttribute("aria-valuenow",String(progress.correct));}
  }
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
 const topicScreen=el("section","practice-topic-screen"),topicHead=el("header","practice-topic-head"),topicTitle=el("h2",""),topicBack=el("button","secondary practice-topic-back"),topicHeading=el("h3","","Выбери тему"),topicSummary=el("p","practice-topic-summary"),topicSearch=el("input","practice-topic-search"),topicList=el("div","practice-topic-list"),topicStatus=el("p","practice-topic-status");
 topicScreen.id="practiceTopicScreen";topicScreen.hidden=true;topicBack.type="button";topicSearch.type="search";topicSearch.placeholder="Найти тему или номер";topicSearch.setAttribute("aria-label","Найти тему или номер");topicSummary.hidden=true;topicHead.append(topicTitle,topicBack);topicScreen.append(topicHead,topicHeading,topicSummary,topicSearch,topicStatus,topicList);$("practicalPrototypeBank").before(topicScreen);
 let topicPanel=null,topicFromExercise=false,topicTicket=0,topicTransition=false;
 function closeTopics(scroll=false){
  const was=topicFromExercise;topicTicket++;topicPanel=null;topicFromExercise=false;topicScreen.hidden=true;$("practiceView").classList.remove("practice-topic-picking");
  if(scroll){if(was){const w=$("fipi"+selected+"Workspace");if(w&&!w.hidden)w.scrollIntoView({block:"start",behavior:"instant"});}else window.scrollTo({top:0,behavior:"instant"});}
 }
 topicBack.onclick=()=>closeTopics(true);
 topicSearch.oninput=()=>renderTopics();
 // Short versions of the actual first problem in each text-based topic. The full problem stays in the trainer.
 const shortExamples={
  10:{
   1:"Из 20 чашек 10 с красными цветами, остальные — с синими. Какова вероятность выбрать чашку с синими цветами?",
   20:"Из 20 билетов ученик не выучил 8. Какова вероятность вытянуть подготовленный билет?",
   36:"Из 10 такси 5 чёрных, 1 жёлтое, 4 зелёных. Какова вероятность выбрать жёлтое?",
   54:"Ручка не пишет или пишет плохо с вероятностью 0,02. Какова вероятность исправной работы?",
   73:"206 ручек: 20 красных, 8 зелёных, 12 фиолетовых; остальные поровну синие и чёрные. Найдите вероятность выбрать красную или синюю.",
   91:"7 спортсменов из России, 1 из Швеции, 2 из Норвегии. Какова вероятность, что первым стартует швед?",
   100:"Из 150 фонариков 6 неисправны. Какова вероятность купить исправный?",
   118:"10 детей случайно получают 10 пазлов: 5 с машинами, 5 с городами. Найдите вероятность получить пазл с машиной.",
   136:"Кубик бросают дважды. Какова вероятность, что сумма очков равна 3, 4 или 5?",
   139:"Монету бросили 20 раз, орёл выпал 9 раз. Какова вероятность решки при десятом броске?",
   149:"7 жёлтых и 14 зелёных карандашей. Первый вынутый карандаш — зелёный, его не возвращают. Какова вероятность второго зелёного?",
   159:"18 чёрных и 22 синих маркера. Какова вероятность выбрать синий?",
   169:"30 равновозможных исходов, 27 благоприятны для A. Найдите P(A)."
  },
  12:{1:"P = 980 Дж, h = 5 м, g = 9,8 м/с². Найдите массу.",25:"59 °F — сколько градусов Цельсия?",47:"Масса 2000 кг, энергия 289 000 Дж. Найдите скорость.",69:"V = 0,05 м³, ρ = 1000 кг/м³, g = 9,8 м/с². Найдите силу.",90:"−45 °C — сколько градусов Фаренгейта?",111:"20 колец. Найдите стоимость колодца.",125:"ω = 6 с⁻¹, a = 18 м/с². Найдите радиус.",135:"P = 180 Вт, I = 6 А. Найдите сопротивление.",146:"Найдите длину диагонали d₁.",166:"C = 10⁻⁴ Ф, U = 12 В. Найдите энергию."},
  14:{
   1:"В первом ряду 25 мест, в каждом следующем на 3 больше. Сколько мест в 8-м ряду?",
   13:"11 рядов, в первом 16 мест, далее по 3 места добавляется. Сколько мест всего?",
   25:"В 5-м ряду 27 мест, в 8-м — 36. Прибавка постоянная. Сколько мест в 14-м ряду?",
   37:"Поезд за 1-ю секунду прошёл 0,6 м, далее на 0,1 м больше. Найдите путь за 7 с.",
   59:"Машина за 1-ю секунду торможения проехала 30 м, далее на 4 м меньше. Найдите путь за 5 с.",
   67:"При торможении машина проезжает 20 м за 1-ю секунду, далее на 4 м меньше. Найдите путь до остановки.",
   79:"Начальная температура −7 °C, каждую минуту падает на 6 °C. Найдите температуру через 4 мин.",
   91:"Камень пролетает 6 м за 1-ю секунду, далее на 10 м больше. Найдите путь за 5 с.",
   92:"Масса колонии 18 мг, каждые 20 мин утраивается. Найдите массу через 60 мин.",
   103:"Первый отскок мяча — 3,6 м, каждый следующий втрое ниже. Когда высота станет меньше 15 см?",
   114:"Масса изотопа 640 мг, каждые 7 мин уменьшается вдвое. Найдите массу через 42 мин."
  },
  21:{
   1:"Лодка прошла 297 км против течения и обратно на 3 ч быстрее. Течение 2 км/ч. Найдите скорость лодки.",
   12:"Баржа: 32 км по течению и 24 км против за 4 ч. Течение 5 км/ч. Найдите собственную скорость.",
   22:"Плот и лодка движутся между пристанями в 60 км друг от друга. Лодка вышла на час позже, дошла до второй пристани и вернулась, когда плот прошёл 30 км. Найдите скорость лодки при течении 5 км/ч.",
   31:"Теплоход прошёл 140 км по течению и обратно. Скорость 15 км/ч, стоянка 11 ч, всего 32 ч. Найдите скорость течения.",
   41:"Велосипедист проехал 209 км и обратно. На обратном пути скорость на 8 км/ч выше, остановка 8 ч, время одинаковое. Найдите обратную скорость.",
   51:"Два велосипедиста едут навстречу из городов в 286 км друг от друга со скоростями 10 и 30 км/ч. Первый остановился на 28 мин. На каком расстоянии от города второго они встретятся?",
   61:"Два автомобиля проехали 600 км. Первый быстрее на 20 км/ч и приехал на час раньше. Найдите его скорость.",
   70:"Один автомобиль едет с постоянной скоростью. Второй первую половину пути едет 78 км/ч, вторую — на 7 км/ч быстрее первого. Приехали одновременно. Найдите скорость первого.",
   80:"Два бегуна стартовали вместе. Через час первому до конца круга осталось 4 км, второй закончил его 20 мин назад. Первый медленнее на 11 км/ч. Найдите скорость первого.",
   89:"350 км со скоростью 70 км/ч, 105 км — 35 км/ч, 160 км — 80 км/ч. Найдите среднюю скорость.",
   99:"Первую половину пути автомобиль ехал 84 км/ч, вторую — 108 км/ч. Найдите среднюю скорость.",
   109:"Поезд едет 93 км/ч, пешеход в том же направлении идёт 3 км/ч. Поезд проходит мимо него за 24 с. Найдите длину поезда.",
   129:"10 и 16 кг растворов: при смешивании концентрация 55%, при равных массах — 61%. Найдите массу кислоты в первом растворе.",
   139:"Свежие фрукты содержат 86% воды, сухие — 23%. Сколько сухих фруктов выйдет из 341 кг свежих?",
   159:"Первый рабочий делает на 5 деталей в час больше, заказ 180 деталей выполняет на 3 ч быстрее. Найдите его производительность.",
   169:"Первая труба пропускает на 15 л/мин меньше второй. Вторая заполняет 100 л на 6 мин быстрее. Найдите её производительность."
  }
 };
 function sample(p,item,host){
  try{
   const q=banks[p.n]().find(q=>q.group===item.value);if(!q)return false;
   const box=el("div","practice-topic-example"),n=p.n;
   const math=(tokens,renderer=renderMath8)=>{if(tokens?.length){const wrap=el("div","practice-topic-formula");wrap.append(renderer(tokens));box.append(wrap);}};
   const words=t=>{if(t)box.append(el("p","practice-topic-example-text",t));};
   const img=(src,alt,kind)=>{if(!src)return;const picture=el("img","practice-topic-example-image "+kind);picture.src=src;picture.alt=alt;picture.loading="lazy";picture.decoding="async";box.append(picture);};
   if(n===6)math(q.tokens,mathRow);
   else if(n===7){
    if(q.images?.length){words(q.prompt);for(const image of q.images)img(IMG7[image],"Координатная прямая","numberline");}
    if(q.g===14)words(q.question.join(" "));else math(q.question,mathRow7);
    if(q.g===3){const opts=el("div","practice-topic-choice-preview");for(const v of Object.values(q.options))opts.append(mathRow7(v));box.append(opts);}
   }
   else if(n===8)math(split8(q.tokens).expr);
   else if(n===9)math(q.tokens);
   else if(n===10){
    if(q.image){const line=el("p","practice-topic-example-text","Найдите вероятность события ");if(q.event)line.append(renderEvent10(q.event));box.append(line);img(IMG10[q.image],"Схема вероятностей","probability");}
    else words(shortExamples[10][q.id]||q.text);
   }
   else if(n===11){words(q.id<=26?"Сопоставьте графики со знаками k и b.":q.id>=77?"Сопоставьте графики со знаками a и c.":"Сопоставьте графики с формулами.");img(IMG11[q.image],"Графики функций","graphs");}
   else if(n===12){math(q.formula);words(shortExamples[12][q.id]||q.question);if(q.condition)math(q.condition);}
   else if(n===13){
    if(q.image){words("Какому неравенству соответствует промежуток?");img(IMG13[q.image],"Выделенный промежуток","numberline");}
    else math(q.tokens,renderMath13);
    if(q.options?.some(o=>o.image)&&!q.image){const pic=q.options.find(o=>o.image);words("Один из вариантов ответа:");img(IMG13[pic.image],"Один из вариантов на числовой прямой","numberline optionline");}
   }
   else if(n===14||n===21)words(shortExamples[n][q.id]||q.text);
   else if(n===20){if(q.kind==="number"){const i=q.tokens.findIndex(t=>typeof t==="string"&&t.includes("если"));if(i>0){math(q.tokens.slice(0,i));words("При условии");math(q.tokens.slice(i+1));}else math(q.tokens,renderMath13);}else math(q.tokens,renderMath13);}
   if(!box.childElementCount)return false;host.append(box);return true;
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
  topicList.replaceChildren();const solved=window.OGEPracticeMastery?.solved(),all=options(p),q=topicSearch.value.trim().toLocaleLowerCase("ru");
  const ordered=themeGroups(p,all.filter(o=>o.value)).flatMap(g=>g[1]),numbers=new Map(ordered.map((o,i)=>[o.value,i+1]));
  const filtered=all.filter(o=>!q||o.name.toLocaleLowerCase("ru").includes(q)||q===String(numbers.get(o.value)));
  const n=ordered.length,ending=n%10===1&&n%100!==11?"тема":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"темы":"тем";
  topicSummary.textContent=n+" "+ending+" · "+plural(all.find(o=>!o.value)?.count||ordered.reduce((sum,o)=>sum+o.count,0));topicSummary.hidden=false;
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
    const card=el("div","practice-topic-card"),b=el("button","practice-topic-select"),heading=el("span","practice-topic-card-heading"),number=el("span","practice-topic-number",String(numbers.get(item.value))),body=el("div","practice-topic-card-body");
    b.type="button";b.dataset.value=item.value;heading.append(number,el("strong","",item.name),el("span","practice-topic-chevron","→"));b.append(heading,body);
    b.onclick=()=>enterTopic(p,item);card.append(b);
    const hasExample=sample(p,item,body);addTopicProgress(body,p,item,solved);
    if(!hasExample){const ex=el("button","practice-topic-example-link","Пример");ex.type="button";ex.setAttribute("aria-label","Пример: "+item.name);ex.onclick=()=>{openPicker(p);showExample(p,item,ex);};card.append(ex);}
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
  topicSearch.value="";topicSearch.hidden=true;topicSummary.hidden=true;topicList.replaceChildren();topicStatus.textContent="Загружаем темы…";topicStatus.hidden=false;topicScreen.hidden=false;$("practiceView").classList.add("practice-topic-picking");
  window.scrollTo({top:0,behavior:"instant"});
  try{await loadSection(n);if(ticket!==topicTicket||$("practiceView").hidden)return;topicStatus.hidden=true;renderTopics();}
  catch{if(ticket===topicTicket)topicStatus.textContent="Не удалось загрузить темы. Вернись к списку и попробуй снова.";}
 }
 async function enterTopic(p,item){
  if(topicPanel!==p)return;
  const was=topicFromExercise;
  topicTransition=true;
  try{
  closeTopics(false);
  if(was&&p.type.value===item.value){p.workspace.scrollIntoView({block:"start",behavior:"instant"});return;}
  if(p.type.value!==item.value)setType(p,item);
  else if(p.workspace.hidden)window["makeSequence"+p.n]?.();
  await selectTask(p.n);
  }finally{topicTransition=false;window.dispatchEvent(new Event("oge-topic-settled"));}
 }
 window.OGEPracticeTopicNavigation={snapshot:()=>topicPanel&&!topicScreen.hidden?{number:topicPanel.n}:null,open:openTopics,close:closeTopics,pending:()=>topicTransition};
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
   const progressWrap=el("div","practice-workspace-progress"),progressTrack=el("span","practice-topic-progress-track"),progressFill=el("span","practice-topic-progress-fill");
   progressTrack.setAttribute("role","progressbar");progressTrack.setAttribute("aria-label","Прогресс текущей темы");progressTrack.hidden=true;progressTrack.append(progressFill);progressWrap.append(count,progressTrack);
   first.replaceChildren();meta.append(sub,name);first.append(meta,progressWrap);
   choice.replaceChildren(el("span","","Сменить тему"),el("span",""," →"));choice.removeAttribute("aria-haspopup");choice.setAttribute("aria-label","Сменить тему");
   choice.onclick=()=>openTopics(n,true);
   shuffle.type="checkbox";shuffle.setAttribute("aria-label","Решать вперемешку");shuffleLabel.append(shuffle,el("span","","Вперемешку"));shuffle.onchange=()=>{mode.value=shuffle.checked?"random":"order";mode.dispatchEvent(new Event("change",{bubbles:true}));sync(p);};
   second.replaceChildren(choice,shuffleLabel);second.className="practice-theme-actions";
   Object.assign(p,{quick:true,shuffle,progressWrap,progressTrack,progressFill});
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

