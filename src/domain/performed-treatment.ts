import {toothRanges} from "./teeth";
import type {ClinicalDiscussion,PerformedAct,PerformedTarget} from "./types";
import {hebrewList} from "./hebrew-catalog";

export type PerformedCategory=PerformedAct["category"];
export interface PerformedCatalogItem {category:PerformedCategory;kind:PerformedAct["kind"];ru:string;target:"tooth"|"jaw"|"either"}
export type PerformedEditorGroup="therapy"|"surgery"|"fixed"|"removable"|"flipper"|"emergency"|"other";
export const PERFORMED_CATEGORIES:Record<PerformedEditorGroup,string>={therapy:"Терапия",surgery:"Хирургия",fixed:"Коронки и мосты",removable:"Съемные протезы",flipper:"Флипер/временные",emergency:"Первая помощь",other:"Прочее"};
const FLIPPER_KINDS=new Set<PerformedAct["kind"]>(["flipper-impression","flipper-delivery","flipper-adjustment"]);
const SURGERY=new Set<string>(['extraction', 'surgical-extraction', 'root-removal', 'hemostasis', 'suturing', 'suture-removal', 'post-extraction-instructions']);
const OTHER_KINDS=new Set<PerformedAct["kind"]>(["anesthesia","sharp-edge-smoothing","denture-adjustment"]);
export const performedEditorGroup=(item:PerformedCatalogItem):PerformedEditorGroup=>SURGERY.has(item.kind)?"surgery":FLIPPER_KINDS.has(item.kind)?"flipper":OTHER_KINDS.has(item.kind)?"other":item.category==="restorative"?"therapy":item.category;
export const PERFORMED_CATALOG:PerformedCatalogItem[]=[
  {category:"emergency",kind:"tooth-fragment-removal",ru:"Удаление подвижного осколка зуба",target:"tooth"},
  {category:"emergency",kind:"extraction",ru:"Удаление зуба",target:"tooth"},
  {category:"emergency",kind:"surgical-extraction",ru:"Хирургическое удаление",target:"tooth"},
  {category:"emergency",kind:"root-removal",ru:"Удаление корня",target:"tooth"},
  {category:"emergency",kind:"hemostasis",ru:"Кровотечение остановлено",target:"tooth"},
  {category:"emergency",kind:"suturing",ru:"Наложены швы",target:"tooth"},
  {category:"emergency",kind:"suture-removal",ru:"Сняты швы",target:"tooth"},
  {category:"emergency",kind:"post-extraction-instructions",ru:"Даны рекомендации после удаления",target:"tooth"},
  {category:"restorative",kind:"caries-removal",ru:"Удаление кариеса",target:"tooth"},{category:"restorative",kind:"old-filling-removal",ru:"Удаление старой пломбы",target:"tooth"},{category:"restorative",kind:"composite-filling",ru:"Постоянная композитная пломба",target:"tooth"},{category:"restorative",kind:"temporary-filling",ru:"Временная пломба",target:"tooth"},{category:"restorative",kind:"cavity-liner",ru:"Лечебная прокладка",target:"tooth"},{category:"restorative",kind:"occlusal-adjustment",ru:"Коррекция окклюзии",target:"tooth"},{category:"restorative",kind:"finishing-polishing",ru:"Финишная обработка и полировка",target:"tooth"},{category:"restorative",kind:"anesthesia",ru:"Проведена анестезия",target:"tooth"},
  {category:"fixed",kind:"fixed-shade-selection",ru:"Определение цвета для коронки",target:"tooth"},{category:"fixed",kind:"direct-core",ru:"Прямой מבנה",target:"tooth"},{category:"fixed",kind:"fiber-post-core",ru:"Стекловолоконный штифт и מבנה",target:"tooth"},{category:"fixed",kind:"cast-core",ru:"Литая культевая вкладка",target:"tooth"},{category:"fixed",kind:"crown-preparation",ru:"Препарирование под коронку",target:"tooth"},{category:"fixed",kind:"fixed-scan",ru:"Цифровое сканирование",target:"tooth"},{category:"fixed",kind:"fixed-impression",ru:"Слепок для несъёмной конструкции",target:"tooth"},{category:"fixed",kind:"temporary-crown-placement",ru:"Установка временной коронки",target:"tooth"},{category:"fixed",kind:"temporary-crown-removal",ru:"Снятие временной коронки",target:"tooth"},{category:"fixed",kind:"temporary-crown-cementation",ru:"Фиксация временной коронки",target:"tooth"},{category:"fixed",kind:"crown-recementation",ru:"Повторная фиксация коронки",target:"tooth"},{category:"fixed",kind:"framework-try-in",ru:"Примерка каркаса",target:"tooth"},{category:"fixed",kind:"pfz-try-in",ru:"Примерка PFZ/циркониевого каркаса",target:"tooth"},{category:"fixed",kind:"seat-check",ru:"Проверка посадки",target:"tooth"},{category:"fixed",kind:"occlusion-contact-check",ru:"Проверка окклюзии и контактов",target:"tooth"},{category:"fixed",kind:"crown-permanent-cementation",ru:"Постоянная фиксация коронки",target:"tooth"},{category:"fixed",kind:"bridge-permanent-cementation",ru:"Постоянная фиксация моста",target:"tooth"},
  {category:"removable",kind:"primary-alginate-impression",ru:"Первичные альгинатные слепки",target:"jaw"},{category:"removable",kind:"custom-tray-impression",ru:"Финальный слепок индивидуальной ложкой",target:"jaw"},{category:"removable",kind:"centric-relation",ru:"Регистрация центрального соотношения",target:"jaw"},{category:"removable",kind:"shade-selection",ru:"Выбор цвета зубов",target:"jaw"},{category:"removable",kind:"wax-try-in",ru:"Примерка зубов в воске",target:"jaw"},{category:"removable",kind:"denture-delivery",ru:"Выдача съемного протеза",target:"jaw"},{category:"removable",kind:"pressure-adjustment",ru:"Коррекция точек давления",target:"jaw"},{category:"removable",kind:"soft-reline",ru:"Мягкая перебазировка",target:"jaw"},{category:"removable",kind:"hard-reline",ru:"Твердая перебазировка",target:"jaw"},{category:"removable",kind:"flipper-impression",ru:"Слепок для флипера",target:"either"},{category:"removable",kind:"flipper-delivery",ru:"Выдача флипера",target:"either"},{category:"removable",kind:"flipper-adjustment",ru:"Коррекция флипера",target:"either"},{category:"removable",kind:"night-guard-impression",ru:"Снятие слепков для жёсткого ночного аппарата (סד לילה קשיח)",target:"jaw"},{category:"removable",kind:"night-guard-delivery-adjustment",ru:"Выдача жёсткого ночного аппарата с коррекцией",target:"jaw"},
  {category:"emergency",kind:"pulp-dressing",ru:"Лечебная повязка на пульпу",target:"tooth"},{category:"emergency",kind:"cavity-opening",ru:"Раскрытие полости",target:"tooth"},{category:"emergency",kind:"sharp-edge-smoothing",ru:"Сглаживание острого края",target:"either"},{category:"emergency",kind:"drainage",ru:"Дренирование",target:"either"},{category:"emergency",kind:"denture-adjustment",ru:"Коррекция протеза",target:"jaw"},{category:"emergency",kind:"interim-analgesic-care",ru:"Временная обезболивающая помощь",target:"either"},{category:"emergency",kind:"corsodyl-gel-advice",ru:"Рекомендовано местное применение геля Corsodyl",target:"either"},{category:"emergency",kind:"corsodyl-rinse-advice",ru:"Рекомендовано полоскание раствором Corsodyl",target:"either"},{category:"emergency",kind:"corsodyl-irrigation",ru:"Проведено промывание раствором Corsodyl",target:"either"},
];

