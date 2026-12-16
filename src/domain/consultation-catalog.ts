import {toothRanges} from "./teeth";
import type { ConsultationReason, ConsultationReferral, ConsultationType } from "./types";
import { hebrewList } from "./hebrew-catalog";

export const CONSULTATION_TYPES:Record<ConsultationType,{ru:string;he:string}>={
  "pediatric-dentist":{ru:"Детский стоматолог",he:"רופא שיניים לילדים"},
  "prosthodontic-consultant":{ru:"Консультант по реабилитации",he:"יועץ שיקום"},"restorative-dentist":{ru:"Врач-реабилитолог",he:"רופא שיקום"},implantologist:{ru:"Имплантолог",he:"רופא שתלים"},periodontist:{ru:"Пародонтолог",he:"מומחה למחלות חניכיים"},endodontist:{ru:"Эндодонтист",he:"מומחה לטיפולי שורש"},"oral-maxillofacial-surgeon":{ru:"Челюстно-лицевой хирург",he:"כירורג פה ולסת"},"oral-medicine-specialist":{ru:"Специалист по медицине полости рта",he:"מומחה לרפואת הפה"},orthodontist:{ru:"Ортодонт",he:"אורתודונט"},hygienist:{ru:"Рекомендовать визит к гигиенисту (шинанит)",he:"שיננית"},
};
export const CONSULTATION_REASONS:Record<ConsultationReason,{ru:string;he:string}>={"implant-planning":{ru:"Планирование имплантации",he:"תכנון שתלים"},"questionable-restorability":{ru:"Сомнительная восстановимость",he:"הערכת יכולת שיקום"},"endodontic-pathology":{ru:"Эндодонтическая патология",he:"בירור פתולוגיה אנדודונטית"},"periodontal-evaluation":{ru:"Пародонтологическая оценка",he:"הערכה פריודונטלית"},"complex-prosthetic-rehabilitation":{ru:"Сложная ортопедическая реабилитация",he:"שיקום פרותטי מורכב"},"second-opinion":{ru:"Второе мнение",he:"חוות דעת נוספת"}};
export const canPlanTreatment=(type:ConsultationType)=>["pediatric-dentist","prosthodontic-consultant","restorative-dentist"].includes(type);
const target=(item:ConsultationReferral)=>item.target.kind==="teeth"?(item.target.teeth.length===1?`לשן ${item.target.teeth[0]}`:`לשיניים ${hebrewList(toothRanges(item.target.teeth.map(String)))}`):item.target.kind==="jaw"?`ללסת ${item.target.jaw==="upper"?"העליונה":"התחתונה"}`:item.target.kind==="plan"&&canPlanTreatment(item.type)?"לצורך הכנת תוכנית טיפול":"";
export function consultationText(item:ConsultationReferral):string|null{if(item.status==="completed"&&!item.completionConfirmed)return null;if(item.type==="hygienist"){
    return {recommended:"הומלץ על טיפול אצל שיננית",scheduled:"נקבע תור לשיננית",completed:"בוצע טיפול אצל שיננית",refused:"המטופל/ת סירב/ה לטיפול אצל שיננית"}[item.status];
  }
  const specialist=CONSULTATION_TYPES[item.type].he;const action=item.status==="recommended"?`הומלץ ייעוץ אצל ${specialist}`:item.status==="scheduled"?`נקבע ייעוץ אצל ${specialist}`:item.status==="completed"?`התקיים ייעוץ אצל ${specialist}`:`המטופל/ת סירב/ה להפניה אל ${specialist}`;const reasons=item.reasons.map(reason=>CONSULTATION_REASONS[reason].he);return `${action}${target(item)?" "+target(item):""}${reasons.length?`, עקב ${hebrewList(reasons)}`:""}`}
