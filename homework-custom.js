"use strict";
(()=>{
 const E=(tag,cls="",txt)=>{const a=document.createElement(tag);a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
 const B=(txt,fn,cls="secondary")=>{const b=E("button",cls,txt);b.type="button";b.onclick=fn;return b;};
 const NS="http://www.w3.org/1998/Math/MathML",M=(tag,txt)=>{const n=document.createElementNS(NS,tag);if(txt!==undefined)n.textContent=txt;return n;};
 const sym={cdot:"·",times:"×",div:"÷",pm:"±",le:"≤",ge:"≥",ne:"≠",approx:"≈",pi:"π",infty:"∞",alpha:"α",beta:"β",gamma:"γ",theta:"θ",sin:"sin",cos:"cos",tan:"tan",log:"log",ln:"ln",circ:"°"};
 function formula(source){
  const math=M("math");math.setAttribute("display","block");let i=0;
  function seq(stop,depth=0){
   if(depth>32)throw Error("Слишком много вложенных выражений");
   const row=M("mrow");
   const group=()=>{while(source[i]===" ")i++;if(source[i]==="{"){i++;const part=seq(true,depth+1);return part.childNodes.length?part:M("mi","□");}if(i>=source.length)return M("mi","□");return atom();};
   function atom(){
    let c=source[i++];
    if(c==="{")return seq(true,depth+1);
    if(c==="\\"){
     const name=(source.slice(i).match(/^[a-zA-Z]+/)||[""])[0];i+=name.length;
     if(name==="frac"){const f=M("mfrac");f.append(group(),group());return f;}
     if(name==="sqrt"){const r=M("msqrt");r.append(group());return r;}
     if(name==="root"){const r=M("mroot"),index=group(),rad=group();r.append(rad,index);return r;}
     if(name==="text"){const t=group();return M("mtext",t.textContent);}
     if(sym[name])return M(/^[a-zA-Zα-ωπ]+$/.test(sym[name])?"mi":"mo",sym[name]);
     return M("mtext",name?"\\"+name:source[i++]||"\\");
    }
    if(/[0-9]/.test(c)){while(/[0-9.,]/.test(source[i]||""))c+=source[i++];return M("mn",c);}
    if(/[a-zA-Zа-яА-ЯёЁα-ω]/.test(c))return M("mi",c);
    return M("mo",c);
   }
   while(i<source.length){
    const c=source[i];if(c==="}"&&stop){i++;return row;}if(/\s/.test(c)){i++;continue;}
    if(c==="^"||c==="_"){i++;const base=row.lastChild||M("mi","□");if(base.parentNode===row)base.remove();const n=M(c==="^"?"msup":"msub");n.append(base,group());row.append(n);}
    else row.append(atom());
   }
   return row;
  }
  math.append(seq(false));return math;
 }
 function renderMath(box,source){
  box.replaceChildren();if(!source.trim())return;
  for(const line of source.split("\n").filter(l=>l.trim()))try{box.append(formula(line));}catch{box.append(E("div","hw-math-fallback",line));}
 }
 const tools=[["Дробь","\\frac{}{}",6],["Корень","\\sqrt{}",6],["Степень","^{}",2],["Индекс","_{}",2],["Корень n-й","\\root{}{}",6],["·","\\cdot ",6],["±","\\pm ",4],["≤","\\le ",4],["≥","\\ge ",4],["≠","\\ne ",4],["π","\\pi ",4],["∞","\\infty ",7],["°","\\circ ",6],["( )","()",1],["| |","||",1]];
 const cards=[];
 let onChange=()=>{};
 function insert(input,template,offset){
  const a=input.selectionStart,b=input.selectionEnd,sel=input.value.slice(a,b);
  if(sel&&template.startsWith("\\frac")){template="\\frac{"+sel+"}{}";offset=template.length-1;}
  else if(sel&&template.startsWith("\\sqrt")){template="\\sqrt{"+sel+"}";offset=template.length;}
  input.setRangeText(template,a,b,"end");input.focus();input.setSelectionRange(a+offset,a+offset);input.dispatchEvent(new Event("input",{bubbles:true}));
 }
 function label(txt,control){const l=E("label","hw-custom-label",txt);l.append(control);return l;}
 function field(tag,cls,placeholder,max){const x=E(tag,cls);x.placeholder=placeholder;x.maxLength=max;return x;}
 async function encode(file){
  if(!file.type.startsWith("image/")||file.size>30*1024*1024)throw Error("Выберите изображение до 30 МБ.");
  const url=URL.createObjectURL(file),img=new Image();
  try{
   img.src=url;await img.decode();let scale=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
   const cv=document.createElement("canvas"),ctx=cv.getContext("2d");let data="";
   for(let j=0;j<12;j++){
    cv.width=Math.max(1,Math.round(img.naturalWidth*scale));cv.height=Math.max(1,Math.round(img.naturalHeight*scale));ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0,cv.width,cv.height);data=cv.toDataURL("image/jpeg",j%3===0?.91:j%3===1?.79:.65);
    if(data.length<=420000)return data;
    if(j%3===2)scale*=.78;
   }
   throw Error("Скриншот слишком большой. Попробуйте обрезать его.");
  }finally{URL.revokeObjectURL(url);}
 }
 function add(initial=null,focus=true){
  if(cards.length>=30)return;
  const card=E("section","hw-custom-card"),head=E("div","hw-custom-head"),caption=E("strong","","Своё задание"),condition=field("textarea","hw-custom-condition","Например: Найдите значение выражения.",2000),math=field("textarea","hw-custom-formula","Введите выражение или используйте кнопки выше",3000);
  condition.rows=2;math.rows=3;math.spellcheck=false;
  const toolbar=E("div","hw-math-toolbar"),preview=E("div","hw-math-preview"),previewTitle=E("div","hw-custom-preview-title","Предпросмотр формулы");
  for(const [name,template,offset] of tools)toolbar.append(B(name,()=>insert(math,template,offset),"hw-math-button"));
  const file=E("input","hw-custom-file");file.type="file";file.accept="image/*";
  const drop=E("div","hw-custom-drop"),help=E("span","","Выберите изображение или вставьте скриншот (Ctrl+V)"),imgPreview=E("img","hw-custom-image"),imageStatus=E("span","hw-custom-image-status");
  imgPreview.alt="Скриншот задания";imgPreview.hidden=true;
  const item={card,condition,math,preview,image:"",pending:false,points:null,expected:null};cards.push(item);
  const changed=()=>{refreshSummary();onChange();};
  const removeImg=B("Удалить скриншот",()=>{item.image="";imgPreview.removeAttribute("src");imgPreview.hidden=true;removeImg.hidden=true;file.value="";imageStatus.textContent="";changed();});removeImg.hidden=true;
  async function load(fileObj){if(!fileObj||item.pending)return;item.pending=true;changed();imageStatus.textContent="Обрабатываем изображение…";
   try{item.image=await encode(fileObj);imgPreview.src=item.image;imgPreview.hidden=false;removeImg.hidden=false;imageStatus.textContent="Скриншот добавлен.";}catch(err){imageStatus.textContent=err.message||"Не удалось загрузить изображение.";}finally{item.pending=false;if(cards.includes(item))changed();}
  }
  file.onchange=()=>load(file.files[0]);drop.tabIndex=0;
  card.addEventListener("paste",ev=>{const f=[...ev.clipboardData.items].find(x=>x.type.startsWith("image/"))?.getAsFile();if(f){ev.preventDefault();load(f);}});
  drop.addEventListener("dragover",ev=>{ev.preventDefault();drop.classList.add("dragover");});
  drop.addEventListener("dragleave",()=>drop.classList.remove("dragover"));
  drop.addEventListener("drop",ev=>{ev.preventDefault();drop.classList.remove("dragover");load(ev.dataTransfer.files[0]);});
  drop.append(help,file,imgPreview,removeImg,imageStatus);
  const points=E("select","hw-custom-points");for(const v of [1,2]){const opt=E("option","",v+" "+(v===1?"балл":"балла"));opt.value=v;points.append(opt);}
  const expected=field("input","hw-custom-expected","Оставьте пустым для ручной проверки",80);item.points=points;item.expected=expected;
  const settings=E("div","hw-custom-settings");settings.append(label("Баллы за задание",points),label("Ответ для автопроверки (необязательно)",expected));
  const summary=E("div","hw-compact-custom-summary"),summaryText=E("span","hw-compact-meta"),summaryTitle=E("strong","hw-compact-title","Своё задание");summary.append(summaryTitle,summaryText);
  const toggle=B("✎",()=>setExpanded(!card.classList.contains("is-expanded")),"secondary hw-compact-pencil");
  const remove=B("×",()=>{cards.splice(cards.indexOf(item),1);card.remove();onChange();},"secondary hw-custom-remove hw-compact-remove");remove.setAttribute("aria-label","Удалить своё задание");remove.title="Удалить";
  const actions=E("div","hw-compact-row-actions");actions.append(toggle,remove);
  caption.textContent="Своё";caption.classList.add("hw-compact-num");
  const counter=E("span","hw-compact-count","1");head.append(caption,summary,counter,actions);
  function refreshSummary(){const text=condition.value.trim().replace(/\s+/g," ")||math.value.trim().replace(/\s+/g," ")||(item.image?"Задание со скриншотом":"Новое задание");summaryTitle.textContent=text;summaryTitle.title=text;summaryText.textContent=item.pending?"Обрабатываем скриншот…":[item.image?"Скриншот":null,Number(points.value)===2?"2 балла":"1 балл"].filter(Boolean).join(" · ");}
  function setExpanded(open){
   if(open)for(const other of document.querySelectorAll("#hwPlan > .hw-plan-row,#hwCustomPlan > .hw-custom-card"))if(other!==card)other.compactSetExpanded?.(false);
   card.classList.toggle("is-expanded",open);toggle.textContent=open?"✓":"✎";toggle.title=open?"Свернуть настройки":"Настроить своё задание";toggle.setAttribute("aria-label",toggle.title);toggle.setAttribute("aria-expanded",String(open));
   if(open)requestAnimationFrame(()=>{const list=card.closest("#hwCompactList");if(!list||!card.isConnected)return;const r=card.getBoundingClientRect(),l=list.getBoundingClientRect();if(r.top<l.top||r.height>l.height)list.scrollTop+=r.top-l.top-5;else if(r.bottom>l.bottom)list.scrollTop+=r.bottom-l.bottom+5;});
  }
  card.compactSetExpanded=setExpanded;
  card.append(head,label("Условие задания",condition),E("div","hw-custom-label","Математическое выражение"),toolbar,math,E("div","hw-custom-image-status","Заполняйте поля внутри фигурных скобок. Tab между пустыми полями дроби переводит курсор в знаменатель."),previewTitle,preview,drop,settings);
  math.oninput=()=>{renderMath(preview,math.value);changed();};
  math.addEventListener("keydown",ev=>{if(ev.key!=="Tab"||ev.shiftKey)return;const pos=math.selectionStart;if(math.value.slice(pos,pos+2)==="}{"){ev.preventDefault();math.setSelectionRange(pos+2,pos+2);}});condition.oninput=expected.oninput=points.onchange=changed;
  if(initial&&typeof initial==="object"){
   condition.value=typeof initial.prompt==="string"?initial.prompt.slice(0,2000):"";
   math.value=typeof initial.math==="string"?initial.math.slice(0,3000):"";
   expected.value=typeof initial.expected==="string"?initial.expected.slice(0,80):"";
   points.value=initial.points===2?"2":"1";
   if(typeof initial.image==="string"&&initial.image.length<=420000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(initial.image)){
    item.image=initial.image;imgPreview.src=item.image;imgPreview.hidden=false;removeImg.hidden=false;imageStatus.textContent="Скриншот восстановлен из черновика.";
   }
  }
  renderMath(preview,math.value);document.getElementById("hwCustomPlan").append(card);refreshSummary();setExpanded(focus);onChange();if(focus)condition.focus({preventScroll:true});
 }
 function collect(){return cards.map(c=>({prompt:c.condition.value.trim(),math:c.math.value.trim(),image:c.image,points:Number(c.points.value),expected:c.expected.value.trim()}));}
 function snapshot(){return cards.map(c=>({prompt:c.condition.value,math:c.math.value,image:c.image,points:Number(c.points.value),expected:c.expected.value}));}
 function restore(items){cards.splice(0);document.getElementById("hwCustomPlan").replaceChildren();for(const item of Array.isArray(items)?items.slice(0,30):[])add(item,false);onChange();}
 function validate(){if(cards.some(c=>c.pending))return "Дождитесь загрузки скриншота.";const tasks=collect();if(tasks.some(t=>!t.prompt&&!t.math&&!t.image))return "Заполните условие, формулу или прикрепите скриншот в каждом своём задании.";if(tasks.reduce((n,t)=>n+t.image.length,0)>2400000)return "Слишком много изображений в одной работе. Разделите её на две части.";return "";}
 async function draw(box,item,homeworkId,index,studentId,taskKey){
  if(item.prompt)box.append(E("div","hw-custom-prompt",item.prompt));
  if(item.math){const m=E("div","hw-custom-math-display");renderMath(m,item.math);box.append(m);}
  if(item.hasImage){const holder=E("div","hw-custom-image-holder","Загружаем скриншот…");box.append(holder);
   // Request the image only when this task is opened, not on every homework polling request.
   try{const d=await api("homework-image?id="+encodeURIComponent(homeworkId)+"&index="+index+(taskKey?"&key="+encodeURIComponent(taskKey):"")+(studentId?"&studentId="+encodeURIComponent(studentId):""));if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.image))throw Error("Invalid image");const img=E("img","hw-custom-image");img.alt="Условие задачи";img.src=d.image;holder.replaceChildren(img);}catch{holder.replaceChildren(E("span","","Не удалось загрузить скриншот."),B("Повторить",()=>{holder.remove();const only={hasImage:true};draw(box,only,homeworkId,index,studentId,taskKey);}));}
  }
 }
 window.OGECustomHomework={mount(fn){onChange=fn;document.getElementById("hwCustomAdd").onclick=()=>add();},count:()=>cards.length,pending:()=>cards.some(c=>c.pending),snapshot,restore,collect,validate,draw,renderMath};
})();