const sentence=(value:string)=>`${value.trim().replace(/[.;]+$/u,"")}.`;
const jaw=(value:"upper"|"lower")=>value==="upper"?"ללסת העליונה":"ללסת התחתונה";
const surfaces=(target:PerformedTarget)=>target.type==="tooth"?target.teeth.map(tooth=>`${tooth}${target.surfacesByTooth?.[tooth]?.length?` (${target.surfacesByTooth[tooth].join("")})`:""}`):[];
const targetText=(target:PerformedTarget)=>target.type==="tooth"?(target.teeth.length===1?`בשן ${surfaces(target)[0]}`:`בשיניים ${hebrewList(toothRanges(surfaces(target)))}`):target.type==="jaw"?jaw(target.jaw):target.type==="construction"?`${jaw(target.jaw)}, מבנה ${target.constructionId}`:`באזור ${target.regionId}`;
const details=(act:PerformedAct)=>[act.material?`חומר ${act.material}`:"","shade" in act&&act.shade?`גוון ${act.shade}`:"","cement" in act&&act.cement?`באמצעות ${act.cement}`:"","replacedTeeth" in act&&act.replacedTeeth?.length?`שיניים להשלמה ${hebrewList(toothRanges(act.replacedTeeth.map(String)))}`:""].filter(Boolean).join(", ");

