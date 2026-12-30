"use strict";
(()=>{
 const ns="http://www.w3.org/2000/svg";
 const axes='<path d="M7 48H57M32 58V7M53 45l4 3-4 3M29 11l3-4 3 4" opacity=".62"/>';
 const grid='<path d="M8 8H56V56H8zM20 8v48M32 8v48M44 8v48M8 20h48M8 32h48M8 44h48" opacity=".32" stroke-width="1"/>';
 const tri='<path class="art-fill" d="M8 53L32 11 56 53Z"/><path d="M17 53a9 9 0 0 0-4.47-7.75M27.5 18.8a9 9 0 0 0 9 0"/>';
 const circle='<circle class="art-fill" cx="32" cy="32" r="23"/><path d="M32 32L55 32M16 15L48 49"/><circle cx="32" cy="32" r="2" fill="currentColor" stroke="none"/>';
 const art={
  6:'<path d="M8 32h17M40 32h16"/><text class="art-math" x="16.5" y="21" font-size="16">3</text><text class="art-math" x="16.5" y="44" font-size="16">4</text><text class="art-math" x="48" y="21" font-size="16">1</text><text class="art-math" x="48" y="44" font-size="16">2</text><path d="M29 32h7M32.5 28.5v7" stroke-width="1.5"/>',
  7:'<path d="M6 32H58M54 28l4 4-4 4M14 28v8M26 28v8M38 28v8M50 28v8"/><circle cx="38" cy="32" r="3" fill="currentColor"/><text class="art-text" x="14" y="47" font-size="9">−1</text><text class="art-text" x="26" y="47" font-size="9">0</text><text class="art-text" x="38" y="47" font-size="9">1</text><text class="art-text" x="50" y="47" font-size="9">2</text>',
  8:'<text class="art-math" x="32" y="32" font-size="22">a² + b²</text><path d="M13 44H51" opacity=".35"/>',
  9:'<text class="art-math" x="32" y="25" font-size="21">2x = 8</text><path d="M14 36H50" opacity=".35"/><text class="art-math" x="32" y="46" font-size="17">x = 4</text>',
  10:'<rect class="art-fill" x="12" y="12" width="40" height="40" rx="6"/><g fill="currentColor" stroke="none"><circle cx="21" cy="21" r="2.8"/><circle cx="43" cy="21" r="2.8"/><circle cx="32" cy="32" r="2.8"/><circle cx="21" cy="43" r="2.8"/><circle cx="43" cy="43" r="2.8"/></g>',
  11:axes+'<path d="M12 11Q32 85 52 11" stroke-width="2.2"/>',
  12:'<text class="art-math" x="32" y="17" font-size="20">S =</text><text class="art-math" x="32" y="34" font-size="19">a · b</text><path d="M14 43H50"/><text class="art-math" x="32" y="54" font-size="15">2</text>',
  13:'<path d="M8 42H56M14 38v8M26 38v8M38 38v8M50 38v8M52 38l4 4-4 4" opacity=".62"/><path d="M26 42H56" stroke-width="2.8"/><circle cx="26" cy="42" r="3.5" fill="var(--white)"/><text class="art-math" x="32" y="19" font-size="19">x &gt; 0</text>',
  14:'<path d="M8 51H56M11 54V11" opacity=".62"/><rect class="art-fill" x="16" y="41" width="7" height="10"/><rect class="art-fill" x="27" y="31" width="7" height="20"/><rect class="art-fill" x="38" y="21" width="7" height="30"/><rect class="art-fill" x="49" y="11" width="7" height="40"/>',
  15:tri,
  16:circle,
  17:'<path class="art-fill" d="M15 14H49L58 50H6Z"/><path d="M15 14L58 50M49 14L6 50" opacity=".7"/>',
  18:grid+'<path class="art-fill" d="M20 44V20L44 44Z"/><path d="M20 38h6v6" stroke-width="1.3"/>',
  19:'<path d="M9 49H55M32 49V12M13 49a19 19 0 0 1 19-19" /><path d="M32 41h8v8"/><text class="art-text" x="44" y="23" font-size="13">90°</text>',
  20:'<path d="M15 12c-5 0-5 5-5 9v5c0 3-2 5-5 6 3 1 5 3 5 6v5c0 4 0 9 5 9"/><text class="art-math" x="36" y="21" font-size="15">x + y = 5</text><text class="art-math" x="36" y="43" font-size="15">x − y = 1</text>',
  21:'<rect class="art-fill" x="10" y="11" width="44" height="43" rx="3"/><path d="M17 20H47M17 27H43M17 34H35M17 43h10" opacity=".7"/><text class="art-math" x="44" y="45" font-size="17">?</text>',
  22:axes+'<path d="M14 10L50 54M10 22Q32 74 54 22" stroke-width="1.8"/>',
  23:'<path class="art-fill" d="M10 53L10 11L54 53Z"/><path d="M10 44h9v9M10 53L32 32" stroke-width="1.5"/><path d="M30 51v4M8 30h4" stroke-width="1.5"/>',
  24:'<path class="art-fill" d="M8 49L32 12 56 49Z"/><path d="M32 12V49M18 28l5 3M41 31l5-3" stroke-width="1.5"/><path d="M43 13l4 4 8-8" stroke-width="2.1"/>',
  25:'<circle class="art-fill" cx="32" cy="32" r="24"/><path d="M32 8L12.8 46.4H51.2ZM32 8V56M12.8 46.4L51.2 46.4"/><circle cx="32" cy="32" r="2" fill="currentColor" stroke="none"/>'
 };
 const practical={
  "План участка":'<rect class="art-fill" x="9" y="9" width="46" height="46" rx="2"/><path d="M9 39H55M36 9V39M10 46H55" opacity=".8"/><path d="M15 17H30V31H15Z"/><rect x="41" y="15" width="8" height="12"/><path d="M18 22h9M23 17v14" opacity=".6"/>',
  "Квартиры":'<rect class="art-fill" x="9" y="10" width="46" height="44" rx="1"/><path d="M32 10V32M9 32H23M29 32H55M42 32V54M32 32V40M32 46V54"/><path d="M15 17h11v9H15ZM39 17h9v9h-9Z" opacity=".7"/>',
  "Деревни с клетками":grid+'<path d="M8 44H20V20H44V8M20 44L44 20" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="8" cy="44" r="2.8"/><circle cx="20" cy="44" r="2.8"/><circle cx="44" cy="20" r="2.8"/><circle cx="44" cy="8" r="2.8"/></g>',
  "Деревни без клеток":'<path d="M9 48H53V12M9 48L30 12H53M30 12L53 48" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="9" cy="48" r="3"/><circle cx="30" cy="12" r="3"/><circle cx="53" cy="12" r="3"/><circle cx="53" cy="48" r="3"/></g>',
  "Тарифы":'<rect class="art-fill" x="17" y="6" width="30" height="52" rx="5"/><path d="M17 15H47M17 48H47M29 53h6"/><path d="M23 39v-7M29 39V27M35 39V22M41 39V18" stroke-width="2.3"/>',
  "Шины":'<circle class="art-fill" cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="4"/><path d="M32 17v11M32 36v11M17 32h11M36 32h11M16 16l5 5M48 16l-5 5M16 48l5-5M48 48l-5-5" stroke-width="1.5"/>',
  "Печи":'<rect class="art-fill" x="14" y="13" width="36" height="42" rx="3"/><path d="M23 13V6H41V13M14 24H50M21 32H43V48H21Z"/><path d="M32 44c-6-3-7-8-2-12 0 4 4 4 4 7 3-2 2-4 3-5 5 6 1 10-5 10Z" fill="none" stroke-width="1.4"/>',
  "Листы бумаги":'<path class="art-fill" d="M19 8H51V48H19Z"/><path class="art-fill" d="M13 16H45V56H13Z"/><path d="M13 36H45M29 16V56" stroke-dasharray="3 3" opacity=".65"/><text class="art-text" x="29" y="27" font-size="10">A4</text>'
 };
 function draw(card,body){
   if(!body||card.querySelector(".catalog-illustration"))return;
   const svg=document.createElementNS(ns,"svg");svg.setAttribute("class","catalog-illustration");svg.setAttribute("viewBox","0 0 64 64");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");
   const g=document.createElementNS(ns,"g");g.setAttribute("fill","none");g.setAttribute("stroke","currentColor");g.setAttribute("stroke-width","1.8");g.setAttribute("stroke-linecap","round");g.setAttribute("stroke-linejoin","round");g.innerHTML=body;
   svg.append(g);card.classList.add("catalog-illustrated");card.append(svg);
 }
 function refresh(){
   for(const c of document.querySelectorAll("#partOne button.task,#partTwo button.task"))draw(c,art[Number(c.querySelector(".num")?.textContent.replace(/\D/g,""))]);
   for(const c of document.querySelectorAll("#practicalPrototypeCards .prototype-card"))draw(c,practical[c.querySelector(".prototype-card-title")?.textContent.trim()]);
 }
 for(const id of ["partOne","partTwo","practicalPrototypeCards"]){const list=document.getElementById(id);if(list)new MutationObserver(refresh).observe(list,{childList:true});}
 refresh();
})();
