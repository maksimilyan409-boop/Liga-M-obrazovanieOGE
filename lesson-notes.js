"use strict";
(()=>{
 const $=id=>document.getElementById(id);
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const button=(label,cls="secondary")=>{const b=el("button",cls,label);b.type="button";return b;};
 const MAX=10*1024*1024,accountToken=()=>sessionStorage.getItem(cloudSessionKey);
 const teacher=()=>signedIn?.role==="teacher"&&signedIn.id===accountScope;
 const student=()=>signedIn?.role==="student"&&signedIn.id===accountScope;
 const roleOK=(p,id)=>p.teacher?teacher()&&selectedStudentId===id:student()&&signedIn.id===id;
 function url(action,id,note){const u=new URL(window.OGE_CLOUD_ENDPOINT);u.searchParams.set("action","notes-"+action);if(id)u.searchParams.set("id",id);if(note)u.searchParams.set("note",note);return u;}
 async function request(action,id,{method="GET",note,body,type,title,binary=false}={}){
  const token=accountToken();if(!token)throw Error("Войдите в личный кабинет.");
  const headers={Authorization:"Bearer "+token};if(type)headers["Content-Type"]=type;if(title)headers["X-Note-Title"]=encodeURIComponent(title);
  const r=await fetch(url(action,id,note),{method,headers,cache:"no-store",...(body!==undefined?{body}:{})});
  if(!r.ok){let msg;try{msg=(await r.json()).error;}catch{}const err=Error(msg||"Не удалось выполнить операцию.");err.status=r.status;throw err;}
  return binary?r.blob():r.json();
 }
 function makePanel(isTeacher){
  const panel=el("section","notes-panel"),head=el("div","notes-head"),copy=el("div"),title=el("h3","",isTeacher?"Конспекты ученика":"Мои конспекты"),summary=el("p","",""),refresh=button("Обновить"),status=el("p","notes-status"),list=el("div","notes-list");
  panel.id=isTeacher?"teacherLessonNotes":"studentLessonNotes";panel.hidden=true;status.setAttribute("role","status");copy.append(title,summary);head.append(copy,refresh);panel.append(head,status,list);
  const p={teacher:isTeacher,panel,summary,status,refresh,list,id:"",ticket:0,loaded:false,busy:false,rows:[]};
  refresh.onclick=()=>load(p,true);
  if(isTeacher){
   const form=el("form","notes-form"),fileLabel=el("label","","PDF-файл"),file=el("input"),titleLabel=el("label","","Название конспекта"),name=el("input"),help=el("p","","PDF до 10 МБ. Файл увидит только выбранный ученик."),submit=el("button","primary","Загрузить PDF");
   file.type="file";file.accept=".pdf,application/pdf";file.required=true;name.type="text";name.maxLength=100;name.required=true;name.placeholder="Например, Урок 3. Свойства степеней";submit.type="submit";fileLabel.append(file);titleLabel.append(name);form.append(fileLabel,titleLabel,help,submit);panel.append(form);
   p.form=form;p.file=file;p.name=name;p.submit=submit;
   file.onchange=()=>{const f=file.files[0];if(f)name.value=f.name.replace(/\.pdf$/i,"").slice(0,100);};
   form.onsubmit=e=>{e.preventDefault();upload(p);};
  }
  if(!isTeacher)studentControls(p);
  return p;
 }
 const tp=makePanel(true),sp=makePanel(false);$("studentDetails").before(tp.panel);$("studentPanel").prepend(sp.panel);
 function status(p,text,error=false){p.status.textContent=text;p.status.classList.toggle("error",error);}
 function size(n){return n>=1024*1024?(n/(1024*1024)).toLocaleString("ru-RU",{maximumFractionDigits:1})+" МБ":Math.max(1,Math.ceil(n/1024))+" КБ";}
 function plural(n){return n+" "+(n%10===1&&n%100!==11?"конспект":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"конспекта":"конспектов");}
 function date(raw){try{return new Date(raw).toLocaleDateString("ru-RU",{timeZone:"Europe/Kaliningrad"});}catch{return "";}}
 function studentControls(p){
  const tools=el("div","sd-note-tools"),search=el("input"),sort=el("select"),footer=el("div","sd-pager"),prev=button("← Назад"),next=button("Вперёд →"),info=el("span");
  search.type="search";search.placeholder="Найти конспект";search.setAttribute("aria-label","Поиск конспектов");sort.setAttribute("aria-label","Сортировка конспектов");
  for(const [v,t] of [["new","Сначала новые"],["old","Сначала старые"],["title","По названию"]]){const o=el("option","",t);o.value=v;sort.append(o);}
  info.setAttribute("aria-live","polite");tools.append(search,sort);footer.append(prev,info,next);p.list.before(tools);p.list.after(footer);
  p.controls={tools,search,sort,footer,prev,next,info,page:0};tools.hidden=footer.hidden=true;
  search.oninput=sort.onchange=()=>{p.controls.page=0;render(p);};prev.onclick=()=>{if(p.controls.page>0)p.controls.page--;render(p);};next.onclick=()=>{p.controls.page++;render(p);};
 }
 function render(p){
  p.list.replaceChildren();p.summary.textContent=plural(p.rows.length);
  let items=p.rows;
  if(!p.teacher){
   const c=p.controls;p.panel.dataset.noteCount=String(p.rows.length);c.tools.hidden=!p.rows.length;
   const q=c.search.value.trim().toLocaleLowerCase("ru");items=p.rows.filter(x=>String(x.title).toLocaleLowerCase("ru").includes(q));
   items.sort((a,b)=>c.sort.value==="title"?String(a.title).localeCompare(String(b.title),"ru",{numeric:true}):c.sort.value==="old"?new Date(a.created)-new Date(b.created):new Date(b.created)-new Date(a.created));
   const limit=8,pages=Math.max(1,Math.ceil(items.length/limit));c.page=Math.min(c.page,pages-1);c.footer.hidden=items.length<=limit;c.prev.disabled=c.page===0;c.next.disabled=c.page>=pages-1;c.info.textContent=(c.page*limit+1)+"–"+Math.min(items.length,(c.page+1)*limit)+" из "+items.length;
   if(p.rows.length&&!items.length){p.list.append(el("p","notes-empty","По запросу ничего не найдено."));return;}
   if(q)p.summary.textContent="Найдено "+items.length+" из "+p.rows.length;
   items=items.slice(c.page*limit,(c.page+1)*limit);
  }
  if(!p.rows.length){p.list.append(el("p","notes-empty",p.teacher?"Конспектов пока нет. Загрузите первый PDF.":"Преподаватель ещё не добавил конспекты."));return;}
  for(const item of items){
   const row=el("div","notes-row"),icon=el("span","notes-file-icon","PDF"),copy=el("div","notes-copy"),actions=el("div","notes-actions"),open=button("Открыть"),download=button("Скачать");
   if(!p.teacher){row.dataset.noteId=item.id;row.tabIndex=-1;}icon.setAttribute("aria-hidden","true");copy.append(el("strong","",item.title),el("small","",date(item.created)+" · "+size(item.size)));if(!item.state||item.state==="ready"){actions.append(open,download);}else{copy.append(el("small","",item.state==="deleting"?"Удаление не завершено. Повторите.":"Загрузка не завершена. Удалите и загрузите снова."));}
   open.onclick=()=>getFile(p,item,true);download.onclick=()=>getFile(p,item,false);
   if(p.teacher){const del=button("Удалить","secondary notes-delete");del.onclick=()=>remove(p,item);actions.append(del);}
   row.append(icon,copy,actions);p.list.append(row);
  }
 }
 function select(p,id){
  if(p.id===id){p.panel.hidden=!id;return;}
  p.ticket++;p.id=id;p.rows=[];p.loaded=false;p.busy=false;p.panel.hidden=!id;p.list.replaceChildren();p.summary.textContent="";status(p,"");p.refresh.disabled=false;
  if(!p.teacher){delete p.panel.dataset.noteCount;p.controls.page=0;p.controls.search.value="";p.controls.sort.value="new";p.controls.tools.hidden=true;p.controls.footer.hidden=true;}
  if(p.teacher){p.form.reset();p.submit.disabled=false;p.file.disabled=false;p.name.disabled=false;}
  if(id)load(p);
 }
 async function load(p,force=false){
  const id=p.id;if(!id||!roleOK(p,id)||p.busy&&!force)return;
  const mine=++p.ticket;p.refresh.disabled=true;status(p,"Загрузка конспектов…");
  try{
   const d=await request("list",id);if(mine!==p.ticket||!roleOK(p,id))return;p.rows=Array.isArray(d.notes)?d.notes:[];p.loaded=true;render(p);status(p,"");if(!p.teacher)document.dispatchEvent(new CustomEvent("oge-student-notes-loaded",{detail:{id,notes:p.rows}}));return true;
  }catch(e){if(mine!==p.ticket||!roleOK(p,id))return;status(p,e.status===404?"Сервер конспектов ещё не обновлён.":e.message,true);}
  finally{if(mine===p.ticket)p.refresh.disabled=false;}
 }
 function toggle(p,busy){p.busy=busy;p.refresh.disabled=busy;if(p.teacher){p.submit.disabled=busy;p.file.disabled=busy;p.name.disabled=busy;}}
 async function upload(p){
  const id=p.id,token=accountToken(),file=p.file.files[0],name=p.name.value.trim();
  if(p.busy||!teacher()||!roleOK(p,id)||!file||!name)return;
  if(!/\.pdf$/i.test(file.name)){status(p,"Выберите файл PDF.",true);return;}
  if(file.size>MAX){status(p,"Размер PDF не должен превышать 10 МБ.",true);return;}
  if(!file.size){status(p,"Файл пуст.",true);return;}
  const mine=++p.ticket;toggle(p,true);status(p,"Загружаем PDF…");
  try{
   await request("upload",id,{method:"POST",body:file,type:"application/pdf",title:name});
   if(mine!==p.ticket||!roleOK(p,id)||accountToken()!==token)return;
   p.form.reset();toggle(p,false);await load(p,true);
  }catch(e){if(mine===p.ticket&&roleOK(p,id)){status(p,e.message,true);toggle(p,false);}}
 }
 async function remove(p,item){
  const id=p.id;if(p.busy||!roleOK(p,id)||!p.teacher)return;
  if(!confirm("Удалить конспект «"+item.title+"»? Ученик больше не сможет его открыть."))return;
  const mine=++p.ticket;toggle(p,true);status(p,"Удаляем конспект…");
  try{await request("delete",id,{method:"POST",type:"application/json",body:JSON.stringify({note:item.id})});if(mine!==p.ticket||!roleOK(p,id))return;toggle(p,false);await load(p,true);}
  catch(e){if(mine===p.ticket&&roleOK(p,id)){status(p,e.message,true);toggle(p,false);}}
 }
 async function getFile(p,item,preview){
  const id=p.id,token=accountToken();if(!roleOK(p,id))return;
  // Open immediately in a user gesture, so browser popup blockers won't reject it after fetch.
  let tab=null;if(preview){tab=window.open("about:blank","_blank");if(tab){try{tab.opener=null;tab.document.title="Загрузка конспекта…";}catch{}}}
  status(p,"Загрузка PDF…");
  try{
   const blob=await request("download",id,{note:item.id,binary:true});
   if(!roleOK(p,id)||accountToken()!==token){tab?.close();return;}
   const link=URL.createObjectURL(new Blob([blob],{type:"application/pdf"}));
   if(tab&&!tab.closed){tab.location.replace(link);setTimeout(()=>URL.revokeObjectURL(link),600000);}
   else{const a=el("a");a.href=link;a.download=item.title.replace(/[\\/:*?"<>|]/g,"_")+".pdf";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(link),60000);}
   status(p,"");if(!p.teacher)document.dispatchEvent(new CustomEvent("oge-student-note-opened",{detail:{id,noteId:item.id}}));
  }catch(e){tab?.close();if(roleOK(p,id))status(p,e.message,true);}
 }
 const oldDetail=renderStudentDetail;renderStudentDetail=function(d){oldDetail(d);if(teacher()&&d?.student?.id===selectedStudentId)select(tp,d.student.id);};
 $("studentList").addEventListener("click",()=>{if(tp.id!==selectedStudentId)select(tp,"");});
 new MutationObserver(()=>{if(!selectedStudentId||!teacher())select(tp,"");}).observe($("studentDetails"),{childList:true});
 let studentShown=false;
 function accountVisibility(){
  const show=student()&&!$("cloudView").hidden&&!$("studentPanel").hidden;
  if(show&&!studentShown){if(sp.id===signedIn.id)load(sp,true);else select(sp,signedIn.id);}
  if(!student())select(sp,"");studentShown=show;
  if(!teacher())select(tp,"");
 }
 const watcher=new MutationObserver(accountVisibility);for(const id of ["cloudView","studentPanel","teacherPanel"])watcher.observe($(id),{attributes:true,attributeFilter:["hidden"]});
 window.OGELessonNotes={
  reveal:async noteId=>{
   if(!student())return false;const id=signedIn.id;
   if(sp.id!==id)select(sp,id);
   const ok=await load(sp,true);
   if(!ok||!roleOK(sp,id))return false;
   const ordered=sp.rows.slice().sort((a,b)=>new Date(b.created)-new Date(a.created)),idx=ordered.findIndex(x=>x.id===noteId);
   if(idx<0)return false;const c=sp.controls;c.search.value="";c.sort.value="new";c.page=Math.floor(idx/8);render(sp);
   const row=[...sp.list.children].find(r=>r.dataset.noteId===noteId);if(!row)return false;
   row.classList.add("sd-note-highlight");row.focus({preventScroll:true});row.scrollIntoView({block:"center",behavior:"smooth"});return true;
  }
 };
 Promise.resolve(window.OGEAccountReady).then(accountVisibility);
})();