export function performedActText(act:PerformedAct):string{
  const target=targetText(act.target),extra=details(act);let text="";
  const site=act.target.type==="tooth"?`באזור ${act.target.teeth.length===1?"שן":"שיניים"} ${hebrewList(toothRanges(act.target.teeth.map(String)))}`:target;
  switch(act.kind){
    case"tooth-fragment-removal":text=`בוצעה הסרת מקטע שן נייד ${target}`;break;
    case"extraction":text=`בוצעה עקירת ${site.replace(/^באזור /u,"")}`;break;
    case"surgical-extraction":text=`בוצעה עקירה כירורגית של ${site.replace(/^באזור /u,"")}`;break;
    case"root-removal":text=`בוצעה עקירת שורש ${site}`;break;
    case"hemostasis":text=`הושגה עצירת דימום ${site}`;break;
    case"suturing":text=`בוצעה תפירה ${site}`;break;
    case"suture-removal":text=`הוסרו תפרים ${site}`;break;
    case"post-extraction-instructions":text=`ניתנו הנחיות לאחר עקירה ${site}`;break;
    case"composite-filling":text=`${act.oldFillingRemoved?"הוסר השחזור הישן, ":""}${act.cariesType==="primary"?`סולקה עששת ראשונית${act.deepCaries?" עמוקה":""} ו`:act.cariesType==="secondary"?`סולקה עששת משנית${act.deepCaries?" עמוקה":""} ו`:""}בוצע שחזור קומפוזיט ${target}`;break;
    case"caries-removal":text=`בוצע סילוק ${act.cariesType==="secondary"?"עששת משנית":act.cariesType==="primary"?"עששת ראשונית":"עששת"}${act.deepCaries?" עמוקה":""} ${target}`;break;
    case"old-filling-removal":text=`הוסר שחזור ישן ${target}`;break;
    case"temporary-filling":text=`בוצע שחזור זמני ${target}`;break;case"cavity-liner":text=`הונחה שכבת מגן בחלל ${target}`;break;case"occlusal-adjustment":text=`בוצעה התאמת סגר ${target}`;break;case"finishing-polishing":text=`בוצעו גימור וליטוש ${target}`;break;case"anesthesia":text=`בוצעה הרדמה ${act.anesthesia?.technique==="infiltration"?"מקומית באינפילטרציה":act.anesthesia?.technique==="block"?"אזורית בחסימה עצבית":"מקומית"} ${target}${act.anesthesia?.agent?` באמצעות ${act.anesthesia.agent}`:""}${act.anesthesia?.amount?`, כמות ${act.anesthesia.amount}`:""}`;break;
    case"fixed-shade-selection":text=`נבחר גוון לשיקום הקבוע ${target}`;break;case"direct-core":text=`בוצע מבנה ישיר ${target}`;break;case"fiber-post-core":text=`בוצע מבנה עם פוסט סיבי (Fiber Post) ${target}`;break;case"cast-core":text=`בוצע מבנה יצוק ${target}`;break;case"crown-preparation":text=`בוצעה השחזת שן לקראת כתר ${target}`;break;case"fixed-scan":text=`בוצעה סריקה דיגיטלית ${target}`;break;case"fixed-impression":text=`נלקח מטבע ${target}`;break;case"crown-impression":text=`בוצע תיעוד לצורך שיקום קבוע ${target}`;break;case"temporary-crown-placement":text=`הותקן כתר זמני ${target}`;break;case"temporary-crown-removal":text=`הוסר כתר זמני ${target}`;break;case"temporary-crown-cementation":text=`בוצעה הדבקה זמנית של כתר זמני ${target}`;break;case"crown-recementation":text=`בוצעה הדבקה מחדש של כתר ${target}`;break;case"framework-try-in":text=`בוצעה מדידת שלד ${target}`;break;case"pfz-try-in":text=`בוצעה מדידת שלד PFZ/זירקוניה ${target}`;break;case"seat-check":text=`נבדקה התאמת המבנה ${target}`;break;case"occlusion-contact-check":text=`נבדקו הסגר ונקודות המגע ${target}`;break;case"permanent-cementation":text=`בוצעה הדבקה קבועה של שיקום קבוע ${target}`;break;case"crown-permanent-cementation":text=`בוצעה הדבקה קבועה של כתר ${target}`;break;case"bridge-permanent-cementation":text=`בוצעה הדבקה קבועה של גשר ${target}`;break;
    case"primary-alginate-impression":text=`בוצעו מטבעים ראשוניים באלג'ינט ${target}`;break;case"custom-tray-impression":text=`בוצעו מטבעים סופיים באמצעות כף אישית ${target}`;break;case"centric-relation":text=`בוצע רישום יחס מרכזי ${target}`;break;case"shade-selection":text=`נבחר גוון שיניים ${target}`;break;case"wax-try-in":text=act.category==="removable"&&act.waxTryInOutcome==="approved"?`בוצעה בדיקת שיניים בשעווה במסגרת הכנת תותבת נשלפת ${target}. נבדקו סידור השיניים, צורתן, צבען והאסתטיקה. המטופל הביע שביעות רצון ואישר את צורת השיניים וצבען. המטופל נתן את הסכמתו להמשך הכנת התותבת לשלב הסופי`:act.category==="removable"&&act.waxTryInOutcome==="rearrangement"?`בוצעה בדיקת שיניים בשעווה במסגרת הכנת תותבת נשלפת ${target}. סידור השיניים בשעווה לא אושר על ידי המטופל. השיניים נשלחו למעבדה לצורך סידור מחדש${act.waxTryInRearrangementReason?.trim()?`; סיבת השינוי: ${act.waxTryInRearrangementReason.trim()}`:""}. לא ניתן אישור להמשך לשלב הסופי`:`בוצעה מדידת שיניים בשעווה ${target}`;break;case"denture-delivery":text=`נמסרה ${act.prosthesisType?.startsWith("partial")?"תותבת חלקית נשלפת":act.prosthesisType==="flipper"?"תותבת זמנית":act.prosthesisType==="immediate-partial"?"תותבת חלקית מיידית":act.prosthesisType==="immediate-complete"?"תותבת שלמה מיידית":act.prosthesisType==="implant-supported"?"תותבת נשלפת נתמכת שתלים":"תותבת שלמה נשלפת"} ${target}`;break;case"pressure-adjustment":text=`בוצעה התאמת התותבת ושחרור נקודות לחץ ${target}`;break;case"soft-reline":text=`בוצע ריפוד רך של תותבת ${target}`;break;case"hard-reline":text=`בוצע ריפוד קשיח של תותבת ${target}`;break;case"flipper-impression":text=`בוצעו מטבעים להכנת פליפר זמני ${target}`;break;case"flipper-delivery":text=`נמסר פליפר זמני ${target}`;break;case"flipper-adjustment":text=`בוצעה התאמת פליפר זמני ${target}`;break;case"night-guard-impression":text=`נלקחו מטבעים להכנת סד לילה קשיח ${target}`;break;case"night-guard-delivery-adjustment":text=`נמסר סד לילה קשיח ${target}, נבדקו התאמת הסד והסגר ובוצעה התאמת הסד`;break;
    case"pulp-dressing":text=`הונחה חבישה טיפולית ${target}`;break;case"cavity-opening":text=`בוצעה פתיחת חלל ${target}`;break;case"sharp-edge-smoothing":text=`בוצעו השחזה והחלקה של קצה חד ${target}`;break;case"drainage":text=`בוצע ניקוז ${target}`;break;case"irrigation":text=`בוצעה שטיפה ${target}`;break;case"denture-adjustment":text=`בוצעה התאמת תותבת ${target}`;break;case"interim-analgesic-care":text=`בוצע טיפול זמני להקלה בכאב ${target}`;break;case"corsodyl-gel-advice":text=`הומלץ על שימוש מקומי בג׳ל Corsodyl ${target}`;break;case"corsodyl-rinse-advice":text=`הומלץ על שטיפות פה בתמיסת Corsodyl ${target}`;break;case"corsodyl-irrigation":text=`בוצעה שטיפה בתמיסת Corsodyl ${target}`;break;
  }
  return sentence(`${text}${extra?`, ${extra}`:""}`);
}

