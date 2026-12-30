"use strict";
(()=>{
const catalog={"1":{"План участка":9,"Квартиры":9,"Деревни с клетками":20,"Деревни без клеток":4,"Тарифы":7,"Шины":22,"Печи":3,"Листы бумаги":5},"2":{"План участка":9,"Квартиры":9,"Деревни с клетками":20,"Деревни без клеток":4,"Тарифы":7,"Шины":22,"Печи":3,"Листы бумаги":5},"3":{"План участка":9,"Квартиры":9,"Деревни с клетками":20,"Деревни без клеток":4,"Тарифы":7,"Шины":22,"Печи":3,"Листы бумаги":5},"4":{"План участка":9,"Квартиры":9,"Деревни с клетками":20,"Деревни без клеток":4,"Тарифы":7,"Шины":22,"Печи":3,"Листы бумаги":5},"5":{"План участка":9,"Квартиры":9,"Деревни с клетками":20,"Деревни без клеток":4,"Тарифы":7,"Шины":22,"Печи":3,"Листы бумаги":5},"6":{"Сложение и вычитание дробей":21,"Умножение дробей":10,"Деление дробей":11,"Сложение десятичных дробей":9,"Вычитание десятичных дробей":13,"Умножение десятичных дробей":11,"Деление десятичных дробей":12,"Составные дроби":4,"Общий знаменатель":4},"7":{"Обыкновенная дробь между целыми числами":10,"Квадратный корень между целыми числами":13,"Число на отрезке":23,"Дробь и числовой промежуток":14,"Число между двумя дробями":15,"Неравенства по координатной прямой":12,"Точка и обыкновенная дробь":10,"Точка и квадратный корень":9,"Отрицательная разность":7,"Положительная разность":5,"Знаки выражений по координатной прямой":12,"Дробь на отрезке от 0 до 1":17,"Дробь на числовой прямой с целыми делениями":13,"Порядок десятичных чисел":13},"8":{"Свойства степеней с одной переменной":28,"Дробь со степенями":41,"Корень из дроби со степенями":23,"Корень из произведения степеней с коэффициентом":10,"Корень из произведения степеней":12,"Корень из квадрата суммы или разности":19,"Сумма и разность корней в произведении":23,"Произведение квадратных корней":12,"Дроби с иррациональными знаменателями":4,"Дроби с квадратными корнями":10,"Квадрат корня в дроби":20,"Произведение корней с коэффициентами":5,"Корень из степени":5,"Дроби и свойства степеней":5,"Степень степени и отрицательный показатель":10,"Степени и дроби с числовым основанием":10,"Отрицательные степени в дробях":10,"Степень произведения и дроби":10,"Дроби с отрицательными степенями":10},"9":{"Линейные уравнения без скобок":30,"Линейное уравнение с одной скобкой":10,"Раскрытие двух скобок":10,"Раскрытие скобок и приведение подобных":10,"Скобки и переменная в обеих частях":10,"Неполное квадратное: x² = a":20,"Неполное квадратное: ax² = bx":10,"Полные квадратные уравнения":11},"10":{"Чашки":19,"Экзаменационные билеты":16,"Такси":18,"Исправность ручек":19,"Ручки разных цветов":18,"Спортсмены":9,"Фонарики":18,"Пазлы":18,"Два броска кубика":3,"Монета":10,"Карандаши без возвращения":10,"Маркеры":10,"Равновозможные исходы":10,"Круги Эйлера: точки":10,"Круги Эйлера: вероятности точек":11,"Круги Эйлера: число исходов":9,"Круги Эйлера: вероятности областей":10,"Деревья вероятностей":10},"11":{"Линейная функция: знаки k и b":26,"Линейные функции: формулы и графики":23,"Разные функции: формулы и графики":27,"Квадратичная функция: знаки a и c":26},"12":{"Потенциальная энергия":24,"Температура: Фаренгейт → Цельсий":22,"Кинетическая энергия":22,"Сила Архимеда":21,"Температура: Цельсий → Фаренгейт":21,"Стоимость колодца":14,"Центростремительное ускорение":10,"Мощность электрического тока":11,"Площадь четырёхугольника":20,"Энергия конденсатора":1},"13":{"Линейные неравенства":12,"Системы неравенств: интервалы":22,"Системы неравенств: числовая прямая":22,"Метод интервалов: запись ответа":12,"Метод интервалов: числовая прямая":12,"Неравенства с квадратом: запись ответа":12,"Неравенства с квадратом: числовая прямая":12,"Квадратные неравенства без свободного члена: интервалы":12,"Квадратные неравенства без свободного члена: числовая прямая":12,"Определение неравенства по числовой прямой":22},"14":{"Амфитеатр: число мест в ряду":12,"Амфитеатр: общее число мест":12,"Амфитеатр: известны два ряда":12,"Движение поезда":22,"Торможение: путь за несколько секунд":8,"Торможение: путь до остановки":12,"Охлаждение вещества":12,"Путь падающего камня":1,"Рост массы колонии":11,"Отскоки мяча":11,"Радиоактивный распад":11},"15":{"Сумма углов":12,"Внешний угол":10,"Медиана: отрезки":12,"Медиана: углы":10,"Биссектриса: деление угла":12,"Биссектриса: равные отрезки":10,"Высота и углы":10,"Средняя линия":12,"Равнобедренный треугольник":12,"Площадь по высоте":10,"Площадь по синусу":10,"Теорема Пифагора: катет":12,"Теорема Пифагора: гипотенуза":12,"Площадь прямоугольного треугольника":12,"Острые углы":12,"Синус угла":10,"Косинус угла":10,"Тангенс угла":10,"Катет по синусу":10,"Катет по тангенсу":10,"Катет по косинусу":10,"Равносторонний: высота":4,"Равносторонний: сторона по высоте":4,"Равносторонний: медиана":4,"Равносторонний: сторона по медиане":4,"Равносторонний: биссектриса":4,"Равносторонний: сторона по биссектрисе":4},"16":{"Вписанная в равносторонний треугольник: радиус":14,"Вписанная в равносторонний треугольник: сторона":14,"Площадь треугольника по радиусу":14,"Описанная около прямоугольного треугольника: катет BC":5,"Описанная около прямоугольного треугольника: катет AC":9,"Описанная около прямоугольного треугольника: угол":14,"Описанная окружность: теорема синусов":14,"Центральный и вписанный углы":14,"Описанная около равностороннего треугольника: сторона":14,"Описанная около равностороннего треугольника: радиус":14,"Сторона по расстоянию от центра":10,"Радиус по двум катетам":10,"Вписанная в квадрат: радиус":14,"Площадь описанного квадрата":14,"Вписанная в квадрат: диагональ":10,"Вписанная в ромб: радиус":9,"Описанная около квадрата: сторона":10,"Описанная около квадрата: радиус":10,"Диаметры: центральный угол":10,"Диаметры: вписанный угол":10,"Вписанный угол при диаметре":10,"Угол между касательными":3,"Вписанный четырёхугольник: противоположные углы":10,"Вписанный четырёхугольник: угол ABD":10,"Вписанный четырёхугольник: угол ABC":10,"Площадь вписанного прямоугольника":10,"Вписанная трапеция: угол B":10,"Вписанная трапеция: угол C":10,"Описанный четырёхугольник: сторона":14,"Описанная трапеция: основание":10,"Вписанная в трапецию: высота":10,"Вписанная в прямоугольную трапецию: высота":14,"Вписанная в равнобедренную трапецию: высота":14,"Квадрат и окружность: площадь":12},"17":{"Параллелограмм: меньший угол":5,"Параллелограмм: больший угол":5,"Ромб: меньший угол":5,"Ромб: больший угол":5,"Ромб: угол между стороной и диагональю":10,"Параллелограмм: диагональ и углы":10,"Параллелограмм: биссектриса":10,"Равнобедренная трапеция: углы":10,"Равнобедренная трапеция: сумма углов":10,"Прямоугольная трапеция: углы":10,"Прямоугольник: угол между диагоналями":10,"Квадрат: диагональ":10,"Прямоугольник: диагонали":9,"Параллелограмм: диагонали":10,"Трапеция: средняя линия":10,"Трапеция: диагональ и средняя линия":9,"Площадь параллелограмма по рисунку":8,"Площадь трапеции":10,"Площадь равнобедренной трапеции":6,"Высоты параллелограмма":10,"Площадь ромба":10,"Высота ромба":10,"Основание трапеции по рисунку":5,"Трапеция: высота и отрезки основания":9,"Ромб: высота и диагональ":11,"Площадь ромба по диагонали и тангенсу":10,"Ромб: перпендикуляр к стороне":10,"Трапеция: диагональ и боковые стороны":10,"Ромб: меньшая диагональ":3,"Трапеция: угол между диагональю и основанием":3,"Трапеция: диагональ-биссектриса":3,"Трапеция: высота по диагонали":3},"18":{"Площадь треугольника":8,"Площадь параллелограмма":6,"Площадь трапеции":5,"Площадь ромба":5,"Длина катета":5,"Диагональ ромба":5,"Средняя линия треугольника":5,"Средняя линия трапеции":5,"Расстояние между точками":5,"Длина отрезка":5,"Отношение отрезков":5,"Отношение площадей кругов":5,"Отношение площадей кругов: округление":5},"19":{"Одно верное утверждение":88,"Несколько верных утверждений":63},"20":{"Дробно-рациональные неравенства":15,"Неравенства с квадратом и корнем":15,"Уравнения четвёртой степени":23,"Кубические уравнения: группировка":21,"Уравнения с квадратным корнем":12,"Уравнения: разложение на множители":12,"Системы уравнений":33,"Сумма квадратов":12,"Дробные уравнения: замена переменной":12,"Значение выражения":12,"Неравенства: произведение множителей":6,"Неравенства: произведение квадратных трёхчленов":18,"Неравенства с x в знаменателе":6,"Дробно-рациональные неравенства: разложение":12,"Сравнение дробей":6,"Дробное неравенство с x²":6,"Неравенства с кратным корнем":6},"21":{"Моторная лодка: разница времени":11,"Баржа: путь по течению и против течения":10,"Движение между пристанями":9,"Теплоход со стоянкой":10,"Велосипедист: изменение скорости":10,"Велосипедисты: встречное движение":10,"Автомобильный пробег":9,"Два автомобиля: разные скорости на участках":10,"Бегуны на круговой трассе":9,"Средняя скорость: три участка":10,"Средняя скорость: две половины пути":10,"Поезд и пешеход":20,"Смеси и растворы":10,"Свежие и высушенные фрукты":20,"Производительность рабочих":10,"Наполнение ёмкости трубами":10},"22":{"Кусочная линейная функция: две точки":10,"Парабола и гипербола: одна или две точки":8,"Парабола и гипербола: одна точка":2,"Парабола и прямая: две точки":20,"Квадратичная функция с модулем: три точки":20,"Модуль в произведении: две точки":10,"Модуль и квадратичное выражение: две точки":10,"Дробь с модулем: нет общих точек":20,"Дробная функция и y = kx: одна точка":10,"Гипербола с выколотой точкой и y = kx":10,"Гипербола с выколотой точкой и y = m":10,"Дробь с модулем и y = kx: нет общих точек":8,"Модуль параболы: максимум пересечений":10,"Сумма дробей и модуль: одна точка":9},"23":{"Параллелограмм: биссектриса и периметр":10,"Ромб: углы по диагонали и расстоянию до стороны":10,"Ромб: высота и отрезки стороны":10,"Высота к гипотенузе по двум катетам":5,"Высота к гипотенузе по катету и гипотенузе":5,"Трапеция: пересечение биссектрис":10,"Подобие: прямая, параллельная стороне треугольника":10,"Подобие: отрезки на параллельных прямых":10,"Прямоугольный треугольник: катет и проекция":10,"Трапеция: боковая сторона по углам":10,"Трапеция: отрезок, параллельный основаниям":10,"Хорды окружности: расстояние до центра":5,"Хорды окружности: длина хорды":5,"Окружность на высоте: найти PK":5,"Окружность на высоте: найти BH":5,"Окружность через вершины B и C: известен AK":5,"Окружность через вершины B и C: известен AP":5,"Касательная к окружности: найти AC":5,"Касательная к окружности: найти диаметр":5,"Описанная окружность: сторона по углам и радиусу":10,"Медиана к гипотенузе":2},"24":{"Биссектрисы четырёхугольника: равноудалённость":4,"Биссектрисы параллелограмма: середина стороны":4,"Вписанный четырёхугольник: подобие треугольников":2,"Трапеция: площадь треугольника с вершиной на середине стороны":2,"Параллелограмм: доказательство биссектрисы":8,"Трапеция: площади и средняя линия":3,"Трапеция: равенство площадей при пересечении диагоналей":2,"Трапеция: подобие по диагонали":10,"Параллелограмм: прямая через центр и равные отрезки":4,"Вписанный четырёхугольник: равенство углов":4,"Параллелограмм: площади с внутренней точкой":2,"Остроугольный треугольник: высоты и равенство углов":6,"Тупоугольный треугольник: высоты и подобие":3,"Пересекающиеся окружности: перпендикулярность":4,"Две окружности: внутренняя общая касательная":2},"25":{"Треугольник: перпендикулярные биссектриса и медиана":9,"Биссектриса и высота: радиус описанной окружности":10,"Треугольник: перпендикуляр к радиусу описанной окружности":10,"Полуокружность на стороне треугольника: ортоцентр":10,"Окружность через две точки и касательная":12,"Параллелограмм: биссектрисы и площадь":10,"Параллелограмм: вписанная окружность в треугольнике":10,"Прямоугольная трапеция и касательная окружность":10,"Равнобедренная трапеция с вписанной окружностью":10,"Трапеция: сумма углов 90° и касательная окружность":10,"Трапеция: отрезки между серединами сторон":10,"Трапеция: биссектриса и площадь":10,"Четырёхугольник: равноудалённая от вершин середина стороны":10,"Вписанный четырёхугольник: угол между диагоналями":10,"Внешнее касание двух окружностей и общие касательные":10,"Равнобедренный треугольник: вписанная и вневписанная окружности":1}};
const e=(tag,cls="",txt)=>{const a=document.createElement(tag);a.className=cls;if(txt!==undefined)a.textContent=String(txt);return a;};
const btn=(cls,txt,fn)=>{const b=e("button",cls,txt);b.type="button";b.onclick=fn;return b;};
const opt=(v,t)=>{const o=e("option","",t);o.value=String(v);return o;};
const status=t=>{$("hwStatus").textContent=t;};
const teacher=()=>signedIn?.role==="teacher";
const student=()=>signedIn?.role==="student";
let active=false,epoch=0,taskEpoch=0,studentId="",works=[],work=null,draft=[],current=0,busy=false,scoreDraft={};
let pupilRows=[],listReady=false,hwPane="list",hwFilter="all",hwPage=0,editing=null;
const editHeading=$("hwBuilder").querySelector("h3"),editNotice=e("p","muted hw-edit-notice"),editCancel=btn("secondary","Отмена",cancelEdit);editNotice.hidden=true;editCancel.hidden=true;$("hwBuilder").insertBefore(editNotice,editHeading.nextSibling);$("hwTemplateSave").before(editCancel);
const compactBuilder=$("hwBuilder"),compactToolbar=compactBuilder.querySelector(".hw-custom-actions"),compactList=e("div","hw-compact-list"),compactEmpty=e("div","hw-compact-empty muted","Заданий пока нет. Добавьте их из банка или создайте свои.");
compactList.id="hwCompactList";compactList.setAttribute("role","region");compactList.setAttribute("aria-label","Состав домашнего задания");
$("hwPlan").before(compactToolbar,compactList);compactList.append($("hwPlan"),$("hwCustomPlan"),compactEmpty);
function revealCompactRow(row){
 if(!row.isConnected||!compactList.contains(row))return;
 requestAnimationFrame(()=>{if(!row.isConnected)return;const r=row.getBoundingClientRect(),l=compactList.getBoundingClientRect();if(r.top<l.top||r.height>l.height)compactList.scrollTop+=r.top-l.top-5;else if(r.bottom>l.bottom)compactList.scrollTop+=r.bottom-l.bottom+5;});
}
const hwTabs=e("nav","hd-tabs"),hwBuildPane=e("section","hd-pane"),hwTemplatesPane=e("section","hd-pane"),hwDraftsPane=e("section","hd-pane exam-card hw-drafts-list"),hwTabMap=new Map();
hwTabs.setAttribute("role","tablist");hwTabs.setAttribute("aria-label","Домашние задания");hwBuildPane.id="hd-build";hwTemplatesPane.id="hd-templates";hwDraftsPane.id="hd-drafts";hwDraftsPane.hidden=true;
const pupilCard=$("hwStudent").closest(".exam-card"),pupilSelect=$("hwStudent"),pupilLine=pupilSelect.parentElement;
pupilCard.classList.add("hd-pupil-card");pupilSelect.hidden=true;
const pupilPicker=e("div","hd-picker"),pupilToggle=btn("secondary hd-pupil-toggle","Выберите ученика",()=>setPicker(pupilPopup.hidden)),pupilPopup=e("div","hd-picker-popup"),pupilSearch=e("input","hd-pupil-search"),pupilOptions=e("div","hd-pupil-options");
pupilPopup.id="hd-pupil-popup";pupilPopup.hidden=true;pupilSearch.type="search";pupilSearch.placeholder="Имя или номер";pupilSearch.setAttribute("aria-label","Поиск ученика");pupilToggle.setAttribute("aria-expanded","false");pupilToggle.setAttribute("aria-controls",pupilPopup.id);pupilPopup.append(pupilSearch,pupilOptions);pupilPicker.append(pupilToggle,pupilPopup);pupilSelect.after(pupilPicker);pupilCard.querySelector("label").htmlFor="hd-pupil-toggle";pupilToggle.id="hd-pupil-toggle";
pupilSearch.oninput=renderPupilOptions;
function setPicker(open){if(open&&(editing||busy||templateBusy||pupilSelect.disabled))return;pupilPopup.hidden=!open;pupilToggle.setAttribute("aria-expanded",String(open));if(open){pupilSearch.value="";renderPupilOptions();pupilSearch.focus();}}
function renderPupilOptions(){const q=pupilSearch.value.trim().toLocaleLowerCase("ru");pupilOptions.replaceChildren();
 const matching=pupilRows.filter(p=>teacherStudentLabel(p).toLocaleLowerCase("ru").includes(q));
 for(const p of matching){const b=btn("hd-pupil-option",teacherStudentLabel(p),()=>{if(busy||templateBusy||pupilSelect.disabled)return;pupilSelect.value=p.id;setPicker(false);pupilSelect.dispatchEvent(new Event("change",{bubbles:true}));pupilToggle.focus();});b.setAttribute("aria-current",String(p.id===studentId));pupilOptions.append(b);}
 if(!matching.length)pupilOptions.append(e("p","muted","Ученики не найдены"));
}
function syncPicker(){const p=pupilRows.find(p=>p.id===studentId);pupilToggle.textContent=p?teacherStudentLabel(p):"Выберите ученика";pupilToggle.disabled=!!editing||busy||templateBusy||pupilSelect.disabled;if(!pupilPopup.hidden){if(pupilToggle.disabled)setPicker(false);else renderPupilOptions();}}
document.addEventListener("click",ev=>{if(!pupilPicker.contains(ev.target))setPicker(false);for(const menu of document.querySelectorAll(".hd-menu[open]"))if(!menu.contains(ev.target))menu.open=false;});
pupilPicker.addEventListener("keydown",ev=>{if(ev.key==="Escape"){setPicker(false);pupilToggle.focus();}else if(ev.key==="ArrowDown"&&ev.target===pupilSearch){ev.preventDefault();pupilOptions.querySelector("button")?.focus();}});
const builderEmpty=e("div","exam-card hd-empty","Выберите ученика, чтобы создать домашнюю работу.");
hwBuildPane.append(builderEmpty,$("hwBuilderDraft"),$("hwBuilder"));hwTemplatesPane.append($("hwTemplateLibrary"));
hwTemplatesPane.firstElementChild.open=true;
for(const [id,label,controls] of [["list","Домашние работы","hwList"],["build","Создать ДЗ","hd-build"],["drafts","Черновики","hd-drafts"],["templates","Шаблоны","hd-templates"]]){const b=btn("hd-tab",label,()=>setPane(id));b.id="hd-tab-"+id;b.setAttribute("role","tab");b.setAttribute("aria-controls",controls);hwTabs.append(b);hwTabMap.set(id,b);}
$("hwTeacher").append(hwTabs,hwBuildPane,hwDraftsPane,hwTemplatesPane);
hwTabs.addEventListener("keydown",ev=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(ev.key))return;const keys=[...hwTabMap.keys()];let i=keys.indexOf(hwPane);i=ev.key==="Home"?0:ev.key==="End"?keys.length-1:(i+(ev.key==="ArrowRight"?1:-1)+keys.length)%keys.length;ev.preventDefault();setPane(keys[i]);hwTabMap.get(keys[i]).focus();});
function syncPane(){const yes=teacher()&&!work;hwBuildPane.hidden=!yes||hwPane!=="build";hwTemplatesPane.hidden=!yes||hwPane!=="templates";hwDraftsPane.hidden=!yes||hwPane!=="drafts";if(teacher())$("hwList").hidden=!!work||hwPane!=="list";builderEmpty.hidden=!!studentId||!!builderOwner;
 for(const [id,b] of hwTabMap){b.setAttribute("aria-selected",String(hwPane===id));b.tabIndex=hwPane===id?0:-1;b.disabled=!!editing&&id!=="build";}
 const buildTab=hwTabMap.get("build");buildTab.textContent=editing?"Редактирование":"Создать ДЗ";if(builderOwner&&!editing)buildTab.append(e("span","hd-draft-dot","•"));const count=builderDrafts.size+(builderOwner&&!editing&&!builderDrafts.has(builderOwner)?1:0);hwTabMap.get("drafts").textContent="Черновики"+(count?" · "+count:"");syncPicker();}
