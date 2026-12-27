"use strict";
const loadedSections=new Map([[6,Promise.resolve()],[8,Promise.resolve()]]);
const loadedScripts=new Map();
const dependency={2:[1],3:[1],4:[1],5:[1],20:[13]};
function loadTrainerScript(src){
  if(loadedScripts.has(src))return loadedScripts.get(src);
  const p=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=false;s.onload=()=>resolve();s.onerror=()=>{s.remove();reject(new Error('Не удалось загрузить '+src));};document.head.appendChild(s);});
  loadedScripts.set(src,p);p.catch(()=>{if(loadedScripts.get(src)===p)loadedScripts.delete(src);});return p;
}
function loadSection(n){
  if(loadedSections.has(n))return loadedSections.get(n);
  const p=(async()=>{for(const dep of dependency[n]||[])await loadSection(dep);await loadTrainerScript('data'+n+'.js');await loadTrainerScript('trainer'+n+'.js');if(typeof window['open'+n]!=='function')throw Error('Раздел не загрузился');})();
  loadedSections.set(n,p);p.catch(()=>{if(loadedSections.get(n)===p)loadedSections.delete(n);});return p;
}
const openLoadedSection=selectTask;let sectionRequest=0;
function lazyStatus(message){const s=$('lazyStatus');s.textContent=message||'';s.hidden=!message;}
selectTask=async function(n){
  if(!Number.isInteger(n)||n<1||n>25)return;
  const ticket=++sectionRequest;lazyStatus('Загружаем задание №'+n+'…');
  try{await loadSection(n);if(ticket!==sectionRequest||$('practiceView').hidden)return;const student=typeof signedIn!=='undefined'&&signedIn?.role==='student'?signedIn:null;if(student){const field=$('identity'+n);if(field){field.value=student.alias;field.readOnly=true;}}lazyStatus('');openLoadedSection(n);}catch{if(ticket===sectionRequest)lazyStatus('Не удалось загрузить №'+n+'. Проверьте соединение и нажмите на номер ещё раз.');}
};
for(const nav of ['practiceNav','progressNav','accountNav'])$(nav).addEventListener('click',()=>{sectionRequest++;lazyStatus('');});
const originalReportImport=$('reportImport')?.onchange;
if(originalReportImport)$('reportImport').onchange=async e=>{try{for(const f of [...e.target.files]){if(f.size>3000000)continue;let v;try{v=JSON.parse(await f.text());}catch{continue;}const match=/^oge-fipi(\d+)-report-v\d+$/.exec(String(v?.format));if(match&&+match[1]>=1&&+match[1]<=20)await loadSection(+match[1]);}await originalReportImport(e);}catch{lazyStatus('Не удалось загрузить раздел для проверки отчёта. Повторите импорт.');}};
