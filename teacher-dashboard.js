"use strict";
(()=>{
 const get=id=>document.getElementById(id),el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const makeButton=(label,cls="secondary")=>{const b=el("button",cls,label);b.type="button";return b;};
 const root=get("teacherPanel"),list=get("studentList"),details=get("studentDetails"),activity=root?.querySelector(".activity-panel"),notes=get("teacherLessonNotes");
 if(!root||!list||!details||!activity||!notes)return;
 const listHead=list.previousElementSibling,form=get("studentForm"),hint=form.nextElementSibling,issued=get("issuedCode"),oldHead=get("studentTitle").parentElement,nameForm=get("studentNameForm"),nameButton=get("editStudentName"),title=get("studentTitle");
 const layout=el("div","td-layout"),sidebar=el("aside","td-sidebar"),detail=el("section","td-detail"),head=el("div","td-sidebar-heading"),headTitle=el("h3","","Ученики"),count=el("span","td-count"),search=el("input","td-search"),searchEmpty=el("p","notes-empty","Ничего не найдено");
 headTitle.append(count);head.append(headTitle,get("refreshStudents"));
 search.type="search";search.placeholder="Имя или номер";search.setAttribute("aria-label","Найти ученика");searchEmpty.hidden=true;
 const add=el("details","td-add"),addTitle=el("summary","","＋ Добавить ученика");add.append(addTitle,form,hint,issued);
 sidebar.append(head,search,list,searchEmpty,add);
 const empty=el("div","td-empty"),emptyCopy=el("div");emptyCopy.append(el("strong","","Выберите ученика"),el("span","","Откроются результаты, занятия и материалы."));empty.append(emptyCopy);
 const body=el("div","td-body"),header=el("div","td-header"),back=makeButton("← Ученики","secondary td-mobile-back");
 title.setAttribute("aria-live","polite");header.append(back,title);
 const tabs=el("nav","td-tabs");tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","Разделы ученика");
 const paneHost=el("div","td-pane-host"),panes=new Map(),tabButtons=new Map();
 for(const [id,label] of [["notes","Конспекты"],["results","Результаты"],["time","Время занятий"],["history","История"],["settings","Настройки"]]){
  const b=makeButton(label,"td-tab");b.id="td-tab-"+id;b.setAttribute("role","tab");b.setAttribute("aria-controls","td-pane-"+id);b.onclick=()=>activate(id);
  const p=el("section","td-pane");p.id="td-pane-"+id;p.setAttribute("role","tabpanel");p.setAttribute("aria-labelledby",b.id);panes.set(id,p);tabButtons.set(id,b);tabs.append(b);paneHost.append(p);
 }
 const loading=el("p","notes-status","Загрузка данных ученика…");loading.hidden=true;body.append(header,tabs,loading,paneHost);
 detail.append(empty,body);layout.append(sidebar,detail);
 panes.get("results").append(details);panes.get("time").append(activity);panes.get("notes").append(notes);
 const settings=panes.get("settings"),nameCard=el("div","td-settings-card"),dangerCard=el("div","td-settings-card td-danger"),deleteSlot=el("div");
 nameCard.append(el("h3","","Имя ученика"),el("p","","Измените имя, которое отображается в вашем списке."),nameButton,nameForm);
 dangerCard.append(el("h3","","Удаление аккаунта"),el("p","","Удаляет результаты и конспекты, отключает код доступа. Это действие нельзя отменить."),deleteSlot);settings.append(nameCard,dangerCard);
 const history=panes.get("history"),toolbar=el("div","td-history-toolbar"),filterLabel=el("label","","Действие"),filter=el("select"),numberLabel=el("label","","Номер задания"),number=el("select"),historyList=el("div"),footer=el("div","td-history-footer"),prev=makeButton("← Назад"),next=makeButton("Далее →"),historyCount=el("span");
 for(const [v,t] of [["all","Все действия"],["correct","Верно"],["incorrect","Неверно"],["views","Просмотры"]]){const op=el("option","",t);op.value=v;filter.append(op);}
 {const op=el("option","","Все номера");op.value="";number.append(op);for(let n=1;n<=25;n++){const o=el("option","","№"+n);o.value=String(n);number.append(o);}}
 filterLabel.append(filter);numberLabel.append(number);toolbar.append(filterLabel,numberLabel);footer.append(prev,historyCount,next);history.append(toolbar,historyList,footer);
 listHead.remove();oldHead.remove();root.append(layout);
 let activeTab="notes",shown="",rawHistory=[],historyPage=0,lastData="",mobileDetail=history.state?.ogeScreenHistoryV1?.route?.kind==="teacher-student",loadingStudent=false;
 const mobile=()=>matchMedia("(max-width:900px)").matches;
 function notify(){window.dispatchEvent(new Event("oge-teacher-screen"));}
 function activate(id){
  if(!panes.has(id))return;activeTab=id;for(const [key,p] of panes){const yes=key===id;p.hidden=!yes;const b=tabButtons.get(key);b.setAttribute("aria-selected",String(yes));b.tabIndex=yes?0:-1;}
  if(id==="history")renderHistory();
 }
 tabs.addEventListener("keydown",event=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;const keys=[...tabButtons.keys()];let i=keys.indexOf(activeTab);if(event.key==="Home")i=0;else if(event.key==="End")i=keys.length-1;else i=(i+(event.key==="ArrowRight"?1:-1)+keys.length)%keys.length;event.preventDefault();activate(keys[i]);tabButtons.get(keys[i]).focus();});
 function filterList(){
  const q=search.value.trim().toLocaleLowerCase("ru"),rows=[...list.querySelectorAll(".cloud-student")];let matches=0;
  count.textContent=String(rows.length);
  for(const b of rows){const yes=!q||(b.dataset.search||"").toLocaleLowerCase("ru").includes(q);b.hidden=!yes;if(yes)matches++;b.setAttribute("aria-current",String(b.dataset.studentId===selectedStudentId));}
  searchEmpty.hidden=!q||matches>0;
 }
 function syncLayout(){
  const has=!!selectedStudentId&&signedIn?.role==="teacher";
  layout.classList.toggle("td-show-detail",!!(mobileDetail&&has));
  get("cloudView").classList.toggle("td-mobile-profile",!!(mobileDetail&&has));
  empty.hidden=has;body.hidden=!has;tabs.hidden=loadingStudent;loading.hidden=!loadingStudent;paneHost.hidden=loadingStudent;
  filterList();
 }
 function selectStart(id){
  if(!id)return;
  if(shown!==id){if(activeTab==="settings")activate("notes");shown="";loadingStudent=true;lastData="";title.textContent="Загрузка…";rawHistory=[];historyPage=0;filter.value="all";number.value="";deleteSlot.replaceChildren();}
  mobileDetail=true;syncLayout();notify();if(mobile())window.scrollTo({top:0,behavior:"instant"});
 }
 function showList(scroll=true){mobileDetail=false;syncLayout();notify();if(scroll)window.scrollTo({top:0,behavior:"instant"});}
 back.onclick=()=>showList();
 list.addEventListener("click",event=>{const b=event.target.closest(".cloud-student");if(!b)return;selectStart(b.dataset.studentId);});
 search.oninput=filterList;
 new MutationObserver(filterList).observe(list,{childList:true});
 new MutationObserver(()=>{if(!issued.hidden)add.open=true;}).observe(issued,{attributes:true,attributeFilter:["hidden"]});
 new MutationObserver(()=>{if(!selectedStudentId){shown="";mobileDetail=false;loadingStudent=false;lastData="";syncLayout();notify();}}).observe(details,{childList:true});
 function renderHistory(){
  const filtered=rawHistory.filter(r=>(!number.value||String(r.exam)===number.value)&&(filter.value==="all"||filter.value==="correct"&&r.kind==="attempt"&&!!r.correct||filter.value==="incorrect"&&r.kind==="attempt"&&!r.correct||filter.value==="views"&&r.kind!=="attempt"));
  const limit=10,pages=Math.max(1,Math.ceil(filtered.length/limit));historyPage=Math.min(historyPage,pages-1);historyList.replaceChildren();
  if(!filtered.length){historyList.append(el("p","notes-empty","Нет действий по выбранному фильтру."));}
  for(const r of filtered.slice(historyPage*limit,(historyPage+1)*limit)){
   const row=el("div","td-history-row"),label=r.kind==="attempt"?(r.correct?"Верно":"Неверно"):r.kind==="reveal"?"Ответ открыт":"Условие открыто",cls=r.kind==="attempt"?(r.correct?"good":"bad"):"view";
   row.append(el("strong","","№"+r.exam+" · задача "+String(r.task)),el("span","td-history-result "+cls,label),el("small","",new Date(r.stamp).toLocaleString("ru-RU")));historyList.append(row);
  }
  prev.disabled=historyPage===0;next.disabled=historyPage>=pages-1;historyCount.textContent=filtered.length?((historyPage*limit+1)+"–"+Math.min(filtered.length,(historyPage+1)*limit)+" из "+filtered.length):"0 действий";
 }
 filter.onchange=number.onchange=()=>{historyPage=0;renderHistory();};prev.onclick=()=>{if(historyPage>0){historyPage--;renderHistory();}};next.onclick=()=>{historyPage++;renderHistory();};
 const weakTopicNames={"1":"Практические задачи","2":"Практические задачи","3":"Практические задачи","4":"Практические задачи","5":"Практические задачи","6":"Числа и вычисления","7":"Координатная прямая","8":"Алгебраические выражения","9":"Уравнения","10":"Теория вероятностей","11":"Графики функций","12":"Формулы","13":"Неравенства и системы","14":"Последовательности и прогрессии","15":"Треугольники","16":"Окружности","17":"Четырёхугольники","18":"Геометрия на клетках","19":"Геометрические утверждения"},MIN_ATTEMPTS=3,WEAK_ACCURACY=.6;
 let weakExpanded=false;
 function weakTopics(stats,events,studentId){
  const tested=stats.filter(x=>Number.isInteger(x.exam)&&x.exam>=1&&x.exam<=19&&Number.isFinite(x.attempts)&&x.attempts>=MIN_ATTEMPTS&&Number.isFinite(x.right)&&x.right>=0&&x.right<=x.attempts);
  const weak=tested.filter(x=>x.right/x.attempts<WEAK_ACCURACY).sort((a,b)=>a.right/a.attempts-b.right/b.attempts||b.attempts-a.attempts||a.exam-b.exam);
  const section=el("section","td-weak"+(weak.length?" td-weak-found":"")),heading=el("div","td-weak-heading"),title=el("h3","","Темы, требующие повторения");
  heading.append(title);if(weak.length){heading.append(el("span","td-weak-count",String(weak.length)));}section.append(heading);
  if(!tested.length){section.append(el("p","td-weak-empty","Для оценки нужно не менее 3 попыток по номеру."));return section;}
  if(!weak.length){section.append(el("p","td-weak-empty","По номерам с достаточным количеством попыток слабых тем пока не выявлено."));return section;}
  section.append(el("p","td-weak-criterion","От 3 попыток · точность ниже 60%"));
  const list=el("div","td-weak-list"),more=makeButton("","td-weak-more");more.setAttribute("aria-controls","td-weak-list");list.id="td-weak-list";
  function display(){
   list.replaceChildren();
   for(const x of (weakExpanded?weak:weak.slice(0,3))){
    const row=el("div","td-weak-row"),subject=el("div","td-weak-subject"),score=el("div","td-weak-score"),pct=Math.round(x.right/x.attempts*100);
    subject.append(el("strong","","№"+x.exam+" · "+weakTopicNames[x.exam]));
    score.append(el("strong","td-weak-pct",pct+"%"),el("small","",x.right+" из "+x.attempts));
    row.append(subject,score);list.append(row);
   }
   more.textContent=weakExpanded?"Свернуть":"Показать ещё "+(weak.length-3);more.setAttribute("aria-expanded",String(weakExpanded));more.hidden=weak.length<=3;
  }
  more.onclick=()=>{weakExpanded=!weakExpanded;display();};section.append(list,more);display();
  const action=el("div","td-weak-homework"),copy=el("span","td-weak-criterion","До 12 заданий по трём самым слабым номерам"),create=makeButton("Составить ДЗ по слабым темам","primary td-weak-create"),feedback=el("p","notes-status");
  feedback.setAttribute("role","status");feedback.hidden=true;
  create.onclick=async()=>{
   if(selectedStudentId!==studentId||signedIn?.role!=="teacher"||create.disabled)return;
   create.disabled=true;feedback.hidden=true;
   try{if(!window.OGEHomeworkNavigation?.openWeakDraft)throw Error("Конструктор недоступен. Обновите страницу.");
    await window.OGEHomeworkNavigation.openWeakDraft(studentId,weak.slice(0,3).map(x=>x.exam),events);
   }catch(error){feedback.textContent=error.message||"Не удалось составить работу.";feedback.hidden=false;}
   finally{create.disabled=false;}
  };
  action.append(copy,create);section.append(action,feedback);return section;
 }
 function tidyResults(stats,events,studentId){
  const grid=details.querySelector(".cloud-grid");if(!grid)return;
  const summary=details.querySelector(".cloud-summary");
  if(summary){const label=summary.querySelector(".cloud-metric span");if(label)label.textContent="Попытки";summary.after(weakTopics(stats,events,studentId));}
  const boxes=[...grid.querySelectorAll(".cloud-number")];
  const second=el("div","cloud-grid"),group1=el("h3","","Первая часть"),group2=el("h3","","Вторая часть — просмотры"),legend=el("p","td-number-legend","Верно / попытки · — нет ответов");
  for(let i=0;i<boxes.length;i++){const n=i+1,s=stats.find(x=>x.exam===n),b=boxes[i];
   if(n<=19&&s?.attempts){b.classList.add(s.right===s.attempts?"td-correct":s.right===0?"td-incorrect":"td-partial");}
   if(n<=19&&!s?.attempts){const label=b.querySelector("span");if(label)label.textContent="—";b.title="Нет попыток";}
   if(n>19){const count=(s?.views||0)+(s?.reveals||0),label=b.querySelector("span");if(label)label.textContent=count?String(count):"—";b.title=count?"Просмотры: "+count:"Нет просмотров";if(count)b.classList.add("td-viewed");second.append(b);}
  }
  grid.before(group1,legend);grid.after(group2,second);
  const heading=[...details.children].find(e=>e.tagName==="H3"&&e.textContent==="Последние действия");
  if(heading){let x=heading;while(x){const next=x.nextElementSibling;if(x.matches("button.cloud-action")){deleteSlot.replaceChildren(x);}else x.remove();x=next;}}
 }
 const oldRender=renderStudentDetail;
 renderStudentDetail=function(d){
  oldRender(d);if(!d?.student||d.student.id!==selectedStudentId||signedIn?.role!=="teacher")return;
  const changed=shown!==d.student.id,newData=JSON.stringify(d);
  if(changed){historyPage=0;filter.value="all";number.value="";weakExpanded=false;}
  if(newData!==lastData||changed||details.querySelector(".cloud-history")){
   if(details.querySelector(".cloud-grid")&&[...details.children].some(e=>e.tagName==="H3"&&e.textContent==="Последние действия"))tidyResults(d.stats||[],Array.isArray(d.history)?d.history:[],d.student.id);
   rawHistory=Array.isArray(d.history)?d.history:[];renderHistory();lastData=newData;
  }
  shown=d.student.id;loadingStudent=false;syncLayout();
 };
 function roleState(){const yes=signedIn?.role==="teacher"&&!root.hidden;get("cloudView").classList.toggle("teacher-dashboard-view",yes);if(yes)get("accountTitle").textContent="Кабинет преподавателя";syncLayout();}
 const roleWatcher=new MutationObserver(roleState);roleWatcher.observe(root,{attributes:true,attributeFilter:["hidden"]});
 Promise.resolve(window.OGEAccountReady).then(roleState);
 window.OGETeacherDashboard={
  route:()=>signedIn?.role==="teacher"&&mobile()&&mobileDetail&&selectedStudentId?{kind:"teacher-student",student:selectedStudentId}:null,
  showList,
  openStudent:async id=>{if(signedIn?.role!=="teacher")return;const row=[...list.querySelectorAll(".cloud-student")].find(b=>b.dataset.studentId===id);if(!row)return;row.click();mobileDetail=true;syncLayout();}
 };
 activate(activeTab);roleState();
})();
