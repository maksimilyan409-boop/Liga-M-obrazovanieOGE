"use strict";
(()=>{
 const $=id=>document.getElementById(id);
 const iconPaths={book:'<path d="M12 7v14M3 4h3a6 6 0 0 1 6 3 6 6 0 0 1 6-3h3v14h-3a6 6 0 0 0-6 3 6 6 0 0 0-6-3H3z"/>',settings:'<path d="M4 7h2M12 7h8M4 17h8M18 17h2"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',chevron:'<path d="m6 9 6 6 6-6"/>',hint:'<path d="M9 18h6M10 22h4M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7l-1 1H9z"/>',solution:'<path d="m3 6 2 2 3-4m-5 9 2 2 3-4m-5 9 2 2 3-4M12 6h9M12 13h9M12 20h9"/>'};
 function icon(kind){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('practice-ui-icon');svg.innerHTML=iconPaths[kind];return svg;}
 function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
 function tool(kind,label,showLabel=true){const b=el('button','practice-ui-tool');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.append(icon(kind));if(showLabel)b.append(el('span','',label));return b;}
 function decorateHelp(w){for(const b of w.querySelectorAll('.task6-help-btn')){
  if(b.dataset.compactHelp)return;const solution=b.classList.contains('task6-help-primary');b.dataset.compactHelp=solution?'solution':'hint';
  const paint=()=>{const open=b.getAttribute('aria-expanded')==='true',label=solution?(open?'Скрыть решение':'Решение'):(open?'Скрыть подсказку':'Подсказка');if(b.textContent!==label||!b.querySelector('svg')){b.replaceChildren(icon(solution?'solution':'hint'),el('span','',label));}b.setAttribute('aria-label',label);};
  const mo=new MutationObserver(paint);mo.observe(b,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-expanded']});paint();
 }}
 for(let n=1;n<=25;n++){
  const w=$('fipi'+n+'Workspace'),main=w?.querySelector('.fipi-main'),panel=w?.querySelector('.practice-type-controls');if(!main||!panel)continue;
  const choice=panel.querySelector('.practice-type-choice'),name=panel.querySelector('.practice-type-choice-name'),count=panel.querySelector('.practice-type-choice-count'),progress=panel.querySelector('.practice-workspace-progress'),shuffle=panel.querySelector('.practice-theme-shuffle'),modes=panel.querySelector('.practice-mode-buttons');if(!choice||!name)continue;
  const theory=[...w.querySelectorAll('.practice-theory')],line=el('div','practice-ui-top'),tools=el('div','practice-ui-tools'),options=el('div','practice-ui-options');
  options.id='practiceUIOptions'+n;options.hidden=true;
  const theoryBtn=tool('book','Теория'),settings=tool('settings','Настройки тренировки',false);settings.setAttribute('aria-controls',options.id);settings.setAttribute('aria-expanded','false');
  const currentTheory=()=>theory.find(t=>!t.hidden);
  const syncTheory=()=>{const t=currentTheory();theoryBtn.hidden=!t;theoryBtn.setAttribute('aria-expanded',String(!!t?.open));if(t)theoryBtn.setAttribute('aria-controls',t.id);};
  theory.forEach((t,i)=>{t.id=t.id||'practiceUITheory'+n+'-'+i;t.classList.add('practice-ui-theory');new MutationObserver(syncTheory).observe(t,{attributes:true,attributeFilter:['hidden','open']});});
  theoryBtn.onclick=()=>{const t=currentTheory();if(!t)return;t.open=!t.open;if(t.open){options.hidden=true;settings.setAttribute('aria-expanded','false');}syncTheory();};
  settings.onclick=()=>{options.hidden=!options.hidden;settings.setAttribute('aria-expanded',String(!options.hidden));if(!options.hidden)for(const t of theory)t.open=false;};
  settings.addEventListener('keydown',e=>{if(e.key==='Escape'){options.hidden=true;settings.setAttribute('aria-expanded','false');}});
  if(shuffle)options.append(shuffle);else if(modes){options.append(el('span','practice-ui-option-label','Порядок заданий'),modes);}else settings.hidden=true;
  choice.replaceChildren(name,icon('chevron'));choice.setAttribute('aria-label','Сменить тему');tools.append(theoryBtn,settings);line.append(choice,tools);
  panel.replaceChildren(line);if(progress){
   const track=progress.querySelector('.practice-topic-progress-track'),percent=el('span','practice-ui-progress-percent');progress.append(percent);percent.setAttribute('aria-hidden','true');
   const paintPercent=()=>{const max=Number(track?.getAttribute('aria-valuemax')),value=Number(track?.getAttribute('aria-valuenow'));percent.hidden=!track||track.hidden||!max;percent.textContent=max?Math.round(100*value/max)+'%':'';};
   if(track)new MutationObserver(paintPercent).observe(track,{attributes:true,attributeFilter:['hidden','aria-valuemax','aria-valuenow']});paintPercent();panel.append(progress);
  }else if(count){const wrap=el('div','practice-ui-count');wrap.append(count);panel.append(wrap);}panel.append(options);
  // Keep the original controls, details, and events, only rearrange their position.
  main.prepend(panel,...theory);w.classList.add('practice-focus-ui');if(n<=5)w.classList.add('practice-focus-practical');syncTheory();
  const row=main.querySelector('.row6');if(row)row.classList.add('practice-ui-counter');
  decorateHelp(w);new MutationObserver(()=>decorateHelp(w)).observe(main,{childList:true,subtree:true});
  new MutationObserver(()=>{if(w.hidden){options.hidden=true;settings.setAttribute('aria-expanded','false');}}).observe(w,{attributes:true,attributeFilter:['hidden']});
 }
})();
