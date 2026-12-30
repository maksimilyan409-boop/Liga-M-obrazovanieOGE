(function () {
  "use strict";
  const trigger = document.getElementById("examReference");
  if (!trigger) return;
  const style = document.createElement("style");
  style.textContent = `
    #examView .exam-nav-head>div{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:4px 10px}
    #examReference{display:inline-flex;align-items:center;gap:5px}
    #examReference svg{width:15px;height:15px;flex-shrink:0}
    #examReferenceDialog{position:fixed;inset:0 0 0 auto;margin:0;width:min(540px,100%);height:100%;height:100dvh;max-width:100%;max-height:100%;border:0;border-left:1px solid var(--line);border-radius:0;background:var(--white);color:var(--ink);padding:0;box-sizing:border-box;box-shadow:-12px 0 40px #24242422;overflow:hidden}
    #examReferenceDialog[open]{display:flex;flex-direction:column}
    #examReferenceDialog::backdrop{background:#24242466}
    #examReferenceDialog .reference-header{padding:18px 20px 12px;border-bottom:1px solid var(--line);flex:none}
    #examReferenceDialog .reference-title{display:flex;justify-content:space-between;align-items:center;gap:12px}
    #examReferenceDialog .reference-title h2{font-size:20px;margin:0;line-height:1.25}
    #examReferenceDialog .reference-close{min-width:36px;width:36px;height:36px;padding:0;font-size:23px;line-height:1}
    #examReferenceDialog .reference-source{margin:4px 0 14px;font-size:12px;color:var(--muted)}
    #examReferenceDialog .reference-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
    #examReferenceDialog .reference-tabs button{font-size:13px;font-weight:600;min-height:37px;padding:5px 8px;border:1px solid var(--line);background:var(--white);color:var(--ink);border-radius:7px;white-space:nowrap}
    #examReferenceDialog .reference-tabs button[aria-selected="true"]{background:#424242;color:#fff;border-color:#424242}
    #examReferenceDialog .reference-scroll{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:4px 20px 22px}
    #examReferenceDialog .reference-section{padding:14px 0;border-bottom:1px solid var(--line)}
    #examReferenceDialog .reference-section:last-child{border-bottom:0}
    #examReferenceDialog h3{margin:0 0 9px;font-size:15px;line-height:1.3}
    #examReferenceDialog .reference-note{font-size:13px;line-height:1.5;margin:6px 0;color:var(--muted)}
    #examReferenceDialog .reference-formula{display:flex;justify-content:safe center;align-items:center;min-height:34px;padding:5px 0;overflow-x:auto;font:20px/1.45 "Cambria Math", "Times New Roman",serif;white-space:nowrap}
    #examReferenceDialog .reference-formula sup,#examReferenceDialog .reference-formula sub{font-size:.7em}
    #examReferenceDialog .reference-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.13;margin:0 3px}
    #examReferenceDialog .reference-frac>span:first-child{border-bottom:1px solid currentColor;padding:0 5px 2px}
    #examReferenceDialog .reference-frac>span:last-child{padding:2px 5px 0}
    #examReferenceDialog .reference-root{display:inline-block;border-top:1px solid currentColor;margin-left:-1px;padding:0 1px}
    #examReferenceDialog .reference-diagram{display:block;width:100%;max-width:210px;height:auto;margin:8px auto;color:var(--ink)}
    #examReferenceDialog .reference-tables{overflow-x:auto;max-width:100%;overscroll-behavior-x:contain}
    #examReferenceDialog table{border-collapse:collapse;width:100%;font-size:12px;min-width:400px}
    #examReferenceDialog td,#examReferenceDialog th{text-align:center;border:1px solid var(--line);padding:6px 4px;white-space:nowrap}
    #examReferenceDialog th{background:var(--bg);font-weight:700}
    #examReferenceDialog .reference-formula *{flex-shrink:0}
    @media(max-width:600px){
      #examView .exam-nav-head{align-items:flex-start}
      #examView .exam-nav-head>div{gap:0 5px}
      #examView #examReference{font-size:11px;gap:3px}
      #examReference svg{width:12px;height:12px}
      #examReferenceDialog{inset:auto 0 0;margin:0;width:100%;height:90%;height:90dvh;border-left:0;border-top:1px solid var(--line);border-radius:16px 16px 0 0}
      #examReferenceDialog .reference-header{padding:12px 13px 10px}
      #examReferenceDialog .reference-title h2{font-size:18px}
      #examReferenceDialog .reference-scroll{padding:0 13px 18px}
      #examReferenceDialog .reference-formula{font-size:18px}
    }
  `;
  document.head.append(style);

  const frac = (a,b) => '<span class="reference-frac"><span>'+a+'</span><span>'+b+'</span></span>';
  const root = a => '√<span class="reference-root">'+a+'</span>';
  const f = s => '<div class="reference-formula"><span>'+s+'</span></div>';
  const note = s => '<p class="reference-note">'+s+'</p>';
  const block = (title,html) => '<section class="reference-section"><h3>'+title+'</h3>'+html+'</section>';
  const svg = (label, shapes, labels) => '<svg class="reference-diagram" role="img" aria-label="'+label+'" viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none">'+shapes+'</g><g fill="currentColor" font-family="Arial,sans-serif" font-size="12">'+labels.map(([x,y,t])=>'<text x="'+x+'" y="'+y+'">'+t+'</text>').join('')+'</g></svg>';
  const tri = svg("Треугольник и его стороны",'<path d="M22 104 L100 17 L198 104 Z"/>',[[9,117,'A'],[97,13,'B'],[200,117,'C'],[47,53,'c'],[155,56,'a'],[105,119,'b']]);
  const midTri = svg("Средняя линия треугольника",'<path d="M22 104 L100 16 L198 104 Z M61 60 H149 M38 79 l8 7 M77 35 l8 7 M121 42 l8 -7 M170 86 l8 -7"/>',[[9,118,'A'],[98,13,'B'],[200,118,'C'],[43,59,'M'],[151,59,'N']]);
  const midTrap = svg("Средняя линия трапеции",'<path d="M20 103 L60 23 H158 L200 103 Z M40 63 H179 M25 83 l9 4 M45 43 l9 4 M165 47 l9 -5 M185 87 l9 -5"/>',[[8,116,'A'],[49,18,'B'],[160,18,'C'],[201,116,'D'],[23,61,'M'],[183,61,'N']]);
  const equiOuter = svg("Описанная окружность равностороннего треугольника",'<circle cx="110" cy="62" r="52"/><path d="M110 10 L65 88 L155 88 Z M110 62 L110 10"/><circle cx="110" cy="62" r="2" fill="currentColor"/>',[[117,39,'R'],[105,102,'a']]);
  const equiInner = svg("Вписанная окружность равностороннего треугольника",'<path d="M110 8 L50 112 L170 112 Z M110 8 V112 M110 77.3 L140 94.7"/><circle cx="110" cy="77.3" r="34.7"/><circle cx="110" cy="77.3" r="2" fill="currentColor"/>',[[94,50,'h'],[126,79,'r'],[153,57,'a']]);
  const circle = svg("Окружность и радиус",'<circle cx="110" cy="60" r="49"/><path d="M110 60 H159"/><circle cx="110" cy="60" r="2" fill="currentColor"/>',[[132,54,'r']]);
  const para = svg("Параллелограмм с высотой",'<path d="M23 102 L66 24 H195 L152 102 Z M66 24 V102 M66 92 H76 V102 M43 102 A20 20 0 0 0 33 84"/>',[[86,117,'a'],[36,55,'b'],[71,68,'hₐ'],[46,90,'γ']]);
  const triangleArea = svg("Треугольник с высотой",'<path d="M23 103 L79 18 L197 103 Z M79 18 V103 M79 93 H89 V103 M44 103 A21 21 0 0 0 35 85"/>',[[105,118,'a'],[42,54,'b'],[86,66,'hₐ'],[46,90,'γ']]);
  const trapArea = svg("Трапеция с высотой",'<path d="M20 102 L62 27 H160 L200 102 Z M62 27 V102 M62 92 H72 V102"/>',[[105,117,'a'],[106,21,'b'],[68,67,'h']]);
  const rhombus = svg("Ромб и диагонали",'<path d="M110 9 L195 62 L110 115 L25 62 Z M110 9 V115 M25 62 H195"/>',[[117,39,'d₁'],[150,56,'d₂']]);
  const rightTri = svg("Катеты и гипотенуза",'<path d="M25 104 H190 V18 Z M179 104 V93 H190 M46 104 A21 21 0 0 0 44 94"/>',[[196,63,'a'],[105,118,'b'],[103,50,'c'],[51,95,'α']]);

  const algebra = [
    block("Квадратное уравнение",f('D = b<sup>2</sup> − 4ac')+f('x = '+frac('−b ± '+root('D'),'2a'))),
    block("Разложение квадратного трёхчлена",note('Два корня x₁, x₂:')+f('ax<sup>2</sup> + bx + c = a(x − x<sub>1</sub>)(x − x<sub>2</sub>)')+note('Один корень x₀:')+f('ax<sup>2</sup> + bx + c = a(x − x<sub>0</sub>)<sup>2</sup>')),
    block("Вершина параболы",f('y = ax<sup>2</sup> + bx + c')+f('x<sub>0</sub> = '+frac('−b','2a'))),
    block("Арифметическая прогрессия",f('a<sub>n</sub> = a<sub>1</sub> + d(n − 1)')+f('S<sub>n</sub> = '+frac('(a<sub>1</sub> + a<sub>n</sub>)n','2'))),
    block("Геометрическая прогрессия",f('b<sub>n</sub> = b<sub>1</sub> · q<sup>n−1</sup>')+f('S<sub>n</sub> = '+frac('(q<sup>n</sup> − 1)b<sub>1</sub>','q − 1'))),
    block("Сокращённое умножение",f('(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>')+f('(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>')+f('a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b)')),
    block("Квадратные корни",f(root('ab')+' = '+root('a')+' · '+root('b'))+note('a ≥ 0, b ≥ 0')+f(root(frac('a','b'))+' = '+frac(root('a'),root('b')))+note('a ≥ 0, b > 0')),
    block("Степени",note('a > 0, b > 0')+f('a<sup>−n</sup> = '+frac('1','a<sup>n</sup>'))+f('a<sup>n</sup> · a<sup>m</sup> = a<sup>n+m</sup>')+f(frac('a<sup>n</sup>','a<sup>m</sup>')+' = a<sup>n−m</sup>')+f('(a<sup>n</sup>)<sup>m</sup> = a<sup>nm</sup>')+f('(ab)<sup>n</sup> = a<sup>n</sup> · b<sup>n</sup>')+f('('+frac('a','b')+')<sup>n</sup> = '+frac('a<sup>n</sup>','b<sup>n</sup>')))
  ].join("");
  const geometry = [
    block("Сумма углов выпуклого многоугольника",f('180°(n − 2)')),
    block("Средняя линия треугольника",midTri+f('MN ∥ AC')+f('MN = '+frac('AC','2'))),
    block("Средняя линия трапеции",midTrap+f('BC ∥ AD, MN ∥ AD')+f('MN = '+frac('BC + AD','2'))),
    block("Правильный треугольник: описанная окружность",equiOuter+f('R = '+frac('a'+root('3'),'3'))+f('S = '+frac('a<sup>2</sup>'+root('3'),'4'))),
    block("Правильный треугольник: вписанная окружность",equiInner+f('r = '+frac('a'+root('3'),'6'))+f('h = '+frac('a'+root('3'),'2'))),
    block("Теоремы синусов и косинусов",tri+f(frac('a','sin A')+' = '+frac('b','sin B')+' = '+frac('c','sin C')+' = 2R')+note('R — радиус описанной окружности.')+f('c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab cos C')),
    block("Окружность и круг",circle+f('C = 2πr')+f('S = πr<sup>2</sup>')),
    block("Площадь параллелограмма",para+f('S = ah<sub>a</sub>')+f('S = ab sin γ')),
    block("Площадь треугольника",triangleArea+f('S = '+frac('1','2')+'ah<sub>a</sub>')+f('S = '+frac('1','2')+'ab sin γ')),
    block("Площадь трапеции",trapArea+f('S = '+frac('a + b','2')+' · h')),
    block("Площадь ромба",rhombus+f('S = '+frac('1','2')+'d<sub>1</sub>d<sub>2</sub>')),
    block("Прямоугольный треугольник",rightTri+f('sin α = '+frac('a','c')+'; cos α = '+frac('b','c')+'; tg α = '+frac('a','b'))+f('a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>')+f('sin<sup>2</sup>α + cos<sup>2</sup>α = 1'))
  ].join("");
  function table(header, rows, label) {
    return '<div class="reference-tables" tabindex="0" role="region" aria-label="'+label+'"><table><thead><tr>'+header.map(s=>'<th scope="col">'+s+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(s=>'<td>'+s+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
  }
  const squares = Array.from({length:9},(_,i)=>[i+1,...Array.from({length:10},(_,j)=>(10*(i+1)+j)**2)]);
  const tables = block("Квадраты двузначных чисел",note('Строка — десятки, столбец — единицы.')+table(["Д/Е",0,1,2,3,4,5,6,7,8,9],squares,"Квадраты двузначных чисел"))+
    block("Тригонометрические значения",table(["α","0°","30°","45°","60°","90°","180°","270°","360°"],[
      ["sin α","0",frac("1","2"),frac(root("2"),"2"),frac(root("3"),"2"),"1","0","−1","0"],
      ["cos α","1",frac(root("3"),"2"),frac(root("2"),"2"),frac("1","2"),"0","−1","0","1"],
      ["tg α","0",frac(root("3"),"3"),"1",root("3"),"—","0","—","0"]
    ],"Таблица тригонометрических значений"));
  const sections=[algebra,geometry,tables];
  const names=["Алгебра","Геометрия","Таблицы"];
  const dialog=document.createElement("dialog");
  dialog.id="examReferenceDialog";
  dialog.setAttribute("aria-labelledby","examReferenceTitle");
  dialog.innerHTML='<header class="reference-header"><div class="reference-title"><h2 id="examReferenceTitle">Справочные материалы</h2><button class="secondary reference-close" type="button" aria-label="Закрыть справочные материалы">×</button></div><p class="reference-source">ОГЭ по математике · демоверсия 2027</p><div class="reference-tabs" role="tablist" aria-label="Разделы справочника">'+names.map((name,i)=>'<button type="button" role="tab" id="examReferenceTab'+i+'" aria-controls="examReferencePanel" aria-selected="false" tabindex="-1">'+name+'</button>').join("")+'</div></header><div class="reference-scroll" id="examReferencePanel" role="tabpanel" tabindex="0"></div>';
  document.body.append(dialog);
  const panel=dialog.querySelector(".reference-scroll");
  const tabs=Array.from(dialog.querySelectorAll('[role="tab"]'));
  let active=0;
  function select(index, focus=false) {
    active=index; panel.innerHTML=sections[index]; panel.scrollTop=0;
    panel.setAttribute("aria-labelledby",tabs[index].id);
    tabs.forEach((tab,i)=>{tab.setAttribute("aria-selected",String(i===index));tab.tabIndex=i===index?0:-1;});
    if(focus) tabs[index].focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener("click",()=>select(i));
    tab.addEventListener("keydown",event=>{
      let n;
      if(event.key==="ArrowRight") n=(i+1)%3;
      else if(event.key==="ArrowLeft") n=(i+2)%3;
      else if(event.key==="Home") n=0;
      else if(event.key==="End") n=2;
      else return;
      event.preventDefault();select(n,true);
    });
  });
  const close=dialog.querySelector(".reference-close");
  trigger.addEventListener("click",()=>{
    if(dialog.open) return;
    select(active);dialog.showModal();close.focus();
  });
  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{
    if(event.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close();
  });
  dialog.addEventListener("close",()=>{if(trigger.isConnected&&trigger.getClientRects().length) trigger.focus({preventScroll:true});});
})();
