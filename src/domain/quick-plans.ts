import type {ClinicalDraft} from "./types";
import {PRIMARY_TEETH} from "./teeth";

export const jawKinds = new Set(["complete-denture","partial-denture","immediate-denture","overdenture",
  "reinforced-denture","night-guard","relining","denture-adjustment","denture-remake","locator-inserts"]);
export const siteKinds = new Set(["implant-consult","implant-placement","implant-crown","implant-core",
  "implant-bridge","multi-unit","bone-augmentation","sinus-lift","flipper"]);
export const surfaceKinds = new Set(["filling","filling-replacement","temporary-filling"]);

const crowns = ["temporary-crown","zirconia-crown"];
export const plans = [
  {label:"Временная → цирконий", steps:crowns},
  {label:"מבנה → временная → цирконий", steps:["core",...crowns]},
  {label:"Стеклоштифт с культёй → временная → цирконий", steps:["fiber-core",...crowns]},
  {label:"Каналы → מבנה → временная → цирконий", steps:["rct","core",...crowns]},
  {label:"Перелечивание → מבנה → временная → цирконий", steps:["retreatment","core",...crowns]},
  {label:"Снятие коронки → временная → цирконий", steps:["crown-removal",...crowns]},
  {label:"Абатмент → коронка на импланте", steps:["implant-core","implant-crown"]},
  {label:"Имплантация → абатмент → коронка", steps:["implant-placement","implant-core","implant-crown"]},
  {label:"Удаление → имплантация → абатмент → коронка", steps:["extraction","implant-placement","implant-core","implant-crown"]}
];
const conflicts = [["core","fiber-core"],["rct","retreatment"],["permanent-crown","zirconia-crown"],
  ["surgical-extraction","extraction"],["implant-core","multi-unit"]];
export function planState(d:ClinicalDraft,teeth:number[],steps:string[]){
  let count=0;
  for(const tooth of teeth){
    const t=d.teeth[tooth];
    if(!t || PRIMARY_TEETH.includes(tooth) || (t.missing && steps.some(k=>!siteKinds.has(k))))return "unavailable";
    const active=t.treatments.filter(x=>["recommended","planned"].includes(x.status)).map(x=>x.kind);
    const natural=["core","fiber-core","rct","retreatment","temporary-crown","zirconia-crown","permanent-crown","filling","veneer","onlay"];
    const replacement=["extraction","surgical-extraction","implant-placement","implant-core","implant-crown"];
    if((steps.some(k=>natural.includes(k))&&active.some(k=>replacement.includes(k)))||
      (steps.some(k=>replacement.includes(k))&&active.some(k=>natural.includes(k))))return "conflict";
    if(conflicts.some(pair=>pair.some(k=>steps.includes(k))&&pair.some(k=>active.includes(k)&&!steps.includes(k))))return "conflict";
    count+=steps.filter(k=>!active.includes(k)).length;
  }
  return count?"ready":"added";
}
export function appendPlan(d:ClinicalDraft,teeth:number[],steps:string[]){
  if(planState(d,teeth,steps)!=="ready")return;
  for(const tooth of teeth){
    const list=d.teeth[tooth].treatments;
    for(const kind of steps){
      if(list.some(t=>t.kind===kind&&["recommended","planned"].includes(t.status)))continue;
      list.push({id:crypto.randomUUID(),kind,tooth,status:"recommended"});
    }
  }
  if(d.treatmentOptions)d.treatmentOptions.confirmed=false;
}