function setPane(id){if(!hwTabMap.has(id)||!teacher()||(editing&&id!=="build"))return;saveBuilderNow();hwPane=id;syncPane();if(id==="drafts")renderDrafts();if(id==="templates"&&!templatesReady)loadTemplates();if(id==="list")renderList();}
function pluralRu(n,forms){const a=Math.abs(n)%100,b=a%10;return forms[a>=11&&a<=14?2:b===1?0:b>=2&&b<=4?1:2];}
function workStatus(h){return h.status!=="submitted"?"assigned":waiting(h)?"review":"checked";}
function overflowMenu(label,items){const menu=e("details","hd-menu"),trigger=e("summary","hd-menu-trigger","⋯"),body=e("div","hd-menu-body");trigger.setAttribute("aria-label",label);trigger.title=label;body.append(...items);menu.append(trigger,body);menu.addEventListener("toggle",()=>{if(menu.open)for(const m of document.querySelectorAll(".hd-menu[open]"))if(m!==menu)m.open=false;});return menu;}

const builderKey="oge-homework-builder-drafts-v2",legacyBuilderKey="oge-homework-builder-draft-v1";
let builderOwner="",builderLoaded=false,builderRestoring=false,builderDirty=false,builderTimer=0,builderSaveState="",builderTargets=null;
let builderDrafts=new Map(),builderLast="";
function bankRows(raw=false){return [...$("hwPlan").children].map(r=>({exam:Number(r.children[0].children[0].value),group:r.children[1].children[0].value,count:raw?r.children[2].children[0].value:Number(r.children[2].children[0].value),...(r.dataset.fixedIds?{ids:JSON.parse(r.dataset.fixedIds)}:{})}));}
let templates=[],templatesReady=false,templatesLoading=false,templateBusy=false;
const templateStatus=t=>$("hwTemplateStatus").textContent=t;
function renderTemplates(){
 const list=$("hwTemplateList");list.replaceChildren();$("hwTemplateCount").textContent=templatesReady?String(templates.length):"";
 $("hwTemplateRefresh").disabled=templatesLoading||templateBusy;
 if(!templatesReady){if(templatesLoading)list.append(e("p","muted","Загружаем шаблоны…"));return;}
 if(!templates.length){list.append(e("p","hw-template-empty","Пока нет шаблонов. Сохраните готовое ДЗ в конструкторе или из списка назначенных работ."));return;}
 for(const item of templates){
  const card=e("div","hw-template-card"),info=e("div","hw-template-info");
  info.append(e("strong","",item.name),e("span","",item.total+" заданий"+(item.customCount?" · своих: "+item.customCount:"")));
  const actions=e("div","hw-template-actions"),use=btn("primary","Использовать",()=>useTemplate(item.id)),del=btn("secondary","Удалить",()=>deleteTemplate(item));
  use.disabled=templateBusy||busy||!studentId;del.disabled=templateBusy||busy;
  actions.append(use,del);card.append(info,actions);list.append(card);
 }
}
async function loadTemplates(){
 if(!teacher()||templatesLoading||templateBusy)return;
 templatesLoading=true;renderTemplates();templateStatus("");
 try{const d=await api("homework-templates");templates=Array.isArray(d.templates)?d.templates:[];templatesReady=true;}
 catch(err){templateStatus(err.status===404?"Сервер пока не поддерживает шаблоны. Обновите серверную часть.":err.message);}
 finally{templatesLoading=false;renderTemplates();}
}
function setTemplateBusy(value){templateBusy=value;$("hwTemplateSave").disabled=value;renderTemplates();planTotal();}
function rememberTemplate(summary){
 if(summary){templates=[summary,...templates.filter(t=>t.id!==summary.id)];templatesReady=true;}
 $("hwTemplateLibrary").open=true;renderTemplates();
}
async function saveTemplate(source=null){
 if(!teacher()||busy||templateBusy||(!source&&(!studentId||(builderOwner&&builderOwner!==studentId))))return;
 if(templatesLoading){$("hwTemplateLibrary").open=true;templateStatus("Дождитесь загрузки шаблонов.");status("Дождитесь загрузки шаблонов.");return;}
 let plan,customTasks,title;
 if(!source){
  plan=bankRows();customTasks=window.OGECustomHomework.collect();title=$("hwTitle").value.trim()||"Домашняя работа";
  const validation=window.OGECustomHomework.validate();if(validation){status(validation);return;}
  if((!plan.length&&!customTasks.length)||plan.some(r=>!Number.isInteger(r.count)||r.count<1)||planTotal()>30){status("Выберите от 1 до 30 заданий.");return;}
 }
 const name=prompt("Название шаблона",source?.title||title);
 if(name===null)return;if(!name.trim()||name.trim().length>100){templateStatus("Введите название шаблона от 1 до 100 символов.");status("Введите название шаблона от 1 до 100 символов.");$("hwTemplateLibrary").open=true;return;}
 const who=studentId;setTemplateBusy(true);if(!source){lockBuilder(true);saveBuilderNow();}
 try{
  const d=await api("homework-template-save",{name:name.trim(),...(source?{source:{studentId:source.studentId,homeworkId:source.homeworkId}}:{title,plan,customTasks})});
  if(!source&&d.template?.plan&&who===studentId){
   builderRestoring=true;
   $("hwPlan").replaceChildren();for(const row of d.template.plan)addPlan(row.exam,row);
   builderRestoring=false;builderOwner=who;builderDirty=true;saveBuilderNow();updateBuilderUI();
  }
  rememberTemplate(d.summary);setPane("templates");templateStatus("Шаблон сохранён. В нём зафиксирован набор задач.");
 }catch(err){$("hwTemplateLibrary").open=true;const msg=err.status===404?"Обновите серверную часть для работы с шаблонами.":err.message;templateStatus(msg);status(msg);}
 finally{if(!source)lockBuilder(false);setTemplateBusy(false);}
}
async function useTemplate(id){
 if(!teacher()||!studentId||busy||templateBusy)return;
 const target=studentId;
 if(builderOwner&&!confirm("Заменить текущий черновик шаблоном? Уже назначенные работы не изменятся."))return;
 setTemplateBusy(true);lockBuilder(true);templateStatus("Открываем шаблон…");
 try{
  const d=await api("homework-template?id="+encodeURIComponent(id));
  if(!active||studentId!==target||!teacher()){templateStatus("Ученик изменился. Выберите шаблон ещё раз.");return;}
  const t=d.template;if(!t||!Array.isArray(t.plan)||!Array.isArray(t.customTasks))throw Error("Некорректный шаблон");
  builderRestoring=true;builderOwner=target;builderTargets=null;$("hwTitle").value=t.title||t.name;$("hwDue").value="";$("hwPlan").replaceChildren();
  for(const row of t.plan)addPlan(row.exam,row);
  window.OGECustomHomework.restore(t.customTasks);builderRestoring=false;builderDirty=true;saveBuilderNow();updateBuilderUI();planTotal();
  templateStatus("Шаблон загружен. Укажите срок сдачи и назначьте работу.");setPane("build");status("Шаблон загружен. Укажите срок сдачи и назначьте работу.");$("hwBuilder").scrollIntoView({behavior:"smooth",block:"start"});
 }catch(err){templateStatus(err.message);}
 finally{builderRestoring=false;lockBuilder(false);setTemplateBusy(false);}
}
async function deleteTemplate(item){
 if(!teacher()||busy||templateBusy||!confirm("Удалить шаблон «"+item.name+"»? Назначенные работы и текущий черновик останутся."))return;
 setTemplateBusy(true);
 try{const d=await api("homework-template-delete",{id:item.id});templates=d.templates||[];templateStatus("Шаблон удалён.");}catch(err){templateStatus(err.message);}
 finally{setTemplateBusy(false);}
}

