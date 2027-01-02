"use strict";
const practiceLiteSections=new Set([1,5,7,10,11,13,15,16,17,18]);
const ogePackPromises=new Map(),ogeOriginalPromises=new Map(),ogeImagePromises=new Map();
window.OGEReadPack=function(filename){
  if(!/^fast-bank-\d{2}\.json$/.test(filename))return Promise.reject(Error("Invalid pack"));
  if(!ogePackPromises.has(filename)){
    const p=fetch(filename==='fast-bank-57.json'?filename+'?v=20270102-grid18':filename,{cache:"force-cache"}).then(r=>{if(!r.ok)throw Error("Pack unavailable");return r.json();});
    ogePackPromises.set(filename,p);p.catch(()=>{if(ogePackPromises.get(filename)===p)ogePackPromises.delete(filename);});
  }
  return ogePackPromises.get(filename);
};
const ogeImagePrefix="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#oge-practice:";
function ogePracticeImageMap(n,files){
  return Object.fromEntries(Object.entries(files).map(([key,file])=>[key,ogeImagePrefix+n+":"+encodeURIComponent(key)+":"+file]));
}
function ogeOriginalImages(n){
  if(!ogeOriginalPromises.has(n)){
    const p=fetch("data"+n+".js"+(n===18?'?v=20270102-grid18':''),{cache:"force-cache"}).then(r=>{if(!r.ok)throw Error("Original unavailable");return r.text();}).then(src=>{
      const match=src.match(/(?:const IMG\d+\s*=\s*|Object\.assign\(IMG1,\s*)(\{[^}]*\})/);
      if(!match)throw Error("Original images unavailable");
      return JSON.parse(match[1]);
    });
    ogeOriginalPromises.set(n,p);p.catch(()=>{if(ogeOriginalPromises.get(n)===p)ogeOriginalPromises.delete(n);});
  }
  return ogeOriginalPromises.get(n);
}
function ogeImageData(token){
  if(!ogeImagePromises.has(token)){
    const [num,encoded,filename]=token.slice(ogeImagePrefix.length).split(":");
    const n=Number(num),key=decodeURIComponent(encoded);
    const p=(async()=>{
      try{const img=(await window.OGEReadPack(filename)).images[key];if(typeof img==="string"&&img.startsWith("data:image/"))return img;}catch{}
      let img;try{img=(await ogeOriginalImages(n))[key];}catch{}
      if(!img&&n===1)try{img=(await ogeOriginalImages(5))[key];}catch{}
      if(typeof img!=="string"||!img.startsWith("data:image/"))throw Error("Image unavailable");
      return img;
    })();
    ogeImagePromises.set(token,p);p.catch(()=>{if(ogeImagePromises.get(token)===p)ogeImagePromises.delete(token);});
  }
  return ogeImagePromises.get(token);
}
const ogeImageStates=new WeakMap();
function ogeHydrateImage(img,retry=false){
  const token=img.getAttribute("src")||"";
  if(!token.startsWith(ogeImagePrefix)){
    if(ogeImageStates.has(img)){ogeImageStates.delete(img);img.removeAttribute("data-oge-loading");img.removeAttribute("data-oge-failed");}
    return;
  }
  const previous=ogeImageStates.get(img);
  if(!retry&&previous?.token===token)return;
  const state={token};ogeImageStates.set(img,state);
  img.setAttribute("data-oge-loading","");
  img.removeAttribute("data-oge-failed");
  ogeImageData(token).then(src=>{
    if(ogeImageStates.get(img)===state&&img.getAttribute("src")===token){img.src=src;img.removeAttribute("data-oge-loading");}
  }).catch(()=>{
    if(ogeImageStates.get(img)===state&&img.getAttribute("src")===token){
      img.removeAttribute("data-oge-loading");img.setAttribute("data-oge-failed","");img.title="Не удалось загрузить рисунок. Нажмите, чтобы повторить.";
      img.addEventListener("click",()=>{if(img.getAttribute("src")===token)ogeHydrateImage(img,true);},{once:true});
    }
  });
}
new MutationObserver(records=>{
  for(const record of records){
    if(record.type==="attributes"){if(record.target.tagName==="IMG")ogeHydrateImage(record.target);continue;}
    for(const node of record.addedNodes){
      if(node.nodeType!==1)continue;
      if(node.tagName==="IMG")ogeHydrateImage(node);
      for(const img of node.querySelectorAll("img"))ogeHydrateImage(img);
    }
  }
}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});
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
  const p=(async()=>{for(const dep of dependency[n]||[])await loadSection(dep);if(practiceLiteSections.has(n)){try{await loadTrainerScript('practice-data'+n+'.js'+(n===18?'?v=20270102-grid18':''));}catch{await loadTrainerScript('data'+n+'.js'+(n===18?'?v=20270102-grid18':''));}}else await loadTrainerScript('data'+n+'.js'+(n===18?'?v=20270102-grid18':''));await loadTrainerScript('trainer'+n+'.js'+(n===7?'?v=20261229-root4':n===22?'?v=20270102-graph1':''));if(typeof window['open'+n]!=='function')throw Error('Раздел не загрузился');})();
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
