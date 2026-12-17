import type { MedicationRecord } from "./types";

export const medicationGroups = ["Антибиотики","Обезболивающие","Полоскания и гель","Зубная паста"] as const;
type Group = typeof medicationGroups[number];
export type MedicationPresetId = typeof MEDICATION_PRESETS[number]["id"];

export interface MedicationPreset {
  id: string;
  group: Group;
  label: string;
  name: string;
  concentration: string;
  activeIngredients: string[];
  penicillinAllergyAlternative: boolean;
  requiresClinicianConfirmation: boolean;
  status?: MedicationRecord["status"];
}

function option<const Id extends string>(id:Id,group:Group,label:string,name:string,concentration:string,ingredient?:string){
  return {id,group,label,name,concentration,activeIngredients:ingredient?[ingredient]:[],
    penicillinAllergyAlternative:false,requiresClinicianConfirmation:group==="Антибиотики",
    status:"recommended" as const};
}
export const MEDICATION_PRESETS = [
  option("moxypen-500","Антибиотики","Моксипен Форте 500 мг","Moxypen Forte","500 mg","amoxicillin"),
  option("zeto-250","Антибиотики","Зето 250 мг · азитромицин","Zeto","250 mg","azithromycin"),
  option("flagyl-250","Антибиотики","Флагил 250 мг · метронидазол","Flagyl","250 mg","metronidazole"),
  option("acamol-500","Обезболивающие","Акамоль 500 мг · парацетамол","Acamol","500 mg","paracetamol"),
  option("advil-200","Обезболивающие","Адвил 200 мг · ибупрофен","Advil Liqui-Gels","200 mg","ibuprofen"),
  option("nurofen-200","Обезболивающие","Нурофен 200 мг · ибупрофен","Nurofen Liquid","200 mg","ibuprofen"),
  option("optalgin-500","Обезболивающие","Оптальгин 500 мг","Optalgin","500 mg","metamizole"),
  option("corsodyl-rinse","Полоскания и гель","Corsodyl 0,2% · полоскание","Corsodyl","0.2%","chlorhexidine"),
  option("saline-rinse","Полоскания и гель","Полоскание солевым раствором","מי מלח",""),
  option("sensodyne","Зубная паста","Sensodyne · для чувствительных зубов","Sensodyne",""),
  {
    group:"Антибиотики",
    id: "augmentin-pediatric-tablets",
    label: "Аугментин — таблетки, детская дозировка (ввести вручную)",
    name: "Augmentin",
    concentration: "",
    activeIngredients: ["amoxicillin", "clavulanic acid"],
    penicillinAllergyAlternative: false,
    requiresClinicianConfirmation: true,
    status: "recommended",
  },
  {
    group:"Антибиотики",
    id: "augmentin-500-125",
    label: "Аугментин 500/125 мг",
    name: "Augmentin",
    concentration: "500/125 mg",
    activeIngredients: ["amoxicillin", "clavulanic acid"],
    penicillinAllergyAlternative: false,
    requiresClinicianConfirmation: false,
  },
  {
    group:"Антибиотики",
    id: "augmentin-875-125",
    label: "Аугментин 875/125 мг",
    name: "Augmentin",
    concentration: "875/125 mg",
    activeIngredients: ["amoxicillin", "clavulanic acid"],
    penicillinAllergyAlternative: false,
    requiresClinicianConfirmation: false,
  },
  {
    group:"Антибиотики",
    id: "azithromycin-penicillin-allergy",
    label: "Азитромицин — при аллергии на пенициллин",
    name: "Azithromycin",
    concentration: "",
    activeIngredients: ["azithromycin"],
    penicillinAllergyAlternative: true,
    requiresClinicianConfirmation: true,
  },
  {group:"Полоскания и гель",id:"corsodyl-gel",label:"Corsodyl gel — рекомендация без дозировки",name:"Corsodyl gel",concentration:"",activeIngredients:["chlorhexidine"],penicillinAllergyAlternative:false,requiresClinicianConfirmation:false,status:"recommended"},
  {group:"Обезболивающие",id:"ibuprofen-prn",label:"Ибупрофен при боли — без дозировки",name:"Ibuprofen",concentration:"",activeIngredients:["ibuprofen"],penicillinAllergyAlternative:false,requiresClinicianConfirmation:false,status:"recommended"},
] as const satisfies readonly MedicationPreset[];

export function medicationPreset(id: MedicationPresetId): MedicationPreset {
  const preset = MEDICATION_PRESETS.find(item => item.id === id);
  if (!preset) throw new Error(`Unknown medication preset: ${id}`);
  return preset;
}

export function medicationFromPreset(id: MedicationPresetId, recordId: string): MedicationRecord {
  const preset = medicationPreset(id);
  return {
    id: recordId,
    presetId: id,
    name: preset.name,
    ...(preset.concentration ? { concentration: preset.concentration } : {}),
    allergyCheck: preset.penicillinAllergyAlternative ? "allergy-present" : "not-checked",
    status: preset.status??"prescribed",
    penicillinAllergyAlternative: preset.penicillinAllergyAlternative,
    clinicianSelectionConfirmed: !preset.requiresClinicianConfirmation,
  };
}

export function needsAntibioticCheck(item:MedicationRecord){
  const preset=MEDICATION_PRESETS.find(p=>p.id===item.presetId);
  return preset?.group==="Антибиотики"&&preset.requiresClinicianConfirmation&&
    !preset.penicillinAllergyAlternative&&preset.id!=="augmentin-pediatric-tablets";
}

export function repeatedIngredients(items:MedicationRecord[]){
  const seen=new Map<string,string>();
  const warnings=new Set<string>();
  for(const item of items){
    const preset=MEDICATION_PRESETS.find(p=>p.id===item.presetId&&p.name===item.name.trim());
    for(const ingredient of preset?.activeIngredients??[]){
      const first=seen.get(ingredient);
      if(first)warnings.add(first+" + "+item.name+" ("+ingredient+")");
      else seen.set(ingredient,item.name);
    }
  }
  return [...warnings];
}