function builderSnapshot(){return {version:1,studentId:builderOwner,title:$("hwTitle").value,due:$("hwDue").value,plan:bankRows(true),customTasks:window.OGECustomHomework.snapshot(),targets:builderTargets===null?null:[...builderTargets],savedAt:Date.now()};}
function validBuilder(saved){return saved?.version===1&&/^[a-f0-9]{64}$/.test(saved.studentId)&&Array.isArray(saved.plan)&&Array.isArray(saved.customTasks);}
function persistBuilders(next=builderDrafts,last=builderLast){practiceStorage.setItem(builderKey,JSON.stringify({version:2,last,drafts:[...next.values()]}));builderDrafts=next;builderLast=last;}
function renderDrafts(){
 if(!teacher()||hwPane!=="drafts")return;
 hwDraftsPane.replaceChildren();
 const head=e("div","hw-drafts-head");head.append(e("h3","","Черновики ДЗ"),e("span","muted","Сохранено в этом браузере"));hwDraftsPane.append(head);
 const entries=[...builderDrafts.values()].sort((a,b)=>b.savedAt-a.savedAt);
 if(!entries.length){hwDraftsPane.append(e("p","muted","Пока нет черновиков. Начните создавать ДЗ — оно сохранится автоматически."));return;}
 for(const item of entries){
  const pupil=pupilRows.find(p=>p.id===item.studentId),total=item.plan.reduce((n,r)=>n+Math.max(0,Number(r.count)||0),0)+item.customTasks.length;
  const row=e("div","hw-drafts-row"),info=e("div","hw-drafts-info"),actions=e("div","hw-drafts-actions");
  info.append(e("strong","",String(item.title||"").trim()||"Домашняя работа"),e("span","muted",(pupil?teacherStudentLabel(pupil):"Ученик недоступен")+" · "+total+" заданий"+(item.due?" · до "+dueText(item.due):"")),e("span","muted","Изменено: "+new Date(item.savedAt).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})));
  const resume=btn("primary","Продолжить",()=>{if(!switchBuilder(item.studentId))return;studentId=item.studentId;$("hwStudent").value=studentId;hwFilter="all";hwPage=0;setPane("build");updateBuilderUI();loadList();});resume.disabled=!pupil||busy||templateBusy;
  const remove=btn("secondary hw-drafts-remove","Удалить",()=>{if(busy||templateBusy||!confirm("Удалить этот черновик? Назначенные работы не изменятся."))return;if(item.studentId===builderOwner){if(!resetBuilder())status("Не удалось удалить черновик.");}else{if(!saveBuilderNow())return;try{const next=new Map(builderDrafts);next.delete(item.studentId);persistBuilders(next); }catch{status("Не удалось удалить черновик.");}}updateBuilderUI();renderDrafts();});remove.disabled=busy||templateBusy;
  actions.append(resume,remove);row.append(info,actions);hwDraftsPane.append(row);
 }
}
function updateBuilderUI(){
 if(!teacher())return;
 renderTemplates();syncPane();renderDrafts();
 const matching=!!studentId&&(!builderOwner||builderOwner===studentId);
 $("hwBuilder").hidden=!matching||!!work;
 const banner=$("hwBuilderDraft");banner.hidden=!!editing||!builderOwner||!!work;banner.classList.toggle("hw-draft-compact",matching);
 editHeading.textContent=editing?"Редактирование ДЗ":"Назначить домашнюю работу";editNotice.hidden=!editing;editCancel.hidden=!editing;editCancel.disabled=busy;$("hwTemplateSave").hidden=!!editing;$("hwAssign").textContent=editing?"Сохранить изменения":"Назначить ДЗ";
 if(editing)return;
 if(!builderOwner)return;
 const owner=pupilRows.find(p=>p.id===builderOwner),label=owner?teacherStudentLabel(owner):"Ученик недоступен";
 const total=bankRows().reduce((sum,r)=>sum+Math.max(0,Number(r.count)||0),0)+window.OGECustomHomework.count();
 $("hwDraftTitle").textContent=$("hwTitle").value.trim()||"Незавершённая домашняя работа";
 $("hwDraftInfo").textContent=label+" · "+total+" заданий";
 $("hwDraftStatus").textContent=builderSaveState||(window.OGECustomHomework.pending()?"Обрабатываем изображение…":"Черновик сохранён в этом браузере");
 $("hwDraftStatus").classList.toggle("hw-draft-error",builderSaveState.startsWith("Не удалось"));
 $("hwDraftResume").hidden=matching;$("hwDraftResume").disabled=busy||!owner;
 $("hwDraftTransfer").hidden=matching||!studentId;$("hwDraftTransfer").disabled=busy||!pupilRows.some(p=>p.id===studentId);
 $("hwDraftDelete").disabled=busy;
}
function saveBuilderNow(){
 clearTimeout(builderTimer);builderTimer=0;
 if(editing)return true;
 if(!teacher()||!builderOwner||!builderDirty||builderRestoring)return true;
 try{
  const next=new Map(builderDrafts);next.set(builderOwner,builderSnapshot());persistBuilders(next,builderOwner);
  builderDirty=false;builderSaveState=window.OGECustomHomework.pending()?"Черновик сохранён; скриншот ещё обрабатывается…":"Черновик сохранён в этом браузере";
  updateBuilderUI();return true;
 }catch{
  builderSaveState="Не удалось сохранить черновик. Освободите место в хранилище браузера и не закрывайте страницу.";updateBuilderUI();return false;
 }
}
function touchBuilder(){
 if(editing){if(!builderRestoring)editing.dirty=true;return;}
 if(!teacher()||builderRestoring||busy||(!builderOwner&&(!active||!studentId)))return;
 if(!builderOwner)builderOwner=studentId;builderDirty=true;builderSaveState=window.OGECustomHomework.pending()?"Обрабатываем скриншот…":"Сохраняем изменения…";
 updateBuilderUI();clearTimeout(builderTimer);builderTimer=setTimeout(saveBuilderNow,180);
}
function hydrateBuilder(){
 if(!teacher()||builderLoaded)return;builderLoaded=true;
 try{
  const saved=JSON.parse(practiceStorage.getItem(builderKey)||"null");
  if(saved?.version===2&&Array.isArray(saved.drafts)){builderDrafts=new Map(saved.drafts.filter(validBuilder).map(d=>[d.studentId,d]));builderLast=builderDrafts.has(saved.last)?saved.last:"";}
  else{const old=JSON.parse(practiceStorage.getItem(legacyBuilderKey)||"null");if(validBuilder(old)){builderDrafts.set(old.studentId,old);builderLast=old.studentId;try{persistBuilders();practiceStorage.removeItem(legacyBuilderKey);}catch{status("Не удалось перенести старый черновик. Освободите место в браузере.");}}}
  if(!studentId&&builderLast)studentId=builderLast;
  restoreBuilder(studentId);
 }catch{builderSaveState="Не удалось прочитать черновик.";}
 finally{builderRestoring=false;builderDirty=false;planTotal();updateBuilderUI();}
}
function restoreBuilder(who){
 const saved=builderDrafts.get(who);
 builderRestoring=true;builderDirty=false;
 try{
  builderOwner=saved?who:"";builderTargets=Array.isArray(saved?.targets)?saved.targets.filter(x=>/^[a-f0-9]{64}$/.test(x)):null;
  $("hwTitle").value=typeof saved?.title==="string"?saved.title.slice(0,100):"";
  $("hwDue").value=typeof saved?.due==="string"?saved.due:"";
  $("hwPlan").replaceChildren();
  for(const row of (saved?.plan||[]).slice(0,30))if(Number.isInteger(row?.exam)&&row.exam>=1&&row.exam<=25)addPlan(row.exam,row);
  window.OGECustomHomework.restore(saved?.customTasks||[]);
  builderSaveState=saved?"Черновик восстановлен":"";
 }finally{builderRestoring=false;}
 planTotal();
}
function switchBuilder(who){
 if(editing)return who===editing.studentId;
 if(who===builderOwner||(!builderOwner&&!builderDrafts.has(who)))return true;
 if(window.OGECustomHomework.pending()){status("Дождитесь загрузки скриншота.");return false;}
 if(!saveBuilderNow())return false;
 restoreBuilder(who);return true;
}
function resetBuilder(){
 if(window.OGECustomHomework.pending()){status("Дождитесь загрузки скриншота.");return false;}
 clearTimeout(builderTimer);builderTimer=0;
 try{const next=new Map(builderDrafts);next.delete(builderOwner);persistBuilders(next,builderLast===builderOwner?"":builderLast);}catch{return false;}
 restoreBuilder("");planTotal();updateBuilderUI();return true;
}
function lockBuilder(on){$("hwBuilder").inert=on;$("hwBuilder").setAttribute("aria-busy",String(on));updateBuilderUI();}

const custom=t=>t.kind==="custom",maxPoints=t=>custom(t)?t.points:t.exam<=19?1:2,manual=t=>custom(t)?!t.auto:t.exam>19,longAnswer=t=>custom(t)||t.exam>19;
const totalOf=h=>h.tasks.reduce((s,t)=>s+maxPoints(t),0);
const points=h=>h.results?.reduce((s,r)=>s+(r.score??0),0)||0;
const waiting=h=>h.results?.some(r=>r.score===null);
function date(t){return new Date(t).toLocaleDateString("ru-RU");}
function dueText(s){return s?s.split("-").reverse().join("."):"без срока";}
function hideWork(){work=null;taskEpoch++;hwPane="list";$("hwWork").hidden=true;$("hwList").hidden=false;if(teacher()){$("hwTeacher").hidden=false;updateBuilderUI();}if(student())$("hwStudentView").hidden=false;}
function leave(){saveBuilderNow();active=false;epoch++;taskEpoch++;$("homeworkView").hidden=true;$("homeworkNav").classList.remove("active");}
function open(){
  active=true;epoch++;hwPane=editing&&teacher()?"build":"list";if(editing&&teacher())studentId=editing.studentId;hwFilter="all";hwPage=0;sectionRequest++;lazyStatus("");show(false);
  for(const id of ["practiceView","progressView","teacherView","cloudView","mistakesView","examView"])$(id).hidden=true;
  for(const id of ["practiceNav","progressNav","teacherNav","accountNav","mistakesNav","examNav"])$(id).classList.remove("active");
  $("homeworkView").hidden=false;$("homeworkNav").classList.add("active");$("hwGuest").hidden=teacher()||student();$("hwTeacher").hidden=!teacher();$("hwStudentView").hidden=!student();$("hwWork").hidden=true;$("hwList").hidden=false;work=null;listReady=false;status("");$("hwList").replaceChildren();
  $("hwSubtitle").textContent=teacher()?"Назначение работ отдельным ученикам":student()?"Твои персональные домашние работы":"Персональные работы";
  if(teacher()){hydrateBuilder();if(!switchBuilder(studentId))studentId=builderOwner;updateBuilderUI();if(!templatesReady)loadTemplates();}
  const pending=teacher()?loadPupils():student()?loadList():Promise.resolve();
  window.scrollTo({top:0,behavior:"smooth"});return pending;
}
async function loadPupils(){
  const t=++epoch;status("Загружаем учеников…");
  try{
    const d=await api("students");if(!active||t!==epoch)return;
    pupilRows=d.students||[];const select=$("hwStudent");select.replaceChildren(opt("","Выберите ученика"));
    pupilRows.forEach(p=>select.append(opt(p.id,teacherStudentLabel(p))));
    if(!studentId&&typeof selectedStudentId!=="undefined")studentId=selectedStudentId;
    if(!pupilRows.some(p=>p.id===studentId))studentId="";
    if(!switchBuilder(studentId))studentId=builderOwner;
    select.value=studentId;updateBuilderUI();status(pupilRows.length?"":"Сначала создайте ученика в кабинете преподавателя.");
    if(studentId)await loadList();else{works=[];renderList();}
  }catch(err){if(active&&t===epoch)status(err.message);}
}
async function loadList(){
  const t=++epoch,who=studentId;listReady=false;renderList();status("Загружаем домашние работы…");
  if(teacher()&&!who){works=[];renderList();status("");return;}
  try{const d=await api("homework"+(teacher()?"?id="+encodeURIComponent(who):""));if(t!==epoch||!active)return;works=d.homeworks||[];listReady=true;renderList();status("");}
  catch(err){if(t===epoch&&active){works=[];listReady=false;renderList();status(err.message);}}
}
function renderList(){
 const list=$("hwList");list.replaceChildren();if(teacher()){planTotal();syncPane();}
 if(teacher()&&!studentId){list.append(e("div","exam-card hd-empty","Выберите ученика, чтобы увидеть его домашние работы."));return;}
 if(!listReady)return;
 const header=e("div","hd-list-tools"),count=e("strong","","Домашние работы: "+works.length+(teacher()?" / 40":""));header.append(count);
 if(teacher()&&works.length){const clear=btn("secondary hw-delete","Удалить все ДЗ",()=>deleteWorks(works.slice(),true));clear.disabled=busy;header.append(overflowMenu("Управление списком",[clear]));}
 list.append(header);
 const filters=e("div","hd-filters");filters.setAttribute("aria-label","Статус домашних работ");
 for(const [key,label] of [["all","Все"],["assigned","Ожидают"],["review","На проверке"],["checked","Проверены"]]){
  const n=key==="all"?works.length:works.filter(h=>workStatus(h)===key).length,b=btn("hd-filter hd-"+key,label+" · "+n,()=>{hwFilter=key;hwPage=0;renderList();list.querySelector('[data-filter="'+key+'"]')?.focus();});
  b.dataset.filter=key;b.setAttribute("aria-pressed",String(hwFilter===key));filters.append(b);
 }
 list.append(filters);
 const filtered=works.filter(h=>hwFilter==="all"||workStatus(h)===hwFilter).sort((a,b)=>b.created-a.created),limit=8,pages=Math.max(1,Math.ceil(filtered.length/limit));hwPage=Math.min(hwPage,pages-1);
 if(!filtered.length){list.append(e("div","exam-card hd-empty",works.length?"Нет работ с таким статусом.":teacher()?"У этого ученика пока нет домашних работ.":"Домашних работ пока нет."));return;}
 const stack=e("div","hd-work-list");
 for(const h of filtered.slice(hwPage*limit,(hwPage+1)*limit)){
  const state=workStatus(h),submitted=h.status==="submitted",card=e("div","exam-card hw-assignment hd-work-card"),info=e("div","hd-work-info"),name=e("h3","",h.title),flag=e("span","hd-status hd-"+state,state==="review"?"На проверке":state==="checked"?"Проверено":"Ожидает выполнения");
  info.append(name,flag,e("p","hd-work-meta",h.tasks.length+" "+pluralRu(h.tasks.length,["задание","задания","заданий"])+" · "+date(h.created)+" · срок: "+dueText(h.due)));
  if(submitted)info.append(e("p","hd-score",points(h)+" / "+totalOf(h)+" "+pluralRu(totalOf(h),["балл","балла","баллов"])+(waiting(h)?" (предварительно)":"")));
  const b=btn("primary hd-open-work",teacher()?(state==="review"?"Проверить":state==="checked"?"Результат":"Просмотреть"):(submitted?"Результат":"Открыть ДЗ"),()=>openWork(h));b.disabled=busy;
  const actions=e("div","hd-work-actions");actions.append(b);
  if(teacher()){if(!submitted){const edit=btn("secondary hw-edit-work","Редактировать",()=>openEdit(h));edit.disabled=busy||templateBusy;actions.append(edit);}const tpl=btn("secondary hw-template-from-work","Сохранить шаблон",()=>saveTemplate({studentId,homeworkId:h.id,title:h.title}));tpl.disabled=busy||templateBusy;const del=btn("secondary hw-delete","Удалить",()=>deleteWorks([h],false));del.disabled=busy;actions.append(overflowMenu("Действия: "+h.title,[tpl,del]));}
  card.append(info,actions);stack.append(card);
 }
 list.append(stack);
 if(pages>1){const pager=e("div","hd-pager"),prev=btn("secondary","← Назад",()=>{hwPage--;renderList();}),next=btn("secondary","Вперёд →",()=>{hwPage++;renderList();});prev.disabled=hwPage===0;next.disabled=hwPage>=pages-1;pager.append(prev,e("span","",hwPage*limit+1+"–"+Math.min(filtered.length,(hwPage+1)*limit)+" из "+filtered.length),next);list.append(pager);}
}
async function deleteWorks(items,all){
  if(!teacher()||!studentId||busy||!listReady||!items.length)return;
  const who=studentId,alias=teacherStudentLabel(pupilRows.find(p=>p.id===who))||"выбранного ученика";
  const ids=items.map(h=>h.id);
  if(!confirm((all?"Удалить все "+ids.length+" ДЗ ученика "+alias+"?":"Удалить ДЗ «"+items[0].title+"» у ученика "+alias+"?")+"\n\nРаботы, ответы и оценки по ним будут удалены без восстановления. Обычный прогресс тренажёра сохранится."))return;
  busy=true;epoch++;renderList();planTotal();$("hwStudent").disabled=true;$("hwRefreshTeacher").disabled=true;status("Удаляем домашние работы…");
  try{
    const d=await api("homework-delete",{studentId:who,ids});
    if(active&&teacher()&&studentId===who){works=d.homeworks||[];listReady=true;status(d.deleted?"Удалено работ: "+d.deleted+". Свободно мест: "+(40-works.length)+".":"Эти работы уже удалены.");}
  }catch(err){if(active&&studentId===who)status(err.message);}
  finally{busy=false;$("hwStudent").disabled=false;$("hwRefreshTeacher").disabled=false;if(active&&teacher()){renderList();planTotal();}}
}
function planTotal(){
  const sum=[...$("hwPlan").children].reduce((s,r)=>s+Math.max(0,Number(r.children[2].children[0].value)||0),0)+window.OGECustomHomework.count();
  compactEmpty.hidden=!!($("hwPlan").children.length||window.OGECustomHomework.count());
  $("hwTotal").textContent=sum+" / 30 заданий";$("hwCustomValidation").textContent=window.OGECustomHomework.validate();$("hwAssign").disabled=busy||templateBusy||(builderOwner&&builderOwner!==studentId)||sum<1||sum>30||!!window.OGECustomHomework.validate()||(teacher()&&(!studentId||!listReady));
  $("hwTemplateSave").disabled=busy||templateBusy||sum<1||sum>30||!!window.OGECustomHomework.validate()||(builderOwner&&builderOwner!==studentId)||!studentId;
  return sum;
}
async function openEdit(h){
 if(!teacher()||!studentId||busy||templateBusy||editing||h.status==="submitted")return;
 if(window.OGECustomHomework.pending()){status("Дождитесь загрузки скриншота.");return;}
 if(!saveBuilderNow())return;
 const who=studentId;busy=true;renderList();syncPicker();status("Открываем работу для редактирования…");
 try{
  const d=await api("homework-edit?studentId="+encodeURIComponent(who)+"&id="+encodeURIComponent(h.id));
  if(!active||studentId!==who||!teacher())return;
  if(!d.homework||!Array.isArray(d.plan)||!Array.isArray(d.customTasks))throw Error("Некорректные данные работы");
  editing={id:h.id,studentId:who,revision:d.homework.revision??0,dirty:false};
  builderRestoring=true;
  try{builderOwner=who;$("hwTitle").value=d.homework.title;$("hwDue").value=d.homework.due||"";$("hwPlan").replaceChildren();for(const row of d.plan)addPlan(row.exam,row);window.OGECustomHomework.restore(d.customTasks);}finally{builderRestoring=false;}
  editNotice.textContent="Изменения вступят в силу только после сохранения. Ответы на неизменённые задания сохранятся.";
  hwPane="build";updateBuilderUI();planTotal();status("");
 }catch(err){status(err.message);}
 finally{busy=false;updateBuilderUI();planTotal();renderList();}
}
function finishEdit(){
 const who=editing?.studentId;editing=null;restoreBuilder(who);hwPane="list";updateBuilderUI();planTotal();renderList();
}
function cancelEdit(){
 if(!editing||busy)return;
 if(editing.dirty&&!confirm("Отменить несохранённые изменения?"))return;
 finishEdit();status("Изменения отменены.");loadList();
}
async function saveEdit(){
 if(!editing||busy||!teacher()||studentId!==editing.studentId)return;
 const edit=editing,title=$("hwTitle").value.trim()||"Домашняя работа",due=$("hwDue").value,plan=bankRows(),customTasks=window.OGECustomHomework.collect(),validation=window.OGECustomHomework.validate();
 const total=planTotal();if(validation||total<1||total>30||plan.some(r=>!Number.isInteger(r.count)||r.count<1)){editNotice.textContent=validation||"Выберите от 1 до 30 заданий.";return;}
 busy=true;lockBuilder(true);planTotal();editNotice.textContent="Сохраняем изменения…";
 try{
  const fixedPlan=plan.some(r=>!r.ids)?sharedHomeworkPlan(plan,await loadGroupBankStatuses([edit.studentId])):plan;
  const d=await api("homework-edit",{studentId:edit.studentId,id:edit.id,revision:edit.revision,title,due,plan:fixedPlan,customTasks});
  if(!d?.homework?.id)throw Error("Сервер не подтвердил сохранение.");
  works=works.map(h=>h.id===edit.id?d.homework:h);finishEdit();status("Домашняя работа обновлена.");
 }catch(err){editNotice.textContent=err.message;status(err.message);}
 finally{busy=false;lockBuilder(false);planTotal();renderList();}
}

