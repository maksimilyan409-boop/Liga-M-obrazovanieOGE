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
let pupilRows=[],listReady=false,hwPane="list",hwFilter="all",hwPage=0;
const hwTabs=e("nav","hd-tabs"),hwBuildPane=e("section","hd-pane"),hwTemplatesPane=e("section","hd-pane"),hwTabMap=new Map();
hwTabs.setAttribute("role","tablist");hwTabs.setAttribute("aria-label","Домашние задания");hwBuildPane.id="hd-build";hwTemplatesPane.id="hd-templates";
const pupilCard=$("hwStudent").closest(".exam-card"),pupilSelect=$("hwStudent"),pupilLine=pupilSelect.parentElement;
pupilCard.classList.add("hd-pupil-card");pupilSelect.hidden=true;
const pupilPicker=e("div","hd-picker"),pupilToggle=btn("secondary hd-pupil-toggle","Выберите ученика",()=>setPicker(pupilPopup.hidden)),pupilPopup=e("div","hd-picker-popup"),pupilSearch=e("input","hd-pupil-search"),pupilOptions=e("div","hd-pupil-options");
pupilPopup.id="hd-pupil-popup";pupilPopup.hidden=true;pupilSearch.type="search";pupilSearch.placeholder="Имя или номер";pupilSearch.setAttribute("aria-label","Поиск ученика");pupilToggle.setAttribute("aria-expanded","false");pupilToggle.setAttribute("aria-controls",pupilPopup.id);pupilPopup.append(pupilSearch,pupilOptions);pupilPicker.append(pupilToggle,pupilPopup);pupilSelect.after(pupilPicker);pupilCard.querySelector("label").htmlFor="hd-pupil-toggle";pupilToggle.id="hd-pupil-toggle";
pupilSearch.oninput=renderPupilOptions;
function setPicker(open){if(open&&(busy||templateBusy||pupilSelect.disabled))return;pupilPopup.hidden=!open;pupilToggle.setAttribute("aria-expanded",String(open));if(open){pupilSearch.value="";renderPupilOptions();pupilSearch.focus();}}
function renderPupilOptions(){const q=pupilSearch.value.trim().toLocaleLowerCase("ru");pupilOptions.replaceChildren();
 const matching=pupilRows.filter(p=>teacherStudentLabel(p).toLocaleLowerCase("ru").includes(q));
 for(const p of matching){const b=btn("hd-pupil-option",teacherStudentLabel(p),()=>{if(busy||templateBusy||pupilSelect.disabled)return;pupilSelect.value=p.id;setPicker(false);pupilSelect.dispatchEvent(new Event("change",{bubbles:true}));pupilToggle.focus();});b.setAttribute("aria-current",String(p.id===studentId));pupilOptions.append(b);}
 if(!matching.length)pupilOptions.append(e("p","muted","Ученики не найдены"));
}
function syncPicker(){const p=pupilRows.find(p=>p.id===studentId);pupilToggle.textContent=p?teacherStudentLabel(p):"Выберите ученика";pupilToggle.disabled=busy||templateBusy||pupilSelect.disabled;if(!pupilPopup.hidden){if(pupilToggle.disabled)setPicker(false);else renderPupilOptions();}}
document.addEventListener("click",ev=>{if(!pupilPicker.contains(ev.target))setPicker(false);for(const menu of document.querySelectorAll(".hd-menu[open]"))if(!menu.contains(ev.target))menu.open=false;});
pupilPicker.addEventListener("keydown",ev=>{if(ev.key==="Escape"){setPicker(false);pupilToggle.focus();}else if(ev.key==="ArrowDown"&&ev.target===pupilSearch){ev.preventDefault();pupilOptions.querySelector("button")?.focus();}});
const builderEmpty=e("div","exam-card hd-empty","Выберите ученика, чтобы создать домашнюю работу.");
hwBuildPane.append(builderEmpty,$("hwBuilderDraft"),$("hwBuilder"));hwTemplatesPane.append($("hwTemplateLibrary"));
hwTemplatesPane.firstElementChild.open=true;
for(const [id,label,controls] of [["list","Домашние работы","hwList"],["build","Создать ДЗ","hd-build"],["templates","Шаблоны","hd-templates"]]){const b=btn("hd-tab",label,()=>setPane(id));b.id="hd-tab-"+id;b.setAttribute("role","tab");b.setAttribute("aria-controls",controls);hwTabs.append(b);hwTabMap.set(id,b);}
$("hwTeacher").append(hwTabs,hwBuildPane,hwTemplatesPane);
hwTabs.addEventListener("keydown",ev=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(ev.key))return;const keys=[...hwTabMap.keys()];let i=keys.indexOf(hwPane);i=ev.key==="Home"?0:ev.key==="End"?2:(i+(ev.key==="ArrowRight"?1:-1)+3)%3;ev.preventDefault();setPane(keys[i]);hwTabMap.get(keys[i]).focus();});
function syncPane(){const yes=teacher()&&!work;hwBuildPane.hidden=!yes||hwPane!=="build";hwTemplatesPane.hidden=!yes||hwPane!=="templates";if(teacher())$("hwList").hidden=!!work||hwPane!=="list";builderEmpty.hidden=!!studentId||!!builderOwner;
 for(const [id,b] of hwTabMap){b.setAttribute("aria-selected",String(hwPane===id));b.tabIndex=hwPane===id?0:-1;}
 const buildTab=hwTabMap.get("build");buildTab.textContent="Создать ДЗ";if(builderOwner)buildTab.append(e("span","hd-draft-dot","•"));syncPicker();}
