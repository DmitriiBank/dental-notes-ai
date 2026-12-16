import type {ClinicalDraft} from "./types";

export const implantFindings=[
  ["implant-existing","Имплант · שתל"],
  ["implant-abutment","Мивне на импланте · абатмент · מבנה על שתל"],
  ["implant-supported-crown","Коронка на импланте"],
  ["implant-supported-bridge","Мост на имплантах"],
  ["implant-mobility","Подвижность импланта"],
  ["peri-implant-inflammation","Воспаление вокруг импланта"],
  ["peri-implant-bone-loss","Убыль кости вокруг импланта"]
] as const;
export function hasImplantFinding(d:ClinicalDraft,n:number,id:string){
  return d.implants.some(i=>i.region===String(n)&&(id==="implant-existing"||i.findings.includes(id)));
}
export function toggleImplantFinding(d:ClinicalDraft,positions:number[],id:string){
  const remove=positions.every(n=>hasImplantFinding(d,n,id));
  for(const n of positions){
    const region=String(n);
    let item=d.implants.find(i=>i.region===region);
    if(remove){
      if(!item)continue;
      if(id==="implant-existing")d.implants=d.implants.filter(i=>i.region!==region);
      else item.findings=item.findings.filter(key=>key!==id);
    }else{
      if(!item){
        item={id:crypto.randomUUID(),region,findings:[]};
        d.implants.push(item);
      }
      if(id!=="implant-existing"&&!item.findings.includes(id))item.findings.push(id);
    }
  }
}