const bankTaskIds={"1":{"План участка":[1,2,3,4,5,6,7,8,9],"Квартиры":[10,11,12,13,14,15,16,17,18],"Деревни с клетками":[19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38],"Деревни без клеток":[39,40,41,42],"Тарифы":[43,44,45,46,47,48,49],"Шины":[50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71],"Печи":[72,73,74],"Листы бумаги":[75,76,77,78,79]},"2":{"План участка":[1,2,3,4,5,6,7,8,9],"Квартиры":[10,11,12,13,14,15,16,17,18],"Деревни с клетками":[19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38],"Деревни без клеток":[39,40,41,42],"Тарифы":[43,44,45,46,47,48,49],"Шины":[50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71],"Печи":[72,73,74],"Листы бумаги":[75,76,77,78,79]},"3":{"План участка":[1,2,3,4,5,6,7,8,9],"Квартиры":[10,11,12,13,14,15,16,17,18],"Деревни с клетками":[19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38],"Деревни без клеток":[39,40,41,42],"Тарифы":[43,44,45,46,47,48,49],"Шины":[50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71],"Печи":[72,73,74],"Листы бумаги":[75,76,77,78,79]},"4":{"План участка":[1,2,3,4,5,6,7,8,9],"Квартиры":[10,11,12,13,14,15,16,17,18],"Деревни с клетками":[19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38],"Деревни без клеток":[39,40,41,42],"Тарифы":[43,44,45,46,47,48,49],"Шины":[50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71],"Печи":[72,73,74],"Листы бумаги":[75,76,77,78,79]},"5":{"План участка":[1,2,3,4,5,6,7,8,9],"Квартиры":[10,11,12,13,14,15,16,17,18],"Деревни с клетками":[19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38],"Деревни без клеток":[39,40,41,42],"Тарифы":[43,44,45,46,47,48,49],"Шины":[50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71],"Печи":[72,73,74],"Листы бумаги":[75,76,77,78,79]},"6":{"Сложение и вычитание дробей":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21],"Умножение дробей":[22,23,24,25,26,27,28,29,30,31],"Деление дробей":[32,33,34,35,36,37,38,39,40,41,42],"Сложение десятичных дробей":[43,44,45,46,47,48,49,50,51],"Вычитание десятичных дробей":[52,53,54,55,56,57,58,59,60,61,62,63,64],"Умножение десятичных дробей":[65,66,67,68,69,70,71,72,73,74,75],"Деление десятичных дробей":[76,77,78,79,80,81,82,83,84,85,86,87],"Составные дроби":[88,89,90,91],"Общий знаменатель":[92,93,94,95]},"7":{"Обыкновенная дробь между целыми числами":["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8","1.9","1.10"],"Квадратный корень между целыми числами":["2.1","2.2","2.3","2.4","2.5","2.6","2.7","2.8","2.9","2.10","2.11","2.12","2.13"],"Число на отрезке":["3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","3.11","3.12","3.13","3.14","3.15","3.16","3.17","3.18","3.19","3.20","3.21","3.22","3.23"],"Дробь и числовой промежуток":["4.1","4.2","4.3","4.4","4.5","4.6","4.7","4.8","4.9","4.10","4.11","4.12","4.13","4.14"],"Число между двумя дробями":["5.1","5.2","5.3","5.4","5.5","5.6","5.7","5.8","5.9","5.10","5.11","5.12","5.13","5.14","5.15"],"Неравенства по координатной прямой":["6.1","6.2","6.3","6.4","6.5","6.6","6.7","6.8","6.9","6.10","6.11","6.12"],"Точка и обыкновенная дробь":["7.1","7.2","7.3","7.4","7.5","7.6","7.7","7.8","7.9","7.10"],"Точка и квадратный корень":["8.1","8.2","8.3","8.4","8.5","8.6","8.7","8.8","8.9"],"Отрицательная разность":["9.1","9.2","9.3","9.4","9.5","9.6","9.7"],"Положительная разность":["10.1","10.2","10.3","10.4","10.5"],"Знаки выражений по координатной прямой":["11.1","11.2","11.3","11.4","11.5","11.6","11.7","11.8","11.9","11.10","11.11","11.12"],"Дробь на отрезке от 0 до 1":["12.1","12.2","12.3","12.4","12.5","12.6","12.7","12.8","12.9","12.10","12.11","12.12","12.13","12.14","12.15","12.16","12.17"],"Дробь на числовой прямой с целыми делениями":["13.1","13.2","13.3","13.4","13.5","13.6","13.7","13.8","13.9","13.10","13.11","13.12","13.13"],"Порядок десятичных чисел":["14.1","14.2","14.3","14.4","14.5","14.6","14.7","14.8","14.9","14.10","14.11","14.12","14.13"]},"8":{"Свойства степеней с одной переменной":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28],"Дробь со степенями":[29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69],"Корень из дроби со степенями":[70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92],"Корень из произведения степеней с коэффициентом":[93,94,95,96,97,98,99,100,101,102],"Корень из произведения степеней":[103,104,105,106,107,108,109,110,111,112,113,114],"Корень из квадрата суммы или разности":[115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133],"Сумма и разность корней в произведении":[134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156],"Произведение квадратных корней":[157,158,159,160,161,162,163,164,165,166,167,168],"Дроби с иррациональными знаменателями":[169,170,171,172],"Дроби с квадратными корнями":[173,174,175,176,177,178,179,180,181,182],"Квадрат корня в дроби":[183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202],"Произведение корней с коэффициентами":[203,204,205,206,207],"Корень из степени":[208,209,210,211,212],"Дроби и свойства степеней":[213,214,215,216,217],"Степень степени и отрицательный показатель":[218,219,220,221,222,223,224,225,226,227],"Степени и дроби с числовым основанием":[228,229,230,231,232,233,234,235,236,237],"Отрицательные степени в дробях":[238,239,240,241,242,243,244,245,246,247],"Степень произведения и дроби":[248,249,250,251,252,253,254,255,256,257],"Дроби с отрицательными степенями":[258,259,260,261,262,263,264,265,266,267]},"9":{"Линейные уравнения без скобок":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"Линейное уравнение с одной скобкой":[31,32,33,34,35,36,37,38,39,40],"Раскрытие двух скобок":[41,42,48,53,56,61,64,65,68,70],"Раскрытие скобок и приведение подобных":[43,44,46,49,50,52,54,59,63,69],"Скобки и переменная в обеих частях":[45,47,51,55,57,58,60,62,66,67],"Неполное квадратное: x² = a":[71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],"Неполное квадратное: ax² = bx":[91,92,93,94,95,96,97,98,99,100],"Полные квадратные уравнения":[101,102,103,104,105,106,107,108,109,110,111]},"10":{"Чашки":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],"Экзаменационные билеты":[20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35],"Такси":[36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53],"Исправность ручек":[54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72],"Ручки разных цветов":[73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],"Спортсмены":[91,92,93,94,95,96,97,98,99],"Фонарики":[100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117],"Пазлы":[118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],"Два броска кубика":[136,137,138],"Монета":[139,140,141,142,143,144,145,146,147,148],"Карандаши без возвращения":[149,150,151,152,153,154,155,156,157,158],"Маркеры":[159,160,161,162,163,164,165,166,167,168],"Равновозможные исходы":[169,170,171,172,173,174,175,176,177,178],"Круги Эйлера: точки":[179,180,181,182,183,184,185,186,187,188],"Круги Эйлера: вероятности точек":[189,190,191,192,193,194,195,196,197,198,199],"Круги Эйлера: число исходов":[200,201,202,203,204,205,206,207,208],"Круги Эйлера: вероятности областей":[209,210,211,212,213,214,215,216,217,218],"Деревья вероятностей":[219,220,221,222,223,224,225,226,227,228]},"11":{"Линейная функция: знаки k и b":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],"Линейные функции: формулы и графики":[27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49],"Разные функции: формулы и графики":[50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76],"Квадратичная функция: знаки a и c":[77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102]},"12":{"Потенциальная энергия":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],"Температура: Фаренгейт → Цельсий":[25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46],"Кинетическая энергия":[47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68],"Сила Архимеда":[69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89],"Температура: Цельсий → Фаренгейт":[90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110],"Стоимость колодца":[111,112,113,114,115,116,117,118,119,120,121,122,123,124],"Центростремительное ускорение":[125,126,127,128,129,130,131,132,133,134],"Мощность электрического тока":[135,136,137,138,139,140,141,142,143,144,145],"Площадь четырёхугольника":[146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],"Энергия конденсатора":[166]},"13":{"Линейные неравенства":[1,2,3,4,5,6,7,8,9,10,11,12],"Системы неравенств: интервалы":[13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34],"Системы неравенств: числовая прямая":[35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56],"Метод интервалов: запись ответа":[57,58,59,60,61,62,63,64,65,66,67,68],"Метод интервалов: числовая прямая":[69,70,71,72,73,74,75,76,77,78,79,80],"Неравенства с квадратом: запись ответа":[81,82,83,84,85,86,87,88,89,90,91,92],"Неравенства с квадратом: числовая прямая":[93,94,95,96,97,98,99,100,101,102,103,104],"Квадратные неравенства без свободного члена: интервалы":[105,106,107,108,109,110,111,112,113,114,115,116],"Квадратные неравенства без свободного члена: числовая прямая":[117,118,119,120,121,122,123,124,125,126,127,128],"Определение неравенства по числовой прямой":[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150]},"14":{"Амфитеатр: число мест в ряду":[1,2,3,4,5,6,7,8,9,10,11,12],"Амфитеатр: общее число мест":[13,14,15,16,17,18,19,20,21,22,23,24],"Амфитеатр: известны два ряда":[25,26,27,28,29,30,31,32,33,34,35,36],"Движение поезда":[37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58],"Торможение: путь за несколько секунд":[59,60,61,62,63,64,65,66],"Торможение: путь до остановки":[67,68,69,70,71,72,73,74,75,76,77,78],"Охлаждение вещества":[79,80,81,82,83,84,85,86,87,88,89,90],"Путь падающего камня":[91],"Рост массы колонии":[92,93,94,95,96,97,98,99,100,101,102],"Отскоки мяча":[103,104,105,106,107,108,109,110,111,112,113],"Радиоактивный распад":[114,115,116,117,118,119,120,121,122,123,124]},"15":{"Сумма углов":[1,2,3,4,5,6,7,8,9,10,11,12],"Внешний угол":[13,14,15,16,17,18,19,20,21,22],"Медиана: отрезки":[23,24,25,26,27,28,29,30,31,32,33,34],"Медиана: углы":[35,36,37,38,39,40,41,42,43,44],"Биссектриса: деление угла":[45,46,47,48,49,50,51,52,53,54,55,56],"Биссектриса: равные отрезки":[57,58,59,60,61,62,63,64,65,66],"Высота и углы":[67,68,69,70,71,72,73,74,75,76],"Средняя линия":[77,78,79,80,81,82,83,84,85,86,87,88],"Равнобедренный треугольник":[89,90,91,92,93,94,95,96,97,98,99,100],"Площадь по высоте":[101,102,103,104,105,106,107,108,109,110],"Площадь по синусу":[111,112,113,114,115,116,117,118,119,120],"Теорема Пифагора: катет":[121,122,123,124,125,126,127,128,129,130,131,132],"Теорема Пифагора: гипотенуза":[133,134,135,136,137,138,139,140,141,142,143,144],"Площадь прямоугольного треугольника":[145,146,147,148,149,150,151,152,153,154,155,156],"Острые углы":[157,158,159,160,161,162,163,164,165,166,167,168],"Синус угла":[169,170,171,172,173,174,175,176,177,178],"Косинус угла":[179,180,181,182,183,184,185,186,187,188],"Тангенс угла":[189,190,191,192,193,194,195,196,197,198],"Катет по синусу":[199,200,201,202,203,204,205,206,207,208],"Катет по тангенсу":[209,210,211,212,213,214,215,216,217,218],"Катет по косинусу":[219,220,221,222,223,224,225,226,227,228],"Равносторонний: высота":[229,230,231,232],"Равносторонний: сторона по высоте":[233,234,235,236],"Равносторонний: медиана":[237,238,239,240],"Равносторонний: сторона по медиане":[241,242,243,244],"Равносторонний: биссектриса":[245,246,247,248],"Равносторонний: сторона по биссектрисе":[249,250,251,252]},"16":{"Вписанная в равносторонний треугольник: радиус":[1,2,3,4,5,6,7,8,9,10,11,12,13,14],"Вписанная в равносторонний треугольник: сторона":[15,16,17,18,19,20,21,22,23,24,25,26,27,28],"Площадь треугольника по радиусу":[29,30,31,32,33,34,35,36,37,38,39,40,41,42],"Описанная около прямоугольного треугольника: катет BC":[43,44,45,46,47],"Описанная около прямоугольного треугольника: катет AC":[48,49,50,51,52,53,54,55,56],"Описанная около прямоугольного треугольника: угол":[57,58,59,60,61,62,63,64,65,66,67,68,69,70],"Описанная окружность: теорема синусов":[71,72,73,74,75,76,77,78,79,80,81,82,83,84],"Центральный и вписанный углы":[85,86,87,88,89,90,91,92,93,94,95,96,97,98],"Описанная около равностороннего треугольника: сторона":[99,100,101,102,103,104,105,106,107,108,109,110,111,112],"Описанная около равностороннего треугольника: радиус":[113,114,115,116,117,118,119,120,121,122,123,124,125,126],"Сторона по расстоянию от центра":[127,128,129,130,131,132,133,134,135,136],"Радиус по двум катетам":[137,138,139,140,141,142,143,144,145,146],"Вписанная в квадрат: радиус":[147,148,149,150,151,152,153,154,155,156,157,158,159,160],"Площадь описанного квадрата":[161,162,163,164,165,166,167,168,169,170,171,172,173,174],"Вписанная в квадрат: диагональ":[175,176,177,178,179,180,181,182,183,184],"Вписанная в ромб: радиус":[185,186,187,188,189,190,191,192,193],"Описанная около квадрата: сторона":[194,195,196,197,198,199,200,201,202,203],"Описанная около квадрата: радиус":[204,205,206,207,208,209,210,211,212,213],"Диаметры: центральный угол":[214,215,216,217,218,219,220,221,222,223],"Диаметры: вписанный угол":[224,225,226,227,228,229,230,231,232,233],"Вписанный угол при диаметре":[234,235,236,237,238,239,240,241,242,243],"Угол между касательными":[244,245,246],"Вписанный четырёхугольник: противоположные углы":[247,248,249,250,251,252,253,254,255,256],"Вписанный четырёхугольник: угол ABD":[257,258,259,260,261,262,263,264,265,266],"Вписанный четырёхугольник: угол ABC":[267,268,269,270,271,272,273,274,275,276],"Площадь вписанного прямоугольника":[277,278,279,280,281,282,283,284,285,286],"Вписанная трапеция: угол B":[287,288,289,290,291,292,293,294,295,296],"Вписанная трапеция: угол C":[297,298,299,300,301,302,303,304,305,306],"Описанный четырёхугольник: сторона":[307,308,309,310,311,312,313,314,315,316,317,318,319,320],"Описанная трапеция: основание":[321,322,323,324,325,326,327,328,329,330],"Вписанная в трапецию: высота":[331,332,333,334,335,336,337,338,339,340],"Вписанная в прямоугольную трапецию: высота":[341,342,343,344,345,346,347,348,349,350,351,352,353,354],"Вписанная в равнобедренную трапецию: высота":[355,356,357,358,359,360,361,362,363,364,365,366,367,368],"Квадрат и окружность: площадь":[369,370,371,372,373,374,375,376,377,378,379,380]},"17":{"Параллелограмм: меньший угол":[1,2,3,4,5],"Параллелограмм: больший угол":[6,7,8,9,10],"Ромб: меньший угол":[11,12,13,14,15],"Ромб: больший угол":[16,17,18,19,20],"Ромб: угол между стороной и диагональю":[21,22,23,24,25,26,27,28,29,30],"Параллелограмм: диагональ и углы":[31,32,33,34,35,36,37,38,39,40],"Параллелограмм: биссектриса":[41,42,43,44,45,46,47,48,49,50],"Равнобедренная трапеция: углы":[51,52,54,58,60,61,63,67,68,70],"Равнобедренная трапеция: сумма углов":[53,55,56,57,59,62,64,65,66,69],"Прямоугольная трапеция: углы":[71,72,73,74,75,76,77,78,79,80],"Прямоугольник: угол между диагоналями":[81,82,83,84,85,86,87,88,89,90],"Квадрат: диагональ":[91,92,93,94,95,96,97,98,99,100],"Прямоугольник: диагонали":[101,102,103,104,105,106,107,108,109],"Параллелограмм: диагонали":[110,111,112,113,114,115,116,117,118,119],"Трапеция: средняя линия":[120,121,122,123,124,125,126,127,128,129],"Трапеция: диагональ и средняя линия":[130,131,132,133,134,135,136,137,138],"Площадь параллелограмма по рисунку":[139,140,141,142,143,144,145,146],"Площадь трапеции":[147,148,149,150,151,152,153,154,155,156],"Площадь равнобедренной трапеции":[157,158,159,160,161,162],"Высоты параллелограмма":[163,164,165,166,167,168,169,170,171,172],"Площадь ромба":[173,174,175,176,177,178,179,180,181,182],"Высота ромба":[183,184,185,186,187,188,189,190,191,192],"Основание трапеции по рисунку":[193,194,195,196,197],"Трапеция: высота и отрезки основания":[198,199,200,201,202,203,204,205,206],"Ромб: высота и диагональ":[207,208,209,210,211,212,213,214,215,216,217],"Площадь ромба по диагонали и тангенсу":[218,219,220,221,222,223,224,225,226,227],"Ромб: перпендикуляр к стороне":[228,229,230,231,232,233,234,235,236,237],"Трапеция: диагональ и боковые стороны":[238,239,240,241,242,243,244,245,246,247],"Ромб: меньшая диагональ":[248,249,250],"Трапеция: угол между диагональю и основанием":[251,252,253],"Трапеция: диагональ-биссектриса":[254,255,256],"Трапеция: высота по диагонали":[257,258,259]},"18":{"Площадь треугольника":[1,2,3,4,5,6,7,8],"Площадь параллелограмма":[9,10,11,12,13,14],"Площадь трапеции":[15,16,17,18,19],"Площадь ромба":[20,21,22,23,24],"Длина катета":[25,26,27,28,29],"Диагональ ромба":[30,31,32,33,34],"Средняя линия треугольника":[35,36,37,38,39],"Средняя линия трапеции":[40,41,42,43,44],"Расстояние между точками":[45,46,47,48,49],"Длина отрезка":[50,51,52,53,54],"Отношение отрезков":[55,56,57,58,59],"Отношение площадей кругов":[60,61,62,63,64],"Отношение площадей кругов: округление":[65,66,67,68,69]},"19":{"Одно верное утверждение":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88],"Несколько верных утверждений":[89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151]},"20":{"Дробно-рациональные неравенства":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],"Неравенства с квадратом и корнем":[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"Уравнения четвёртой степени":[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53],"Кубические уравнения: группировка":[54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74],"Уравнения с квадратным корнем":[75,76,77,78,79,80,81,82,83,84,85,86],"Уравнения: разложение на множители":[87,88,89,90,91,92,93,94,95,96,97,98],"Системы уравнений":[99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131],"Сумма квадратов":[132,133,134,135,136,137,138,139,140,141,142,143],"Дробные уравнения: замена переменной":[144,145,146,147,148,149,150,151,152,153,154,155],"Значение выражения":[156,157,158,159,160,161,162,163,164,165,166,167],"Неравенства: произведение множителей":[168,169,170,171,172,173],"Неравенства: произведение квадратных трёхчленов":[174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191],"Неравенства с x в знаменателе":[192,193,194,195,196,197],"Дробно-рациональные неравенства: разложение":[198,199,200,201,202,203,204,205,206,207,208,209],"Сравнение дробей":[210,211,212,213,214,215],"Дробное неравенство с x²":[216,217,218,219,220,221],"Неравенства с кратным корнем":[222,223,224,225,226,227]},"21":{"Моторная лодка: разница времени":[1,2,3,4,5,6,7,8,9,10,11],"Баржа: путь по течению и против течения":[12,13,14,15,16,17,18,19,20,21],"Движение между пристанями":[22,23,24,25,26,27,28,29,30],"Теплоход со стоянкой":[31,32,33,34,35,36,37,38,39,40],"Велосипедист: изменение скорости":[41,42,43,44,45,46,47,48,49,50],"Велосипедисты: встречное движение":[51,52,53,54,55,56,57,58,59,60],"Автомобильный пробег":[61,62,63,64,65,66,67,68,69],"Два автомобиля: разные скорости на участках":[70,71,72,73,74,75,76,77,78,79],"Бегуны на круговой трассе":[80,81,82,83,84,85,86,87,88],"Средняя скорость: три участка":[89,90,91,92,93,94,95,96,97,98],"Средняя скорость: две половины пути":[99,100,101,102,103,104,105,106,107,108],"Поезд и пешеход":[109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],"Смеси и растворы":[129,130,131,132,133,134,135,136,137,138],"Свежие и высушенные фрукты":[139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158],"Производительность рабочих":[159,160,161,162,163,164,165,166,167,168],"Наполнение ёмкости трубами":[169,170,171,172,173,174,175,176,177,178]},"22":{"Кусочная линейная функция: две точки":[1,2,3,4,5,6,7,8,9,10],"Парабола и гипербола: одна или две точки":[11,12,13,14,15,16,17,18],"Парабола и гипербола: одна точка":[19,20],"Парабола и прямая: две точки":[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],"Квадратичная функция с модулем: три точки":[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],"Модуль в произведении: две точки":[61,62,63,64,65,66,67,68,69,70],"Модуль и квадратичное выражение: две точки":[71,72,73,74,75,76,77,78,79,80],"Дробь с модулем: нет общих точек":[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],"Дробная функция и y = kx: одна точка":[102,103,104,105,106,107,108,109,110,111],"Гипербола с выколотой точкой и y = kx":[112,113,114,115,116,117,118,119,120,121],"Гипербола с выколотой точкой и y = m":[122,123,124,125,126,127,128,129,130,131],"Дробь с модулем и y = kx: нет общих точек":[132,133,134,135,136,137,138,139],"Модуль параболы: максимум пересечений":[140,141,142,143,144,145,146,147,148,149],"Сумма дробей и модуль: одна точка":[150,151,152,153,154,155,156,157,158]},"23":{"Параллелограмм: биссектриса и периметр":[1,2,3,4,5,6,7,8,9,10],"Ромб: углы по диагонали и расстоянию до стороны":[11,12,13,14,15,16,17,18,19,20],"Ромб: высота и отрезки стороны":[21,22,23,24,25,26,27,28,29,30],"Высота к гипотенузе по двум катетам":[31,32,33,34,35],"Высота к гипотенузе по катету и гипотенузе":[36,37,38,39,40],"Трапеция: пересечение биссектрис":[41,42,43,44,45,46,47,48,49,50],"Подобие: прямая, параллельная стороне треугольника":[51,52,53,54,55,56,57,58,59,60],"Подобие: отрезки на параллельных прямых":[61,62,63,64,65,66,67,68,69,70],"Прямоугольный треугольник: катет и проекция":[71,72,73,74,75,76,77,78,79,80],"Трапеция: боковая сторона по углам":[81,82,83,84,85,86,87,88,89,90],"Трапеция: отрезок, параллельный основаниям":[91,92,93,94,95,96,97,98,99,100],"Хорды окружности: расстояние до центра":[101,102,103,104,105],"Хорды окружности: длина хорды":[106,107,108,109,110],"Окружность на высоте: найти PK":[111,112,113,114,115],"Окружность на высоте: найти BH":[116,117,118,119,120],"Окружность через вершины B и C: известен AK":[121,122,123,124,125],"Окружность через вершины B и C: известен AP":[126,127,128,129,130],"Касательная к окружности: найти AC":[131,132,133,134,135],"Касательная к окружности: найти диаметр":[136,137,138,139,140],"Описанная окружность: сторона по углам и радиусу":[141,142,143,144,145,146,147,148,149,150],"Медиана к гипотенузе":[151,152]},"24":{"Биссектрисы четырёхугольника: равноудалённость":[1,2,3,4],"Биссектрисы параллелограмма: середина стороны":[5,6,7,8],"Вписанный четырёхугольник: подобие треугольников":[9,10],"Трапеция: площадь треугольника с вершиной на середине стороны":[11,12],"Параллелограмм: доказательство биссектрисы":[13,14,15,16,17,18,19,20],"Трапеция: площади и средняя линия":[21,22,23],"Трапеция: равенство площадей при пересечении диагоналей":[24,25],"Трапеция: подобие по диагонали":[26,27,28,29,30,31,32,33,34,35],"Параллелограмм: прямая через центр и равные отрезки":[36,37,38,39],"Вписанный четырёхугольник: равенство углов":[40,41,42,43],"Параллелограмм: площади с внутренней точкой":[44,45],"Остроугольный треугольник: высоты и равенство углов":[46,47,48,49,50,51],"Тупоугольный треугольник: высоты и подобие":[52,53,54],"Пересекающиеся окружности: перпендикулярность":[55,56,57,58],"Две окружности: внутренняя общая касательная":[59,60]},"25":{"Треугольник: перпендикулярные биссектриса и медиана":[2,3,4,5,6,7,8,9,10],"Биссектриса и высота: радиус описанной окружности":[11,12,13,14,15,16,17,18,19,20],"Треугольник: перпендикуляр к радиусу описанной окружности":[21,22,23,24,25,26,27,28,29,30],"Полуокружность на стороне треугольника: ортоцентр":[31,32,33,34,35,36,37,38,39,40],"Окружность через две точки и касательная":[41,42,43,44,45,46,47,48,49,50,51,52],"Параллелограмм: биссектрисы и площадь":[53,54,55,56,57,58,59,60,61,62],"Параллелограмм: вписанная окружность в треугольнике":[63,64,65,66,67,68,69,70,71,72],"Прямоугольная трапеция и касательная окружность":[73,74,75,76,77,78,79,80,81,82],"Равнобедренная трапеция с вписанной окружностью":[83,84,85,86,87,88,89,90,91,92],"Трапеция: сумма углов 90° и касательная окружность":[93,94,95,96,97,98,99,100,101,102],"Трапеция: отрезки между серединами сторон":[103,104,105,106,107,108,109,110,111,112],"Трапеция: биссектриса и площадь":[113,114,115,116,117,118,119,120,121,122],"Четырёхугольник: равноудалённая от вершин середина стороны":[123,124,125,126,127,128,129,130,131,132],"Вписанный четырёхугольник: угол между диагоналями":[133,134,135,136,137,138,139,140,141,142],"Внешнее касание двух окружностей и общие касательные":[143,144,145,146,147,148,149,150,151,152],"Равнобедренный треугольник: вписанная и вневписанная окружности":[153]}};
let lastBankExam=6,lastBankGroup="";
const bankStatusLabels={new:"Новое задание",correct:"Решено верно",wrong:"Решено неверно",partial:"Решено частично",assigned:"Уже назначалось",seen:"Просмотрено",unknown:"Нет данных"};
async function loadBankStatuses(id){
 const data=await api("homework-task-status?id="+encodeURIComponent(id));
 if(!data?.statuses||typeof data.statuses!=="object"||Array.isArray(data.statuses))throw Error("Не удалось получить статусы");
 return new Map(Object.entries(data.statuses).filter(([,v])=>["correct","wrong","partial","assigned","seen"].includes(v)));
}
async function loadGroupBankStatuses(ids){
 const maps=[];for(let i=0;i<ids.length;i+=4)maps.push(...await Promise.all(ids.slice(i,i+4).map(loadBankStatuses)));
 return maps;
}
function openBankPicker(editRow=null,initialExam=lastBankExam,initialGroup=lastBankGroup,showSelected=false){
 if(!teacher()||busy||templateBusy||!studentId||(builderOwner&&builderOwner!==studentId))return;
 const pool=new Map();
 for(let n=1;n<=25;n++)for(const [group,ids] of Object.entries(bankTaskIds[n]||{}))for(const id of ids)pool.set(n+":"+id,{exam:n,id,group});
 const fixedRows=[...$("hwPlan").children].filter(r=>r.dataset.fixedIds),replaced=new Set(fixedRows);
 if(editRow)replaced.add(editRow);
 let slots=30-window.OGECustomHomework.count();
 for(const r of $("hwPlan").children)if(!replaced.has(r))slots-=Math.max(0,Number(r.children[2].children[0].value)||0);
 slots=Math.max(0,Math.floor(slots));
 const selected=new Set();
 for(const r of fixedRows){const n=Number(r.children[0].children[0].value);for(const id of JSON.parse(r.dataset.fixedIds)){const key=n+":"+id;if(pool.has(key))selected.add(key);}}
 const originalCount=selected.size,originalStudent=studentId;
 let examNum=Number(initialExam)||6,groupName=initialGroup||"",page=0,selectedOnly=!!showSelected,epoch=0,statusFilter="all",statuses=null,statusLoading=false,statusFailed=false;
 const dialog=e("dialog","hw-bank-dialog hw-unified-dialog");
 dialog.setAttribute("aria-label","Конструктор домашнего задания");
 const header=e("div","hw-bank-header"),heading=e("div"),title=e("h2","","Выбор заданий из банка"),subtitle=e("p","hw-bank-subtitle");
 heading.append(title,subtitle);
 const close=btn("secondary hw-bank-close","×",()=>dialog.close());close.setAttribute("aria-label","Закрыть");header.append(heading,close);
 const nav=e("div","hw-unified-nav"),numbers=e("div","hw-unified-numbers");numbers.setAttribute("role","group");numbers.setAttribute("aria-label","Номера ОГЭ");
 const numberButtons=new Map();
 for(let n=1;n<=25;n++){
  const button=btn("hw-unified-number","",()=>{examNum=n;groupName="";selectedOnly=false;page=0;search.value="";updateGroups();render();});button.dataset.exam=n;button.title="№"+n+" · "+topics[n-1];button.append(e("span","","№"+n),e("small","hw-unified-number-count"));numbers.append(button);numberButtons.set(n,button);
 }
 const groupRow=e("div","hw-prototype-mobile"),groupToggle=btn("secondary hw-prototype-toggle","Темы",()=>toggleTopics(!split.classList.contains("mobile-topics-open")));
 groupToggle.setAttribute("aria-controls","hwPrototypePanel");groupToggle.setAttribute("aria-expanded","false");groupRow.append(groupToggle);nav.append(numbers,groupRow);
 const split=e("div","hw-picker-split"),sidebar=e("aside","hw-prototype-panel"),panelHead=e("div","hw-prototype-heading"),topicSearch=e("input","hw-prototype-search"),topicList=e("div","hw-prototype-list"),main=e("div","hw-picker-main");
 sidebar.id="hwPrototypePanel";const panelTitle=e("strong","","Прототипы");panelHead.append(panelTitle,btn("secondary hw-prototype-back","К задачам",()=>toggleTopics(false)));topicSearch.type="search";topicSearch.placeholder="Найти прототип";topicSearch.setAttribute("aria-label","Поиск прототипа");topicList.setAttribute("role","group");topicList.setAttribute("aria-label","Прототипы выбранного номера");sidebar.append(panelHead,topicSearch,topicList);split.append(sidebar,main);
 const topicButtons=new Map();
 function toggleTopics(open){split.classList.toggle("mobile-topics-open",open);groupToggle.setAttribute("aria-expanded",String(open));if(open)topicSearch.focus();}
 const controls=e("div","hw-bank-controls"),search=e("input","hw-bank-search");search.type="search";search.placeholder="Номер задачи или тема";search.setAttribute("aria-label","Поиск заданий");
 const only=btn("secondary hw-bank-only","Выбранные · 0",()=>{selectedOnly=!selectedOnly;page=0;search.value="";toggleTopics(false);render();});only.setAttribute("aria-pressed","false");
 controls.append(search,only);
 const statusBar=e("div","hw-bank-statusbar"),statusFilters=e("div","hw-bank-status-filters"),statusContext=e("span","hw-bank-status-context"),statusRetry=btn("secondary hw-bank-status-retry","Обновить",fetchStatuses);
 statusContext.setAttribute("role","status");statusContext.setAttribute("aria-live","polite");statusFilters.setAttribute("role","group");statusFilters.setAttribute("aria-label","Фильтр по статусу задания");
 const statusButtons=new Map();
 for(const [key,label] of [["all","Все"],["new","Новые"],["wrong","С ошибками"],["assigned","Назначались"],["correct","Верные"]]){
   const b=btn("hw-bank-status-filter",label,()=>{statusFilter=key;selectedOnly=false;page=0;render();});b.dataset.status=key;statusButtons.set(key,b);statusFilters.append(b);
 }
 statusBar.append(statusFilters,statusContext,statusRetry);
 const statusFor=key=>statuses?(statuses.get(key)||"new"):"unknown";
 const pupilLabel=teacherStudentLabel(pupilRows.find(p=>p.id===originalStudent))||"Выбранный ученик";
 async function fetchStatuses(){
   if(statusLoading)return;statusLoading=true;statusFailed=false;statuses=null;statusFilter="all";render();
   try{const data=await loadBankStatuses(originalStudent);if(!dialog.isConnected||studentId!==originalStudent||!teacher())return;statuses=data;}
   catch{statusFailed=true;}
   finally{statusLoading=false;if(dialog.isConnected&&studentId===originalStudent&&teacher())render();}
 }
 const content=e("div","hw-bank-content"),cards=e("div","hw-bank-grid");content.append(cards);
 const footer=e("div","hw-bank-footer"),pagination=e("div","hw-bank-pagination"),label=e("span","hw-bank-page");
 const prev=btn("secondary","←",()=>{page--;render();});prev.setAttribute("aria-label","Предыдущая страница");
 const next=btn("secondary","→",()=>{page++;render();});next.setAttribute("aria-label","Следующая страница");
 pagination.append(prev,label,next);
 const actions=e("div","hw-bank-actions"),summary=e("span","hw-bank-summary"),done=btn("primary hw-bank-apply","Сохранить выбор",()=>{
  if(selected.size>slots||(!selected.size&&!originalCount)||studentId!==originalStudent||!teacher()||busy)return;
  // Keep the remaining random and custom rows; only replace the manual selection.
  const planned=[];
  for(const key of selected){const item=pool.get(key),last=planned[planned.length-1];if(last&&last.exam===item.exam&&last.group===item.group){last.ids.push(item.id);last.count++;}else planned.push({exam:item.exam,group:item.group,count:1,ids:[item.id]});}
  for(const r of replaced)r.remove();
  for(const row of planned)addPlan(row.exam,row);
  lastBankExam=examNum;lastBankGroup=groupName;planTotal();touchBuilder();dialog.close();
 });
 actions.append(summary,done);footer.append(pagination,actions);main.append(controls,statusBar,content);dialog.append(header,nav,split,footer);document.body.append(dialog);
 function updateGroups(){
  const groups=bankTaskIds[examNum]||{};if(groupName&&!Object.hasOwn(groups,groupName))groupName="";
  topicSearch.value="";drawGroups();toggleTopics(false);
 }
 function drawGroups(){
  const groups=bankTaskIds[examNum]||{},q=topicSearch.value.trim().toLocaleLowerCase("ru").replace(/ё/g,"е");
  topicButtons.clear();topicList.replaceChildren();
  const entries=[["",Object.values(groups).flat().length],...Object.entries(groups).map(([name,ids])=>[name,ids.length])];
  for(const [name,count] of entries){
   if(q&&!(name||"Все темы").toLocaleLowerCase("ru").replace(/ё/g,"е").includes(q))continue;
   const b=btn("hw-prototype-option","",()=>{groupName=name;selectedOnly=false;page=0;search.value="";toggleTopics(false);render();});
   b.append(e("span","hw-prototype-name",name||"Все темы"),e("small","hw-prototype-count",count));topicButtons.set(name,b);topicList.append(b);
  }
  if(!topicButtons.size)topicList.append(e("p","hw-bank-empty","Нет подходящих прототипов."));
  refreshTopics();
 }
 function refreshTopics(){
  panelTitle.textContent="Прототипы №"+examNum;
  const groups=bankTaskIds[examNum]||{},counts=new Map();
  for(const key of selected){const item=pool.get(key);if(!item||item.exam!==examNum)continue;counts.set(item.group,(counts.get(item.group)||0)+1);counts.set("",(counts.get("")||0)+1);}
  for(const [name,b] of topicButtons){const active=!selectedOnly&&groupName===name,total=name?(groups[name]?.length||0):Object.values(groups).flat().length,count=counts.get(name)||0;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));b.classList.toggle("has-selection",count>0);b.lastElementChild.textContent=count?count+" / "+total:String(total);}
  groupToggle.textContent=(selectedOnly?"Темы №"+examNum:"№"+examNum+" · "+(groupName||"Все темы"))+" ▾";
 }
 topicSearch.oninput=drawGroups;
 function refresh(){
  summary.textContent="Выбрано "+selected.size+" / "+slots;
  done.textContent=selected.size?"Сохранить выбор ("+selected.size+")":originalCount?"Очистить выбор":"Добавить задания";done.disabled=selected.size>slots||(!selected.size&&!originalCount);
  only.textContent=selectedOnly?"К банку заданий":"Выбранные · "+selected.size;only.setAttribute("aria-pressed",String(selectedOnly));
  for(const [key,b] of statusButtons){b.disabled=key!=="all"&&!statuses;b.setAttribute("aria-pressed",String(!selectedOnly&&statusFilter===key));}
  statusContext.textContent=pupilLabel+(statusLoading?" · Загружаем статусы…":statusFailed?" · Статусы недоступны":" · По сохранённым данным");
  statusRetry.hidden=!statusFailed;
  const counts=new Map();for(const key of selected){const n=pool.get(key).exam;counts.set(n,(counts.get(n)||0)+1);}
  for(const [n,button] of numberButtons){button.classList.toggle("active",n===examNum&&!selectedOnly);button.classList.toggle("has-selection",counts.has(n));button.setAttribute("aria-pressed",String(n===examNum&&!selectedOnly));button.setAttribute("aria-label","Номер "+n+(counts.has(n)?", выбрано "+counts.get(n):""));button.lastElementChild.textContent=counts.get(n)||"";}
  refreshTopics();
  for(const card of cards.querySelectorAll(".hw-bank-card")){
   const key=card.dataset.key,checked=selected.has(key),check=card.querySelector("input[type=checkbox]");
   card.classList.toggle("is-selected",checked);check.checked=checked;check.disabled=!checked&&(card.dataset.ready!=="yes"||selected.size>=slots);
  }
 }
 async function draw(card,item,body,token){
  body.replaceChildren(e("p","hw-bank-loading","Загрузка задания…"));
  try{
   const data=await window.OGEQuestionUI.load(item.exam,item.id);
   if(token!==epoch||!card.isConnected)return;if(!data)throw Error("Задание недоступно");
   body.replaceChildren();window.OGEQuestionUI.draw(body,data,item.exam,{editable:false});card.dataset.ready="yes";refresh();
  }catch(error){if(token!==epoch||!card.isConnected)return;body.replaceChildren(e("p","hw-bank-loading","Не удалось загрузить задание"),btn("secondary","Повторить",()=>draw(card,item,body,token)));refresh();}
 }
 function render(){
  const token=++epoch,q=search.value.trim().toLowerCase().replace(/ё/g,"е");
  const source=selectedOnly?[...selected].map(key=>[key,pool.get(key)]):[...pool].filter(([,item])=>item.exam===examNum&&(!groupName||item.group===groupName));
  const filtered=source.filter(([key,item])=>{
   const state=statusFor(key);
   const match=selectedOnly||statusFilter==="all"||state===statusFilter||(statusFilter==="wrong"&&state==="partial");
   return match&&(!q||String(item.id).includes(q)||item.group.toLowerCase().replace(/ё/g,"е").includes(q)||("№"+item.exam)===q);
  });
  subtitle.textContent=selectedOnly?"Выбранные задачи из всех номеров · "+filtered.length:"№"+examNum+" · "+(groupName||topics[examNum-1])+" · "+filtered.length+" заданий";
  const size=6,pages=Math.max(1,Math.ceil(filtered.length/size));page=Math.max(0,Math.min(page,pages-1));label.textContent=(page+1)+" / "+pages;prev.disabled=page===0;next.disabled=page===pages-1;
  cards.replaceChildren();content.scrollTop=0;
  for(const [key,item] of filtered.slice(page*size,(page+1)*size)){
   const card=e("article","hw-bank-card");card.dataset.key=key;card.dataset.exam=item.exam;card.dataset.task=String(item.id);
   const top=e("div","hw-bank-card-top"),info=e("div"),checkLabel=e("label","hw-bank-check"),check=e("input");
   const state=statusFor(key),badge=e("span","hw-bank-task-status",statusLoading?"Загрузка статуса…":bankStatusLabels[state]);badge.dataset.status=state;
   info.append(e("strong","","№"+item.exam+" · Задача "+item.id),e("small","",item.group),badge);check.type="checkbox";checkLabel.append(check,e("span","","Выбрать"));
   check.onchange=()=>{if(check.checked&&selected.size<slots)selected.add(key);else selected.delete(key);if(selectedOnly&&!check.checked)render();else refresh();};
   top.append(info,checkLabel);const body=e("div","hw-bank-question");card.append(top,body);cards.append(card);draw(card,item,body,token);
  }
  if(!filtered.length)cards.append(e("p","hw-bank-empty",selectedOnly?"Нет выбранных заданий.":"Задания не найдены."));
  refresh();
 }
 search.oninput=()=>{page=0;render();};dialog.addEventListener("close",()=>{epoch++;dialog.remove();},{once:true});
 updateGroups();dialog.showModal();fetchStatuses();close.focus({preventScroll:true});
}