const key=(act:PerformedAct)=>JSON.stringify([act.category,act.kind,act.visitId,act.performedAt??"",act.material??"","anesthesia" in act?act.anesthesia?.agent??"":"","anesthesia" in act?act.anesthesia?.technique??"":"","anesthesia" in act?act.anesthesia?.amount??"":"","shade" in act?act.shade??"":"","cement" in act?act.cement??"":"","cariesType" in act?act.cariesType??"":"","oldFillingRemoved" in act?act.oldFillingRemoved??false:false,"deepCaries" in act&&act.deepCaries,act.target.type,act.category==="removable"?act.waxTryInOutcome??"": "",act.category==="removable"?act.waxTryInRearrangementReason??"": ""]);
function legacyGroupedPerformedTexts(acts:PerformedAct[]):string[]{const groups=new Map<string,PerformedAct[]>();acts.filter(act=>act.status==="completed"&&act.clinicianConfirmed).forEach(act=>groups.set(key(act),[...(groups.get(key(act))??[]),act]));return[...groups.values()].map(group=>{if(group.length===1)return performedActText(group[0]);const first=group[0];if(first.target.type==="tooth"&&group.every(act=>act.target.type==="tooth")){const merged={...first,target:{type:"tooth" as const,teeth:group.flatMap(act=>act.target.type==="tooth"?act.target.teeth:[]),surfacesByTooth:Object.assign({},...group.map(act=>act.target.type==="tooth"?act.target.surfacesByTooth??{}:{}))}} as PerformedAct;return performedActText(merged)}if(first.target.type==="jaw"&&group.every(act=>act.target.type==="jaw")){const jaws=[...new Set(group.map(act=>act.target.type==="jaw"?act.target.jaw:"upper"))];if(jaws.length===2&&first.kind==="primary-alginate-impression")return sentence("בוצעו מטבעים ראשוניים באלג'ינט ללסת העליונה וללסת התחתונה")}return group.map(performedActText).join(" ")})}

