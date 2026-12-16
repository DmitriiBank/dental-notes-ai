import {TREATMENTS} from "../domain/catalog";
import type {Treatment} from "../domain/types";
import {it,expect} from "vitest";
import {appendPlan,plans,planState} from "../domain/quick-plans";
import {emptyDraft} from "../domain/fixtures";
import {generateHebrewRecord} from "../domain/hebrew-templates";
import {validateDraft} from "../domain/clinical-rules";

it.each(plans)("adds $label once for each tooth, without completed acts",({steps})=>{
  const d=emptyDraft();
  d.teeth[36].surfaces=["M"];
  d.treatmentOptions={first:"",second:"",confirmed:true,decision:"first"};
  appendPlan(d,[36,37],steps);
  appendPlan(d,[36,37],steps);
  expect(d.treatmentOptions.confirmed).toBe(false);
  for(const n of [36,37]){
    expect(d.teeth[n].treatments.map(t=>t.kind)).toEqual(steps);
    expect(d.teeth[n].treatments.every(t=>t.status==="recommended"&&!t.surfaces?.length)).toBe(true);
  }
  expect(validateDraft(d).filter(i=>i.severity==="blocking")).toEqual([]);
  expect(generateHebrewRecord(d)).not.toContain("טיפול שבוצע");
});
it("keeps planned steps, refuses conflicting or mixed targets atomically",()=>{
  const d=emptyDraft();
  d.teeth[36].treatments=[{id:"a",kind:"core",status:"planned",tooth:36,material:"Gradia"}];
  expect(planState(d,[36],["fiber-core","temporary-crown"])).toBe("conflict");
  appendPlan(d,[36,84],["core","temporary-crown"]);
  expect(d.teeth[36].treatments).toHaveLength(1);
  appendPlan(d,[36],["core","temporary-crown"]);
  expect(d.teeth[36].treatments).toHaveLength(2);
  expect(d.teeth[36].treatments[0].material).toBe("Gradia");
});
it("describes missing sites, Locator and relining without inventing a tooth",()=>{
  const d=emptyDraft();
  d.teeth[46].missing=true;
  appendPlan(d,[46],["implant-core","implant-crown"]);
  d.generalTreatments=[
    {id:"a",kind:"overdenture",jaw:"lower",implantCount:4,overdentureAttachment:"locator",status:"recommended"},
    {id:"b",kind:"relining",jaw:"upper",relineKind:"soft-chairside",status:"recommended"}
  ];
  expect(validateDraft(d).filter(i=>i.severity==="blocking")).toEqual([]);
  const text=generateHebrewRecord(d);
  expect(text).toContain("באזור 46");
  expect(text).toContain("4 שתלים, מחברי Locator");
  expect(text).toContain("ריפוד רך במרפאה");
});

it.each(TREATMENTS.map(([kind])=>kind))("renders surfaces only for fillings in both plans: %s",kind=>{
  const d=emptyDraft();
  const item=(tooth:number):Treatment=>({id:String(tooth),tooth,kind,status:"recommended",surfaces:["M","O","D"]});
  d.teeth[36].treatments=[item(36)];
  d.alternativeTreatments=[item(14),item(15)];
  const text=generateHebrewRecord(d);
  const [primary,alternative]=text.split("תוכנית טיפול 2:");
  expect(alternative).toBeTruthy();
  const filling=["filling","filling-replacement","temporary-filling"].includes(kind);
  expect(primary.includes("MOD")).toBe(filling);
  expect(alternative.includes("MOD")).toBe(filling);
  expect(d.teeth[36].treatments[0].surfaces).toEqual(["M","O","D"]);
});