function setPane(id){if(!hwTabMap.has(id)||!teacher())return;saveBuilderNow();hwPane=id;syncPane();if(id==="templates"&&!templatesReady)loadTemplates();if(id==="list")renderList();}
function pluralRu(n,forms){const a=Math.abs(n)%100,b=a%10;return forms[a>=11&&a<=14?2:b===1?0:b>=2&&b<=4?1:2];}
function workStatus(h){return h.status!=="submitted"?"assigned":waiting(h)?"review":"checked";}
function overflowMenu(label,items){const menu=e("details","hd-menu"),trigger=e("summary","hd-menu-trigger","⋯"),body=e("div","hd-menu-body");trigger.setAttribute("aria-label",label);trigger.title=label;body.append(...items);menu.append(trigger,body);menu.addEventListener("toggle",()=>{if(menu.open)for(const m of document.querySelectorAll(".hd-menu[open]"))if(m!==menu)m.open=false;});return menu;}

const builderKey="oge-homework-builder-draft-v1";
let builderOwner="",builderLoaded=false,builderRestoring=false,builderDirty=false,builderTimer=0,builderSaveState="";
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
  builderRestoring=true;builderOwner=target;$("hwTitle").value=t.title||t.name;$("hwDue").value="";$("hwPlan").replaceChildren();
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

