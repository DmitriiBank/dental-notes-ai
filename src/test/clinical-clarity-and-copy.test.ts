import {describe,expect,it} from "vitest";
import {emptyDraft} from "@/domain/fixtures";
import {validateDraft} from "@/domain/clinical-rules";
import {generateHebrewRecord} from "@/domain/hebrew-templates";
import {performedActSchema} from "@/domain/structured-validation";
import {performedActText,PERFORMED_CATALOG} from "@/domain/performed-treatment";
import {medicationText} from "@/domain/structured-clinical-text";
import type {FixedPerformedAct,RestorativePerformedAct} from "@/domain/types";

const fixed=(kind:FixedPerformedAct["kind"]):FixedPerformedAct=>({id:kind,kind,category:"fixed",target:{type:"tooth",teeth:[26]},visitId:"now",status:"completed",clinicianConfirmed:true});

describe("clear clinical wording, prescribing and copy validation",()=>{
 it("flags planned RCT before crown as review rather than blocking the clinical record",()=>{
  const d=emptyDraft();
  d.teeth[26].treatments=[{id:"r",kind:"rct",status:"planned",tooth:26},{id:"c",kind:"zirconia-crown",status:"planned",tooth:26}];
  const issues=validateDraft(d);
  expect(issues).toContainEqual(expect.objectContaining({id:"sequence-26",severity:"review"}));
  expect(issues.filter(issue=>issue.severity==="blocking")).toEqual([]);
  expect(generateHebrewRecord(d)).toContain("טיפול שורש");
 });
 it("accepts Ultra Blend in a confirmed cavity liner and includes the selected material",()=>{
  const act:RestorativePerformedAct={id:"liner",category:"restorative",kind:"cavity-liner",target:{type:"tooth",teeth:[36]},visitId:"v",status:"completed",clinicianConfirmed:true,material:"Ultra Blend"};
  expect(performedActSchema.safeParse(act).success).toBe(true);
  const d=emptyDraft();d.performedActs=[act];
  expect(generateHebrewRecord(d)).toContain("Ultra Blend");
 });
 it("separates permanently cemented crown from bridge without generating 'or'",()=>{
  expect(PERFORMED_CATALOG.some(item=>item.kind==="bridge-permanent-cementation")).toBe(true);
  for(const kind of ["crown-permanent-cementation","bridge-permanent-cementation"] as const)expect(performedActSchema.safeParse(fixed(kind)).success).toBe(true);
  expect(performedActText(fixed("crown-permanent-cementation"))).toContain("הדבקה קבועה של כתר");
  expect(performedActText(fixed("bridge-permanent-cementation"))).toContain("הדבקה קבועה של גשר");
  expect(performedActText(fixed("crown-permanent-cementation"))).not.toContain("או גשר");
 });
 it("does not claim a conditional night guard correction after a confirmed delivery with correction",()=>{
  const act=PERFORMED_CATALOG.find(item=>item.kind==="night-guard-delivery-adjustment");
  expect(act).toBeDefined();
  const d=emptyDraft();
  d.performedActs=[{id:"a",category:"removable",kind:"night-guard-delivery-adjustment",target:{type:"jaw",jaw:"upper"},visitId:"v",status:"completed",clinicianConfirmed:true}];
  expect(generateHebrewRecord(d)).not.toContain("לפי הצורך");
  expect(generateHebrewRecord(d)).toContain("בוצעה התאמת הסד");
 });
 it("puts all prescriptions and medication recommendations at the end after the treatment plan",()=>{
  const d=emptyDraft();
  d.teeth[26].treatments=[{id:"c",kind:"zirconia-crown",status:"planned",tooth:26}];
  d.medications=[{id:"a",name:"Augmentin",status:"prescribed",allergyCheck:"no-known-allergy",dose:"875/125 mg",frequency:"פעמיים ביום",duration:"7 ימים"},{id:"b",name:"Ibuprofen",status:"recommended",allergyCheck:"not-checked"}];
  const note=generateHebrewRecord(d);
  expect(note.indexOf("תיעוד תרופתי:")).toBeGreaterThan(note.indexOf("תוכנית טיפול והמלצות:"));
  expect(note.lastIndexOf("Augmentin")).toBeGreaterThan(note.indexOf("Ibuprofen"));
  expect(note).not.toContain("פרטי הטיפול התרופתי אינם ידועים במלואם");
  expect(note).not.toContain("מצב אלרגיות לא נבדק");
 });
 it("does not print ambiguous unconfirmed prescription detail flags",()=>{
  const item={id:"m",name:"Augmentin",status:"prescribed" as const,allergyCheck:"not-checked" as const,unknownDetails:true};
  expect(medicationText(item)).not.toContain("פרטי הטיפול התרופתי אינם ידועים");
 });
});