function addPlan(n=6,initial=null){
  if($("hwPlan").children.length>=30)return;
  const row=e("div","hw-plan-row"),a=e("label","","Номер"),b=e("label","","Прототип"),c=e("label","","Кол-во"),exam=e("select"),group=e("select"),count=e("input");
  for(let i=1;i<=25;i++)exam.append(opt(i,"№"+i));exam.value=String(n);
  count.type="number";count.min="1";count.max="30";count.value=initial&&typeof initial.count==="string"?initial.count.slice(0,3):initial&&Number.isFinite(initial.count)?String(initial.count):"5";
  function groups(){const entries=catalog[exam.value];group.replaceChildren(opt("","Все прототипы"));for(const [g,num] of Object.entries(entries))group.append(opt(g,g+" ("+num+")"));group.value="";refreshSummary();planTotal();}
  const fixedNote=e("div","hw-fixed-note hw-bank-row"),fixedText=e("span","hw-bank-row-text"),buttons=e("div","hw-bank-row-buttons");
  const choose=btn("secondary hw-fixed-release hw-bank-open","Выбрать задания",()=>openBankPicker(row,Number(exam.value),group.value));
  const release=btn("secondary hw-fixed-release","Случайный подбор",()=>{clearFixed();planTotal();touchBuilder();});
  buttons.append(choose,release);fixedNote.append(fixedText,buttons);
  const summary=e("div","hw-compact-row"),summaryNum=e("span","hw-compact-num"),summaryInfo=e("div","hw-compact-info"),summaryTitle=e("strong","hw-compact-title"),summaryMeta=e("span","hw-compact-meta"),summaryCount=e("span","hw-compact-count"),summaryActions=e("div","hw-compact-row-actions");
  const pencil=btn("secondary hw-compact-pencil","✎",()=>setExpanded(!row.classList.contains("is-expanded"))),remove=btn("secondary hw-compact-remove","×",()=>{row.remove();planTotal();touchBuilder();});
  remove.setAttribute("aria-label","Удалить прототип");remove.title="Удалить";
  summaryInfo.append(summaryTitle,summaryMeta);summaryActions.append(pencil,remove);summary.append(summaryNum,summaryInfo,summaryCount,summaryActions);
  function refreshSummary(){const ids=row.dataset.fixedIds?JSON.parse(row.dataset.fixedIds):null;
    summaryNum.textContent="№"+exam.value;summaryTitle.textContent=group.value||"Все прототипы";summaryMeta.textContent=ids?"Вручную · № "+ids.join(", "):"Случайный подбор · сначала новые";summaryMeta.title=summaryMeta.textContent;summaryTitle.title=summaryTitle.textContent;summaryCount.textContent=count.value||"—";row.classList.toggle("is-fixed-row",!!ids);
  }
  function setExpanded(open){if(open)for(const other of compactList.querySelectorAll(".hw-plan-row,.hw-custom-card"))if(other!==row)other.compactSetExpanded?.(false);
    row.classList.toggle("is-expanded",open);pencil.textContent=open?"✓":"✎";pencil.title=open?"Свернуть настройки":"Настроить прототип";pencil.setAttribute("aria-expanded",String(open));pencil.setAttribute("aria-label",pencil.title);if(open)revealCompactRow(row);
  }
  row.compactSetExpanded=setExpanded;
  function refreshMode(){const ids=row.dataset.fixedIds?JSON.parse(row.dataset.fixedIds):null;count.readOnly=!!ids;fixedNote.classList.toggle("is-fixed",!!ids);release.hidden=!ids;
    choose.textContent=ids?"Изменить выбор":"Выбрать задания";
    fixedText.textContent=ids?"Выбрано вручную: "+ids.length+" · № "+ids.join(", "):"Случайный подбор · сначала новые";
    refreshSummary();
  }
  function clearFixed(){delete row.dataset.fixedIds;refreshMode();}
  exam.onchange=()=>{clearFixed();groups();touchBuilder();};group.onchange=()=>{clearFixed();planTotal();touchBuilder();};count.oninput=()=>{refreshSummary();planTotal();touchBuilder();};
  a.append(exam);b.append(group);c.append(count);
  const oldRemove=btn("secondary","×",()=>{row.remove();planTotal();touchBuilder();});oldRemove.hidden=true;row.append(a,b,c,oldRemove,fixedNote,summary);$("hwPlan").append(row);groups();if(initial&&[...group.options].some(o=>o.value===initial.group))group.value=initial.group;
  if(Array.isArray(initial?.ids)&&initial.ids.length===Number(count.value))row.dataset.fixedIds=JSON.stringify(initial.ids);
  refreshMode();setExpanded(!initial);planTotal();
}
// Resolve random rows once, preserving the selected bank IDs and avoiding duplicates.
function sharedHomeworkPlan(plan,statusMaps=[]){
  const used=new Set();for(const r of plan)for(const id of r.ids||[]){const key=r.exam+":"+id;if(used.has(key))throw Error("В работе повторяются задания.");used.add(key);}
  return plan.map(r=>{
    const groups=bankTaskIds[r.exam]||{},pool=r.group?groups[r.group]||[]:Object.values(groups).flat();
    const byId=new Map(pool.map(id=>[String(id),id]));
    if(r.ids){if(r.ids.length!==r.count||r.ids.some(id=>!byId.has(String(id))))throw Error("Проверьте выбранные задания.");return {...r,ids:r.ids.map(id=>byId.get(String(id)))};}
    const available=[...byId.values()].filter(id=>!used.has(r.exam+":"+id));
    if(available.length<r.count)throw Error("Недостаточно разных задач в выбранном прототипе.");
    // Prioritize tasks that are new for the greatest number of recipients, randomizing ties.
    const ranked=new Map();
    for(const id of available){const key=r.exam+":"+id,rank=statusMaps.reduce((n,map)=>n+Number(map.has(key)),0);if(!ranked.has(rank))ranked.set(rank,[]);ranked.get(rank).push(id);}
    const ids=[];for(const rank of [...ranked.keys()].sort((a,b)=>a-b)){const group=ranked.get(rank);while(group.length&&ids.length<r.count){const id=group.splice(Math.floor(Math.random()*group.length),1)[0];used.add(r.exam+":"+id);ids.push(id);}if(ids.length===r.count)break;}return {...r,ids};
  });
}
function assign(){
  if(!teacher()||busy||templateBusy||!studentId||(builderOwner&&builderOwner!==studentId)||document.querySelector(".hw-assign-dialog[open]"))return;
  const title=$("hwTitle").value.trim()||"Домашняя работа",due=$("hwDue").value,sourcePlan=bankRows(),customTasks=window.OGECustomHomework.collect(),validation=window.OGECustomHomework.validate();
  if(validation){status(validation);return;}
  const total=planTotal();if((!sourcePlan.length&&!customTasks.length)||sourcePlan.some(r=>!Number.isInteger(r.count)||r.count<1)||total>30){status("Выберите от 1 до 30 заданий.");return;}
  const owner=studentId, pupils=pupilRows.slice(),available=pupils.filter(p=>!(p.id===owner&&listReady&&works.length>=40));
  const selection=new Set((builderTargets===null?[owner]:builderTargets).filter(id=>available.some(p=>p.id===id))),results=new Map();let sending=false,submitted=false,sharedPlan=null,successCount=0,ambiguous=0,cleared=true;
  function rememberTargets(){builderTargets=[...selection];touchBuilder();saveBuilderNow();}
  const dialog=e("dialog","hw-assign-dialog"), header=e("div","hw-assign-header"),heading=e("div"),h=e("h2","","Назначить домашнее задание"),meta=e("p","muted",title+" · "+total+" заданий"),close=btn("secondary hw-assign-close","×",()=>dialog.close());close.setAttribute("aria-label","Закрыть");h.id="hw-assign-title";dialog.setAttribute("aria-labelledby",h.id);heading.append(h,meta);header.append(heading,close);
  const controls=e("div","hw-assign-controls"),search=e("input","hw-assign-search"),allLabel=e("label","hw-assign-all"),all=e("input");search.type="search";search.placeholder="Имя или номер ученика";search.setAttribute("aria-label","Поиск ученика");all.type="checkbox";allLabel.append(all,e("span","","Выбрать всех"));controls.append(search,allLabel);
  const list=e("div","hw-assign-list"),notice=e("p","hw-assign-notice muted");notice.setAttribute("role","status");notice.setAttribute("aria-live","polite");
  const footer=e("div","hw-assign-footer"),count=e("strong","hw-assign-count"),cancel=btn("secondary","Отмена",()=>dialog.close()),send=btn("primary","Назначить",run);footer.append(count,cancel,send);dialog.append(header,controls,list,notice,footer);document.body.append(dialog);
  if(sourcePlan.some(r=>!r.ids))notice.textContent="Сначала подберём новые задания для всех выбранных учеников. Если их мало, используем ранее встречавшиеся.";
  const rowById=new Map();
  for(const p of pupils){
    const row=e("label","hw-assign-row"),input=e("input"),name=e("span","hw-assign-name",teacherStudentLabel(p)),state=e("span","hw-assign-row-status");input.type="checkbox";input.value=p.id;row.append(input,name,state);list.append(row);rowById.set(p.id,{row,input,state,name,p});
    input.onchange=()=>{if(input.checked)selection.add(p.id);else selection.delete(p.id);rememberTargets();render();};
  }
  const empty=e("p","muted hw-assign-empty","Ученики не найдены");list.append(empty);
  function render(){
    const q=search.value.trim().toLocaleLowerCase("ru");let visible=0;
    for(const [id,{row,input,state,name}] of rowById){const result=results.get(id),eligible=available.some(p=>p.id===id);row.hidden=!name.textContent.toLocaleLowerCase("ru").includes(q);if(!row.hidden)visible++;
      input.checked=selection.has(id);input.disabled=sending||!eligible||submitted;row.classList.toggle("is-selected",selection.has(id));row.dataset.result=result?.kind||"";state.textContent=result?.text||(!eligible?"Лимит 40 работ":"");}
    empty.hidden=visible!==0;all.checked=available.length>0&&available.every(p=>selection.has(p.id));all.indeterminate=selection.size>0&&!all.checked;all.disabled=sending||submitted||!available.length;search.disabled=sending;close.disabled=sending;cancel.disabled=sending;cancel.textContent=submitted?"Закрыть":"Отмена";
    const retryable=[...results].filter(([,r])=>r.kind==="failed").length;
    count.textContent=submitted?"Назначено: "+successCount+" из "+selection.size:"Выбрано: "+selection.size;
    send.textContent=sending?"Назначаем…":submitted?"Повторить для "+retryable:"Назначить ("+selection.size+")";
    send.hidden=submitted&&!retryable&&!sending;send.disabled=sending||(!submitted?!selection.size:!retryable);
  }
  search.oninput=render;all.onchange=()=>{if(all.checked)available.forEach(p=>selection.add(p.id));else selection.clear();rememberTargets();render();};
  dialog.addEventListener("cancel",ev=>{if(sending)ev.preventDefault();});
  dialog.addEventListener("close",()=>{
    dialog.remove();
    const failed=[...results].filter(([,r])=>r.kind==="failed").map(([id])=>id);
    if(submitted&&(failed.length||!successCount)){
      builderTargets=failed;builderRestoring=true;
      try{if(sharedPlan){$("hwPlan").replaceChildren();for(const row of sharedPlan)addPlan(row.exam,row);}}finally{builderRestoring=false;}
      builderDirty=true;cleared=saveBuilderNow();updateBuilderUI();planTotal();
    }else if(successCount){cleared=resetBuilder();if(active&&teacher()&&studentId===owner){hwFilter="all";hwPage=0;setPane("list");renderList();}}
    if(submitted&&active)status("Назначено: "+successCount+" из "+selection.size+"."+(failed.length?" Черновик сохранён для не получивших работу.":"")+(ambiguous?" Проверьте списки работ учеников с неподтверждённым результатом перед повторным назначением.":"")+(cleared?"":" Не удалось обновить черновик в браузере."));
  },{once:true});
  async function run(){
    if(sending||!teacher()||!active||studentId!==owner)return;
    const targets=pupils.filter(p=>selection.has(p.id)&&(!submitted||results.get(p.id)?.kind==="failed"));if(!targets.length)return;
    if(!sharedPlan){
      sending=true;busy=true;lockBuilder(true);planTotal();notice.textContent="Проверяем, какие задания уже встречались ученикам…";render();
      try{
        const maps=sourcePlan.some(r=>!r.ids)?await loadGroupBankStatuses(targets.map(p=>p.id)):[];
        sharedPlan=sharedHomeworkPlan(sourcePlan,maps);
      }catch(err){notice.textContent="Не удалось подобрать задания: "+err.message;return;}
      finally{sending=false;busy=false;lockBuilder(false);planTotal();render();}
    }
    if(!saveBuilderNow()){notice.textContent="Не удалось сохранить черновик перед назначением.";return;}submitted=true;sending=true;busy=true;lockBuilder(true);planTotal();notice.textContent="Назначаем работу…";render();
    try{
      for(const p of targets){
        results.set(p.id,{kind:"pending",text:"Назначаем…"});render();
        try{
          const d=await api("homework-create-fixed",{studentId:p.id,title,due,plan:sharedPlan,customTasks});
          if(!d?.homework?.id)throw Error("Сервер не подтвердил назначение");
          results.set(p.id,{kind:"success",text:"Назначено"});successCount++;
          if(active&&studentId===p.id&&!works.some(w=>w.id===d.homework.id)){works.unshift(d.homework);listReady=true;}
        }catch(err){
          const definite=[400,401,403,404,409,413,422].includes(Number(err.status));
          results.set(p.id,{kind:definite?"failed":"unknown",text:(definite?"Не назначено: ":"Не подтверждено: ")+(err.message||"Ошибка соединения")});if(!definite)ambiguous++;
        }render();
      }
      notice.textContent=successCount===selection.size?"Готово. Ученики получили одинаковую работу.":"Назначено: "+successCount+" из "+selection.size+". "+(ambiguous?"Проверьте неподтверждённые назначения перед повторной отправкой.":"Можно повторить отправку только тем, кому работа не назначена.");
    }finally{sending=false;busy=false;lockBuilder(false);planTotal();if(active&&teacher())renderList();render();}
  }
  render();dialog.showModal();search.focus();
}
function draftKey(h){return "oge-homework-draft-"+h.id;}
function taskKeys(h){return Array.isArray(h.taskKeys)&&h.taskKeys.length===h.tasks.length?h.taskKeys:h.tasks.map((_,i)=>h.id+":"+i);}
function keyedDraft(h,answers){return {version:2,entries:taskKeys(h).map((key,i)=>[key,answers[i]||""])};}
function restoreAnswers(h,saved){const old=Array.isArray(saved)?new Map(saved.map((a,i)=>[h.id+":"+i,a])):saved?.version===2&&Array.isArray(saved.entries)?new Map(saved.entries):new Map();return taskKeys(h).map((key,i)=>String(old.get(key)??"").slice(0,longAnswer(h.tasks[i])?500:80));}
function saveDraft(){if(!work||!student()||work.status==="submitted")return;try{practiceStorage.setItem(draftKey(work),JSON.stringify(keyedDraft(work,draft)));}catch{status("Не удалось сохранить черновик в браузере.");}}
function openWork(h,start=0,prior=null){
  work=h;current=Math.max(0,Math.min(h.tasks.length-1,Number.isInteger(start)?start:0));scoreDraft={};$("hwList").hidden=true;$("hwTeacher").hidden=true;setPicker(false);$("hwStudentView").hidden=true;$("hwWork").hidden=false;
  draft=h.tasks.map((t,i)=>h.results?.[i]?.answer||"");
  if(student()&&h.status!=="submitted")try{const d=prior||JSON.parse(practiceStorage.getItem(draftKey(h))||"null");draft=restoreAnswers(h,d);saveDraft();}catch{}
  $("hwWorkTitle").textContent=h.title;status("");renderWork();return showTask(current);
}
function renderWork(){
  if(!work)return;const submitted=work.status==="submitted",canSend=student()&&!submitted,canGrade=teacher()&&submitted&&work.tasks.some(manual);
  $("hwWorkCount").textContent=(submitted?points(work)+" / "+totalOf(work)+" баллов":draft.filter(a=>a.trim()).length+" / "+work.tasks.length+" заполнено");
  const grid=$("hwNumbers");grid.replaceChildren();
  work.tasks.forEach((t,i)=>{
    let cls="exam-number"+(current===i?" active":"");
    if(submitted){const score=work.results[i]?.score;cls+=score===null?" done":score>0?" right":" wrong";}else if(draft[i]?.trim())cls+=" done";
    const b=btn(cls,i+1,()=>showTask(i));b.title=custom(t)?"Своё задание":"Задание №"+t.exam;grid.append(b);
  });
  $("hwSubmitCard").hidden=!(canSend||canGrade);$("hwSubmitNote").textContent=canGrade?"Проверьте задания с ручной оценкой и сохраните выставленные баллы.":"Ответы сохраняются в браузере до отправки. После отправки изменять их нельзя.";$("hwSubmit").hidden=!(canSend||canGrade);$("hwSubmit").textContent=canGrade?"Сохранить баллы":"Отправить преподавателю";$("hwSubmit").disabled=busy;
  $("hwPrev").disabled=current===0;$("hwNext").disabled=current===work.tasks.length-1;
}
function setAnswer(value){
  if(!work||!student()||work.status==="submitted")return;
  draft[current]=String(value).slice(0,longAnswer(work.tasks[current])?500:80);saveDraft();renderWork();
}
async function showTask(i){
  if(!active||!work||i<0||i>=work.tasks.length)return;
  const t=++taskEpoch,h=work,item=h.tasks[i];current=i;renderWork();
  $("hwTaskTitle").textContent="Задание "+(i+1)+(custom(item)?" · Своё задание":" · №"+item.exam+" ОГЭ");
  $("hwTaskStatus").textContent="Загружаем задание…";$("hwQuestion").replaceChildren();$("hwAnswerArea").hidden=true;$("hwLongArea").hidden=true;$("hwFeedback").hidden=true;
  try{
    const q=custom(item)?null:await window.OGEQuestionUI.load(item.exam,item.task);if(!active||t!==taskEpoch||work!==h)return;
    const editable=student()&&h.status!=="submitted";
    if(custom(item)){const box=e("div","hw-custom-question");$("hwQuestion").append(box);await window.OGECustomHomework.draw(box,item,h.id,i,teacher()?studentId:"",taskKeys(h)[i]);if(!active||t!==taskEpoch||work!==h)return;}else window.OGEQuestionUI.draw($("hwQuestion"),q,item.exam,{editable,value:draft[i],onChoose:v=>{$("hwAnswer").value=v;setAnswer(v);}});
    $("hwTaskStatus").textContent="";
    if(editable){if(!longAnswer(item)){$("hwAnswerArea").hidden=false;$("hwAnswer").value=draft[i]||"";}else{$("hwLongArea").hidden=false;$("hwLong").value=draft[i]||"";}}
    if(h.status==="submitted"){
      const result=h.results[i],box=$("hwFeedback");box.replaceChildren();box.hidden=false;
      box.append(e("strong","",result.score===null?"Ожидает проверки":"Баллы: "+result.score+" / "+maxPoints(item)),e("p","","Ответ ученика: "+(result.answer||"—")));
      if(!custom(item)&&item.exam<=19&&teacher())box.append(e("p","","Правильный ответ: "+[q.answer,...(q.alternatives||[])].join(" или ")));
      if(custom(item)&&item.auto&&teacher())box.append(e("p","","Правильный ответ: "+(item.expected||"—")));
      if(manual(item)&&teacher()){
        if(custom(item)){}else if(q.answer!=null){const ref=e("div");ref.append(e("strong","","Ответ из банка:"));window.OGEQuestionUI.answer(ref,q,item.exam);box.append(ref);}else box.append(e("p","muted","В банке нет готового доказательства."));
        const label=e("label","","Оценка оформления и решения"),select=e("select");select.append(opt("","Не проверено"));for(let n=0;n<=maxPoints(item);n++)select.append(opt(String(n),n+" "+(n===1?"балл":n===2?"балла":"баллов")));
        select.value=scoreDraft[i]!==undefined?String(scoreDraft[i]):result.score===null?"":String(result.score);select.onchange=()=>{if(select.value==="")delete scoreDraft[i];else scoreDraft[i]=Number(select.value);};label.append(select);box.append(label);
      }
    }
  }catch(err){if(active&&t===taskEpoch){$("hwTaskStatus").textContent="Не удалось загрузить задание."; $("hwQuestion").append(btn("secondary","Повторить",()=>showTask(i)));console.error(err);}}
}
async function send(){
  if(busy||!work)return;const h=work,who=studentId;let action,body;
  if(teacher()&&h.status==="submitted"){
    if(!Object.keys(scoreDraft).length){status("Выберите баллы за задания с ручной проверкой.");return;}
    action="homework-grade";body={studentId:who,id:h.id,scores:scoreDraft};
  }else if(student()&&h.status!=="submitted"){
    const missing=draft.filter(x=>!x.trim()).length;
    if(!confirm((missing?"Без ответа: "+missing+". ":"")+"Отправить работу преподавателю? После отправки ответы нельзя изменить."))return;
    action="homework-submit";body={id:h.id,revision:h.revision??0,answers:draft};
  }else return;
  busy=true;renderWork();status("Сохраняем на сервере…");
  try{const d=await api(action,body);if(action==="homework-submit")try{practiceStorage.removeItem(draftKey(h));}catch{}
    works=works.map(x=>x.id===h.id?d.homework:x);
    if(active&&work===h){work=d.homework;scoreDraft={};draft=work.results.map(r=>r.answer);renderWork();await showTask(current);status(action==="homework-submit"?"Работа отправлена преподавателю.":"Баллы сохранены.");}
  }catch(err){if(active){
    if(action==="homework-submit"&&err.status===409&&work===h){
      try{const prior=keyedDraft(h,draft),d=await api("homework"),updated=d.homeworks?.find(x=>x.id===h.id);
        if(!active||work!==h)return;
        if(updated){works=d.homeworks;await openWork(updated,0,prior);status("Работа обновлена преподавателем. Ответы на прежние задания сохранены. Проверьте изменения и отправьте работу заново.");}
        else status("Работа больше не доступна.");
      }catch{status("Работа изменилась. Откройте её заново; ответы сохранены в браузере.");}
    }else status(err.message);
  }}finally{busy=false;renderWork();}
}
let navigationPromise=null;
$("homeworkNav").onclick=()=>{navigationPromise=open();return navigationPromise;};
$("hwLogin").onclick=()=>{$("accountNav").click();};
$("hwStudent").onchange=()=>{const next=$("hwStudent").value;if(!switchBuilder(next)){$("hwStudent").value=studentId;syncPicker();return;}studentId=next;hwFilter="all";hwPage=0;updateBuilderUI();works=[];listReady=false;renderList();loadList();};
$("hwDraftResume").onclick=()=>{if(!teacher()||busy||templateBusy||!pupilRows.some(p=>p.id===builderOwner))return;studentId=builderOwner;$("hwStudent").value=studentId;hwFilter="all";hwPage=0;updateBuilderUI();setPane("build");loadList();$("hwBuilder").scrollIntoView({behavior:"smooth",block:"start"});};
$("hwDraftTransfer").onclick=()=>{if(!teacher()||busy||templateBusy||!studentId||!builderOwner||!pupilRows.some(p=>p.id===studentId))return;const who=teacherStudentLabel(pupilRows.find(p=>p.id===studentId));if(!confirm("Перенести черновик к ученику "+who+"? Работа не будет назначена автоматически."))return;builderOwner=studentId;builderDirty=true;saveBuilderNow();updateBuilderUI();planTotal();};
$("hwDraftDelete").onclick=()=>{if(!teacher()||busy||templateBusy||!builderOwner||!confirm("Удалить незавершённый черновик? Уже назначенные работы останутся без изменений."))return;if(!resetBuilder()){builderSaveState="Не удалось удалить черновик из браузера.";updateBuilderUI();}};
$("hwTitle").oninput=$("hwDue").oninput=$("hwDue").onchange=touchBuilder;
window.addEventListener("pagehide",saveBuilderNow);document.addEventListener("visibilitychange",()=>{if(document.hidden)saveBuilderNow();});
window.addEventListener("beforeunload",event=>{if(teacher()&&builderOwner&&(!saveBuilderNow()||window.OGECustomHomework.pending()||busy||editing?.dirty)){event.preventDefault();event.returnValue="";}});
$("hwRefreshTeacher").onclick=loadPupils;$("hwRefresh").onclick=loadList;
$("hwAdd").onclick=()=>openBankPicker();$("hwRandomAdd").onclick=()=>{addPlan();touchBuilder();};$("hwAssign").onclick=()=>editing?saveEdit():assign();$("hwTemplateSave").onclick=()=>saveTemplate();$("hwTemplateRefresh").onclick=loadTemplates;
$("hwBack").onclick=()=>{hideWork();renderList();status("");};
$("hwPrev").onclick=()=>showTask(current-1);$("hwNext").onclick=()=>showTask(current+1);
$("hwAnswer").oninput=()=>setAnswer($("hwAnswer").value);
$("hwLong").oninput=()=>setAnswer($("hwLong").value);
$("hwSubmit").onclick=send;
for(const id of ["practiceNav","progressNav","teacherNav","accountNav","mistakesNav","examNav","cloudProgressLink"])$(id).addEventListener("click",leave);
// Fixed bank IDs: latest unresolved errors first, then unseen tasks from their prototypes.
function weakDraftPlan(numbers,events){
 const exams=[...new Set(numbers)].filter(n=>Number.isInteger(n)&&n>=1&&n<=19).slice(0,3);
 const history=Array.isArray(events)?events:[];
 const latest=new Map();
 for(const r of history){
  if(r?.kind!=="attempt"||!exams.includes(Number(r.exam))||![true,false,1,0].includes(r.correct))continue;
  const key=Number(r.exam)+":"+String(r.task),time=Number(r.stamp)||Date.parse(r.stamp)||0,old=latest.get(key);
  if(!old||time>old.time)latest.set(key,{correct:!!r.correct,time});
 }
 const plan=[];
 for(const exam of exams){
  const pool=Object.entries(bankTaskIds[exam]||{}).flatMap(([group,ids])=>ids.map(id=>({group,id,latest:latest.get(exam+":"+id)})));
  const errors=pool.filter(x=>x.latest&&!x.latest.correct).sort((a,b)=>b.latest.time-a.latest.time);
  const preferred=new Set(errors.map(x=>x.group));
  const unseen=pool.filter(x=>!x.latest).sort((a,b)=>Number(preferred.has(b.group))-Number(preferred.has(a.group)));
  // Never pick tasks already answered correctly if there are enough fresh or wrong tasks.
  const chosen=[...errors,...unseen].slice(0,4);
  const groups=new Map();
  for(const item of chosen){if(!groups.has(item.group))groups.set(item.group,[]);groups.get(item.group).push(item.id);}
  for(const [group,ids] of groups)plan.push({exam,group,count:ids.length,ids});
 }
 return plan;
}
window.OGEHomeworkNavigation={
  openWeakDraft:async(who,numbers,events)=>{
    if(!teacher()||editing||busy||templateBusy||!/^[a-f0-9]{64}$/.test(who)||!Array.isArray(numbers))return false;
    const plan=weakDraftPlan(numbers,events);if(!plan.length)throw Error("Не удалось подобрать новые задания по этим номерам.");
    hydrateBuilder();
    if(!saveBuilderNow())throw Error("Текущий черновик не удалось сохранить.");
    if(!switchBuilder(who))return false;
    if(builderOwner&&!confirm("Заменить черновик этого ученика подбором по слабым темам? Уже назначенные работы не изменятся.")){restoreBuilder(studentId);updateBuilderUI();return false;}
    studentId=who; $("homeworkNav").click();await navigationPromise;
    if(!active||!teacher()||studentId!==who||!pupilRows.some(p=>p.id===who))throw Error("Не удалось открыть выбранного ученика.");
    builderRestoring=true;
    try{
     builderOwner=who;builderTargets=null;$("hwTitle").value="Работа над слабыми темами";$("hwDue").value="";$("hwPlan").replaceChildren();
     window.OGECustomHomework.restore([]);for(const row of plan)addPlan(row.exam,row);
    }finally{builderRestoring=false;}
    builderDirty=true;saveBuilderNow();updateBuilderUI();planTotal();setPane("build");
    status("Подбор готов. Проверьте задания, при необходимости измените выбор и назначьте работу.");
    $("hwBuilder").scrollIntoView({behavior:"smooth",block:"start"});openBankPicker(null,plan[0].exam,"",true);
    return true;
  },

  openAssignment:async id=>{
    if(!student()||busy||!/^[a-zA-Z0-9_-]{22}$/.test(id))return false;
    if(active&&work?.id===id&&!$("homeworkView").hidden&&!$("hwWork").hidden)return true;
    $("homeworkNav").click();await navigationPromise;
    if(!active||!student()||!listReady)return false;
    const h=works.find(x=>x.id===id);if(!h){status("Эта домашняя работа больше не доступна.");return false;}
    await openWork(h);return true;
  },
  openSubmission:async (who,id)=>{
    if(!teacher()||editing||busy||!/^[a-f0-9]{64}$/.test(who)||!/^[a-zA-Z0-9_-]{22}$/.test(id))return false;
    studentId=who;$("homeworkNav").click();await navigationPromise;
    if(!active||!teacher()||!listReady||studentId!==who)return false;
    const h=works.find(x=>x.id===id&&x.status==="submitted");if(!h){status("Эта сданная работа больше не доступна.");return false;}
    await openWork(h);return true;
  },
  snapshot:()=>({studentId:teacher()?studentId:"",homeworkId:work?.id||"",current:work?current:0,pane:teacher()?hwPane:"list"}),
  restore:async saved=>{
    if(teacher()&&typeof saved?.studentId==="string"&&/^[a-f0-9]{64}$/.test(saved.studentId))studentId=saved.studentId;
    await open();
    if(!active)return;
    if(teacher()&&hwTabMap.has(saved?.pane))setPane(saved.pane);
    if(!listReady)return;
    const h=works.find(x=>x.id===saved?.homeworkId);
    if(h)await openWork(h,saved.current);
  }
};
window.OGECustomHomework.mount(()=>{planTotal();touchBuilder();});
planTotal();
})();