function builderSnapshot(){return {version:1,studentId:builderOwner,title:$("hwTitle").value,due:$("hwDue").value,plan:bankRows(true),customTasks:window.OGECustomHomework.snapshot(),savedAt:Date.now()};}
function updateBuilderUI(){
 if(!teacher())return;
 renderTemplates();syncPane();
 const matching=!!studentId&&(!builderOwner||builderOwner===studentId);
 $("hwBuilder").hidden=!matching||!!work;
 const banner=$("hwBuilderDraft");banner.hidden=!builderOwner||!!work;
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
 if(!teacher()||!builderOwner||!builderDirty||builderRestoring)return true;
 try{
  practiceStorage.setItem(builderKey,JSON.stringify(builderSnapshot()));
  builderDirty=false;builderSaveState=window.OGECustomHomework.pending()?"Черновик сохранён; скриншот ещё обрабатывается…":"Черновик сохранён в этом браузере";
  updateBuilderUI();return true;
 }catch{
  builderSaveState="Не удалось сохранить черновик. Освободите место в хранилище браузера и не закрывайте страницу.";updateBuilderUI();return false;
 }
}
function touchBuilder(){
 if(!teacher()||builderRestoring||busy||(!builderOwner&&(!active||!studentId)))return;
 if(!builderOwner)builderOwner=studentId;builderDirty=true;builderSaveState=window.OGECustomHomework.pending()?"Обрабатываем скриншот…":"Сохраняем изменения…";
 updateBuilderUI();clearTimeout(builderTimer);builderTimer=setTimeout(saveBuilderNow,180);
}
function hydrateBuilder(){
 if(!teacher()||builderLoaded)return;builderLoaded=true;
 try{
  const saved=JSON.parse(practiceStorage.getItem(builderKey)||"null");
  if(!saved||saved.version!==1||!/^[a-f0-9]{64}$/.test(saved.studentId)||!Array.isArray(saved.plan)||!Array.isArray(saved.customTasks))return;
  builderRestoring=true;builderOwner=saved.studentId;
  $("hwTitle").value=typeof saved.title==="string"?saved.title.slice(0,100):"";
  $("hwDue").value=typeof saved.due==="string"?saved.due:"";
  $("hwPlan").replaceChildren();
  for(const row of saved.plan.slice(0,30)){if(Number.isInteger(row?.exam)&&row.exam>=1&&row.exam<=25)addPlan(row.exam,row);}
  window.OGECustomHomework.restore(saved.customTasks);
  builderSaveState="Черновик восстановлен";
 }catch{builderSaveState="Не удалось прочитать черновик.";}
 finally{builderRestoring=false;builderDirty=false;planTotal();updateBuilderUI();}
}
function resetBuilder(){
 clearTimeout(builderTimer);builderTimer=0;builderRestoring=true;builderDirty=false;
 try{practiceStorage.removeItem(builderKey);}catch{return false;}finally{builderRestoring=false;}
 builderOwner="";builderSaveState="";builderRestoring=true;
 $("hwTitle").value="";$("hwDue").value="";$("hwPlan").replaceChildren();window.OGECustomHomework.restore([]);addPlan();
 builderRestoring=false;planTotal();updateBuilderUI();return true;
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
  active=true;epoch++;hwPane="list";hwFilter="all";hwPage=0;sectionRequest++;lazyStatus("");show(false);
  for(const id of ["practiceView","progressView","teacherView","cloudView","mistakesView","examView"])$(id).hidden=true;
  for(const id of ["practiceNav","progressNav","teacherNav","accountNav","mistakesNav","examNav"])$(id).classList.remove("active");
  $("homeworkView").hidden=false;$("homeworkNav").classList.add("active");$("hwGuest").hidden=teacher()||student();$("hwTeacher").hidden=!teacher();$("hwStudentView").hidden=!student();$("hwWork").hidden=true;$("hwList").hidden=false;work=null;listReady=false;status("");$("hwList").replaceChildren();
  $("hwSubtitle").textContent=teacher()?"Назначение работ отдельным ученикам":student()?"Твои персональные домашние работы":"Персональные работы";
  if(teacher()){hydrateBuilder();if(!studentId&&builderOwner)studentId=builderOwner;updateBuilderUI();if(!templatesReady)loadTemplates();}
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
  if(teacher()){const tpl=btn("secondary hw-template-from-work","Сохранить шаблон",()=>saveTemplate({studentId,homeworkId:h.id,title:h.title}));tpl.disabled=busy||templateBusy;const del=btn("secondary hw-delete","Удалить",()=>deleteWorks([h],false));del.disabled=busy;actions.append(overflowMenu("Действия: "+h.title,[tpl,del]));}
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
  $("hwTotal").textContent=sum+" / 30 заданий";$("hwCustomValidation").textContent=window.OGECustomHomework.validate();$("hwAssign").disabled=busy||templateBusy||(builderOwner&&builderOwner!==studentId)||sum<1||sum>30||!!window.OGECustomHomework.validate()||(teacher()&&(!studentId||!listReady||works.length>=40));
  $("hwTemplateSave").disabled=busy||templateBusy||sum<1||sum>30||!!window.OGECustomHomework.validate()||(builderOwner&&builderOwner!==studentId)||!studentId;
  return sum;
}
function addPlan(n=6,initial=null){
  if($("hwPlan").children.length>=30)return;
  const row=e("div","hw-plan-row"),a=e("label","","Номер"),b=e("label","","Прототип"),c=e("label","","Кол-во"),exam=e("select"),group=e("select"),count=e("input");
  for(let i=1;i<=25;i++)exam.append(opt(i,"№"+i));exam.value=String(n);
  count.type="number";count.min="1";count.max="30";count.value=initial&&typeof initial.count==="string"?initial.count.slice(0,3):initial&&Number.isFinite(initial.count)?String(initial.count):"5";
  function groups(){const entries=catalog[exam.value];group.replaceChildren(opt("","Все прототипы"));for(const [g,num] of Object.entries(entries))group.append(opt(g,g+" ("+num+")"));group.value="";planTotal();}
  const fixedNote=e("div","hw-fixed-note"),fixedText=e("span","","Те же задачи из шаблона"),release=btn("secondary hw-fixed-release","Выбрать новые",()=>{clearFixed();planTotal();touchBuilder();});
  fixedNote.append(fixedText,release);fixedNote.hidden=true;
  function clearFixed(){delete row.dataset.fixedIds;fixedNote.hidden=true;}
  exam.onchange=()=>{clearFixed();groups();touchBuilder();};group.onchange=count.oninput=()=>{clearFixed();planTotal();touchBuilder();};
  a.append(exam);b.append(group);c.append(count);
  row.append(a,b,c,btn("secondary","×",()=>{row.remove();planTotal();touchBuilder();}),fixedNote);$("hwPlan").append(row);groups();if(initial&&[...group.options].some(o=>o.value===initial.group))group.value=initial.group;
  if(Array.isArray(initial?.ids)&&initial.ids.length===Number(count.value)){row.dataset.fixedIds=JSON.stringify(initial.ids);fixedNote.hidden=false;}
  planTotal();
}
async function assign(){
  if(busy||templateBusy||!studentId||(builderOwner&&builderOwner!==studentId))return;
  const title=$("hwTitle").value.trim()||"Домашняя работа",due=$("hwDue").value;
  const plan=bankRows();
  const customTasks=window.OGECustomHomework.collect(),validation=window.OGECustomHomework.validate();
  if(validation){status(validation);return;}
  if((!plan.length&&!customTasks.length)||plan.some(r=>!Number.isInteger(r.count)||r.count<1)||planTotal()>30){status("Выберите от 1 до 30 заданий.");return;}
  const who=studentId,pupil=teacherStudentLabel(pupilRows.find(p=>p.id===who))||"ученику";
  if(!confirm("Назначить «"+title+"» только ученику "+pupil+"?"))return;
  saveBuilderNow();busy=true;lockBuilder(true);$("hwAssign").disabled=true;status("Назначаем работу…");
  try{const d=await api(plan.some(r=>r.ids)?"homework-create-fixed":customTasks.length?"homework-create-custom":"homework-create",{studentId:who,title,due,plan,...(customTasks.length||plan.some(r=>r.ids)?{customTasks}:{})});const cleared=resetBuilder();if(active&&studentId===who){works.unshift(d.homework);listReady=true;hwFilter="all";hwPage=0;setPane("list");status("Работа назначена: "+pupil+"."+(cleared?"":" Черновик не удалось удалить из браузера."));}}
  catch(err){if(active)status((customTasks.length||plan.some(r=>r.ids))&&err.status===404?"Сервер ещё не поддерживает свои задания. Обновите серверную часть.":err.message);}finally{busy=false;lockBuilder(false);planTotal();if(active&&teacher())renderList();}
}
function draftKey(h){return "oge-homework-draft-"+h.id;}
function saveDraft(){if(!work||!student()||work.status==="submitted")return;try{practiceStorage.setItem(draftKey(work),JSON.stringify(draft));}catch{status("Не удалось сохранить черновик в браузере.");}}
function openWork(h,start=0){
  work=h;current=Math.max(0,Math.min(h.tasks.length-1,Number.isInteger(start)?start:0));scoreDraft={};$("hwList").hidden=true;$("hwTeacher").hidden=true;setPicker(false);$("hwStudentView").hidden=true;$("hwWork").hidden=false;
  draft=h.tasks.map((t,i)=>h.results?.[i]?.answer||"");
  if(student()&&h.status!=="submitted")try{const d=JSON.parse(practiceStorage.getItem(draftKey(h))||"null");if(Array.isArray(d)&&d.length===h.tasks.length)draft=d.map((x,i)=>String(x??"").slice(0,longAnswer(h.tasks[i])?500:80));}catch{}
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
    if(custom(item)){const box=e("div","hw-custom-question");$("hwQuestion").append(box);await window.OGECustomHomework.draw(box,item,h.id,i,teacher()?studentId:"");if(!active||t!==taskEpoch||work!==h)return;}else window.OGEQuestionUI.draw($("hwQuestion"),q,item.exam,{editable,value:draft[i],onChoose:v=>{$("hwAnswer").value=v;setAnswer(v);}});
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
    action="homework-submit";body={id:h.id,answers:draft};
  }else return;
  busy=true;renderWork();status("Сохраняем на сервере…");
  try{const d=await api(action,body);if(action==="homework-submit")try{practiceStorage.removeItem(draftKey(h));}catch{}
    works=works.map(x=>x.id===h.id?d.homework:x);
    if(active&&work===h){work=d.homework;scoreDraft={};draft=work.results.map(r=>r.answer);renderWork();await showTask(current);status(action==="homework-submit"?"Работа отправлена преподавателю.":"Баллы сохранены.");}
  }catch(err){if(active)status(err.message);}finally{busy=false;renderWork();}
}
let navigationPromise=null;
$("homeworkNav").onclick=()=>{navigationPromise=open();return navigationPromise;};
$("hwLogin").onclick=()=>{$("accountNav").click();};
$("hwStudent").onchange=()=>{saveBuilderNow();studentId=$("hwStudent").value;hwFilter="all";hwPage=0;updateBuilderUI();works=[];listReady=false;renderList();loadList();};
$("hwDraftResume").onclick=()=>{if(!teacher()||busy||templateBusy||!pupilRows.some(p=>p.id===builderOwner))return;studentId=builderOwner;$("hwStudent").value=studentId;hwFilter="all";hwPage=0;updateBuilderUI();setPane("build");loadList();$("hwBuilder").scrollIntoView({behavior:"smooth",block:"start"});};
$("hwDraftTransfer").onclick=()=>{if(!teacher()||busy||templateBusy||!studentId||!builderOwner||!pupilRows.some(p=>p.id===studentId))return;const who=teacherStudentLabel(pupilRows.find(p=>p.id===studentId));if(!confirm("Перенести черновик к ученику "+who+"? Работа не будет назначена автоматически."))return;builderOwner=studentId;builderDirty=true;saveBuilderNow();updateBuilderUI();planTotal();};
$("hwDraftDelete").onclick=()=>{if(!teacher()||busy||templateBusy||!builderOwner||!confirm("Удалить незавершённый черновик? Уже назначенные работы останутся без изменений."))return;if(!resetBuilder()){builderSaveState="Не удалось удалить черновик из браузера.";updateBuilderUI();}};
$("hwTitle").oninput=$("hwDue").oninput=$("hwDue").onchange=touchBuilder;
window.addEventListener("pagehide",saveBuilderNow);document.addEventListener("visibilitychange",()=>{if(document.hidden)saveBuilderNow();});
$("hwRefreshTeacher").onclick=loadPupils;$("hwRefresh").onclick=loadList;
$("hwAdd").onclick=()=>{addPlan();touchBuilder();};$("hwAssign").onclick=assign;$("hwTemplateSave").onclick=()=>saveTemplate();$("hwTemplateRefresh").onclick=loadTemplates;
$("hwBack").onclick=()=>{hideWork();renderList();status("");};
$("hwPrev").onclick=()=>showTask(current-1);$("hwNext").onclick=()=>showTask(current+1);
$("hwAnswer").oninput=()=>setAnswer($("hwAnswer").value);
$("hwLong").oninput=()=>setAnswer($("hwLong").value);
$("hwSubmit").onclick=send;
for(const id of ["practiceNav","progressNav","teacherNav","accountNav","mistakesNav","examNav","cloudProgressLink"])$(id).addEventListener("click",leave);
window.OGEHomeworkNavigation={
  openAssignment:async id=>{
    if(!student()||busy||!/^[a-zA-Z0-9_-]{22}$/.test(id))return false;
    if(active&&work?.id===id&&!$("homeworkView").hidden&&!$("hwWork").hidden)return true;
    $("homeworkNav").click();await navigationPromise;
    if(!active||!student()||!listReady)return false;
    const h=works.find(x=>x.id===id);if(!h){status("Эта домашняя работа больше не доступна.");return false;}
    await openWork(h);return true;
  },
  openSubmission:async (who,id)=>{
    if(!teacher()||busy||!/^[a-f0-9]{64}$/.test(who)||!/^[a-zA-Z0-9_-]{22}$/.test(id))return false;
    studentId=who;$("homeworkNav").click();await navigationPromise;
    if(!active||!teacher()||!listReady||studentId!==who)return false;
    const h=works.find(x=>x.id===id&&x.status==="submitted");if(!h){status("Эта сданная работа больше не доступна.");return false;}
    await openWork(h);return true;
  },
  snapshot:()=>({studentId:teacher()?studentId:"",homeworkId:work?.id||"",current:work?current:0}),
  restore:async saved=>{
    if(teacher()&&typeof saved?.studentId==="string"&&/^[a-f0-9]{64}$/.test(saved.studentId))studentId=saved.studentId;
    await open();
    if(!active||!listReady)return;
    const h=works.find(x=>x.id===saved?.homeworkId);
    if(h)await openWork(h,saved.current);
  }
};
window.OGECustomHomework.mount(()=>{planTotal();touchBuilder();});
addPlan();
})();