export function discussionText(item:ClinicalDiscussion):string{return item.kind==="post-operative-pain"?sentence("הוסבר למטופל כי ייתכנו כאבים לאחר הטיפול"):item.kind==="possible-rct"?sentence("הוסבר למטופל כי ייתכן צורך בטיפול שורש בהמשך"):sentence("תועד הסבר קליני נוסף למטופל")}

// Combine confirmed restorative stages only when the visit and exact target agree.
function restorativeGroupedPerformedTexts(acts:PerformedAct[]):string[]{
  const confirmed=acts.filter(a=>a.status==="completed"&&a.clinicianConfirmed);
  const bundles=new Map<string,PerformedAct[]>();
  const bundleKey=(a:PerformedAct)=>JSON.stringify([a.visitId,a.performedAt,a.target]);
  for(const a of confirmed)if(a.category==="restorative"&&a.kind!=="anesthesia"){
    const k=bundleKey(a);bundles.set(k,[...(bundles.get(k)??[]),a]);
  }
  const eligible=new Set([...bundles].filter(([,list])=>list.length>1&&list.some(a=>a.kind==="composite-filling")&&new Set(list.map(a=>a.kind)).size===list.length).map(([k])=>k));
  if(!eligible.size||bundles.size>1)return legacyGroupedPerformedTexts(acts);
  const output:string[]=[];const emitted=new Set<string>();
  // Anesthesia precedes restorative treatment, even if it was selected last.
  const anesthesia=confirmed.filter(a=>a.kind==="anesthesia");
  output.push(...legacyGroupedPerformedTexts(anesthesia));
  for(const a of confirmed){
    if(a.kind==="anesthesia")continue;
    const k=bundleKey(a);
    if(a.category!=="restorative"||!eligible.has(k)){output.push(performedActText(a));continue}
    if(emitted.has(k))continue;emitted.add(k);
    const list=bundles.get(k)!;
    const target=targetText(a.target);
    const order=["old-filling-removal","caries-removal","cavity-liner","composite-filling","occlusal-adjustment","finishing-polishing"];
    const lines=[...list].sort((x,y)=>order.indexOf(x.kind)-order.indexOf(y.kind)).map(item=>performedActText(item).replace(target,"").replace(/ +([,.])/gu,"$1").replace(/ {2,}/gu," "));
    output.push(target+" "+lines.join(" "));
  }
  return output;
}

