import type {ClinicalDraft,PerformedAct,RestorativePerformedAct,FixedPerformedAct} from "./types";
import {PERFORMED_CATALOG} from "./performed-treatment";

type Step = PerformedAct["kind"];
interface Template {name:string;steps:Step[];optional?:Step[]}
export const visitTemplates:Template[]=[
  {name:"Композитная пломба",steps:["caries-removal","composite-filling","occlusal-adjustment","finishing-polishing"],optional:["anesthesia","old-filling-removal","cavity-liner"]},
  {name:"Замена пломбы",steps:["old-filling-removal","composite-filling","occlusal-adjustment","finishing-polishing"],optional:["anesthesia","caries-removal","cavity-liner"]},
  {name:"Временная пломба",steps:["temporary-filling"],optional:["anesthesia","old-filling-removal","caries-removal","pulp-dressing","occlusal-adjustment"]},
  {name:"Удаление зуба",steps:["extraction"],optional:["anesthesia","suturing","hemostasis","post-extraction-instructions"]},
  {name:"Хирургическое удаление",steps:["surgical-extraction"],optional:["anesthesia","suturing","hemostasis","post-extraction-instructions"]},
  {name:"Удаление корня",steps:["root-removal"],optional:["anesthesia","suturing","hemostasis","post-extraction-instructions"]},
  {name:"Культя со стекловолоконным штифтом",steps:["fiber-post-core"],optional:["anesthesia","crown-preparation","fixed-scan","temporary-crown-placement","temporary-crown-cementation"]},
  {name:"Препарирование и временная коронка",steps:["crown-preparation","temporary-crown-placement","temporary-crown-cementation"],optional:["anesthesia","fixed-scan","occlusion-contact-check"]},
  {name:"Фиксация коронки",steps:["seat-check","occlusion-contact-check","crown-permanent-cementation"],optional:["temporary-crown-removal"]},
  {name:"Фиксация моста",steps:["seat-check","occlusion-contact-check","bridge-permanent-cementation"]},
  {name:"Прямая культевая реставрация",steps:["direct-core"],optional:["anesthesia","crown-preparation","fixed-scan","temporary-crown-placement","temporary-crown-cementation"]},
  {name:"Вскрытие полости и лечебная повязка",steps:["cavity-opening","pulp-dressing","temporary-filling"],optional:["anesthesia","occlusal-adjustment"]},
  {name:"Повторная фиксация коронки",steps:["crown-recementation"],optional:["seat-check","occlusion-contact-check"]},
  {name:"Острый край",steps:["sharp-edge-smoothing"],optional:["corsodyl-irrigation","corsodyl-gel-advice","corsodyl-rinse-advice"]},
  {name:"Промывание Corsodyl",steps:["corsodyl-irrigation"],optional:["drainage","corsodyl-gel-advice","corsodyl-rinse-advice"]},
  {name:"Сканирование под коронку · снятие и фиксация временной",steps:["temporary-crown-removal","fixed-scan","fixed-shade-selection","temporary-crown-cementation"],optional:["anesthesia","occlusion-contact-check"]},
  {name:"Слепок под коронку · снятие и фиксация временной",steps:["temporary-crown-removal","fixed-impression","fixed-shade-selection","temporary-crown-cementation"],optional:["anesthesia","occlusion-contact-check"]},
  {name:"Удаление подвижного осколка зуба",steps:["tooth-fragment-removal"],optional:["anesthesia","hemostasis","sharp-edge-smoothing"]},
];
// Keep additions at the end so existing template selections retain their indices.
const order:Step[]=["anesthesia","cavity-opening","old-filling-removal","caries-removal","cavity-liner","pulp-dressing","temporary-crown-removal","drainage"];
export function templateSteps(t:Template){
  const all=[...t.steps,...(t.optional??[])];
  return [...order.filter(k=>all.includes(k)),...all.filter(k=>!order.includes(k))];
}
export interface Options {
  material?:RestorativePerformedAct["material"];shade?:RestorativePerformedAct["shade"];
  cement?:FixedPerformedAct["cement"];core?:string;technique?:string;agent?:string;amount?:string;
}
export function buildVisit(d:ClinicalDraft,teeth:number[],steps:Step[],opts:Options,visitId:string,performedAt?:string){
  const acts:PerformedAct[]=[];
  for(const kind of steps)for(const n of teeth){
    const entry=PERFORMED_CATALOG.find(x=>x.kind===kind);
    if(!entry||!d.teeth[n])throw Error("Неизвестный этап или зуб");
    const surfaces=entry.category==="restorative"&&kind!=="anesthesia"?d.teeth[n].surfaces:[];
    const base={id:kind+"-"+n,target:{type:"tooth" as const,teeth:[n],...(surfaces.length?{surfacesByTooth:{[n]:[...surfaces]}}:{})},
      visitId,performedAt,status:"completed" as const,clinicianConfirmed:true as const};
    if(entry.category==="restorative"){
      acts.push({...base,category:"restorative",kind:kind as RestorativePerformedAct["kind"],
        ...(["temporary-filling","composite-filling"].includes(kind)?{material:opts.material,shade:opts.shade}:{}),
        ...(kind==="anesthesia"&&(opts.agent||opts.technique)?{anesthesia:{used:true,technique:opts.technique==="Инфильтрационная"?"infiltration":opts.technique==="Проводниковая (блок)"?"block":undefined,agent:opts.agent,amount:opts.amount}}:{})});
    }else if(entry.category==="fixed"){
      acts.push({...base,category:"fixed",kind:kind as FixedPerformedAct["kind"],
        ...(["direct-core","fiber-post-core"].includes(kind)?{material:opts.core}:{}),
        ...(kind.includes("cementation")?{cement:opts.cement}:{}),
        ...(["temporary-crown-placement","crown-permanent-cementation","bridge-permanent-cementation","fixed-shade-selection"].includes(kind)?{shade:opts.shade}:{})});
    }else if(entry.category==="emergency"){
      acts.push({...base,category:"emergency",kind:kind as Extract<PerformedAct,{category:"emergency"}>["kind"]});
    }
  }
  return acts;
}
export const extractionKinds=["extraction","surgical-extraction","root-removal"];
export function visitConflict(d:ClinicalDraft,acts:PerformedAct[]){
  for(const a of acts){
    if(a.target.type!=="tooth")continue;
    const n=a.target.teeth[0];
    const extraction=extractionKinds.includes(a.kind);
    if(d.teeth[n].missing&&(extraction||a.kind.includes("filling")))return "Зуб "+n+" отмечен отсутствующим. Проверьте выбор.";
    const prior=d.performedActs?.find(b=>b.visitId===a.visitId&&b.target.type==="tooth"&&b.target.teeth.includes(n)&&
      (a.kind===b.kind||(extraction&&extractionKinds.includes(b.kind))));
    if(prior)return "Зуб "+n+" · уже записано действие «"+(PERFORMED_CATALOG.find(i=>i.kind===prior.kind)?.ru??prior.kind)+"». Уберите повтор.";
  }
  return "";
}