// Prosthetic paragraphs retain each confirmed stage and its details in recorded order.
export function groupedPerformedTexts(acts:PerformedAct[]):string[]{
  const confirmed=acts.filter(a=>a.status==="completed"&&a.clinicianConfirmed);
  const groupKey=(a:PerformedAct)=>{
    if(a.category!=="fixed"&&a.category!=="removable")return undefined;
    const family=a.kind.startsWith("night-guard")?"night-guard":a.kind.startsWith("flipper")?"flipper":"prosthesis";
    const original=a.target;
    const target=original.type==="tooth"?{
      type:original.type,
      teeth:[...original.teeth].sort((x,y)=>x-y),
      surfacesByTooth:Object.fromEntries(original.teeth.map(n=>[n,[...(original.surfacesByTooth?.[n]??[])].sort()]))
    }:a.target;
    return JSON.stringify([a.category,family,a.visitId,a.performedAt??"",target,
      a.category==="removable"?a.prosthesisType??"":""]);
  };
  const groups=new Map<string,PerformedAct[]>();
  for(const act of confirmed){
    const k=groupKey(act);
    if(k)groups.set(k,[...(groups.get(k)??[]),act]);
  }
  const eligible=new Set([...groups].filter(([,list])=>list.length>1).map(([k])=>k));
  if(!eligible.size)return restorativeGroupedPerformedTexts(acts);
  const output:string[]=[];const emitted=new Set<string>();let pending:PerformedAct[]=[];
  const flush=()=>{output.push(...restorativeGroupedPerformedTexts(pending));pending=[]};
  for(const act of confirmed){
    const k=groupKey(act);
    if(!k||!eligible.has(k)){pending.push(act);continue}
    flush();
    if(emitted.has(k))continue;
    emitted.add(k);
    const list=groups.get(k)!;
    const target=targetText(list[0].target);
    const lines=list.map(item=>{
      const text=performedActText(item);
      return text.replace(targetText(item.target),"").replace(/ +([,.])/gu,"$1").replace(/ {2,}/gu," ").trim();
    });
    output.push(target+" "+lines.join(" "));
  }
  flush();
  return output;
}
