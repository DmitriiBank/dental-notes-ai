import {describe,expect,it} from "vitest";
import {firstAidPresets,getClinicalPhrase,renderClinicalPhrase,groupFirstAidSelections} from "@/domain/first-aid-catalog";
import {PERFORMED_CATALOG,performedActText} from "@/domain/performed-treatment";
import {performedActSchema} from "@/domain/structured-validation";
import {emptyDraft} from "@/domain/fixtures";
import {generateHebrewRecord} from "@/domain/hebrew-templates";
import type {EmergencyPerformedAct} from "@/domain/types";

const emergency=(kind:EmergencyPerformedAct["kind"],tooth:number):EmergencyPerformedAct=>({id:kind,category:"emergency",kind,target:{type:"tooth",teeth:[tooth]},visitId:"v",status:"completed",clinicianConfirmed:true});

describe("Corsodyl and first aid ready phrases",()=>{
 it("offers separately confirmed gel, rinse and actual irrigation in performed treatment",()=>{
  for(const kind of ["corsodyl-gel-advice","corsodyl-rinse-advice","corsodyl-irrigation"] as const){
   const item=PERFORMED_CATALOG.find(entry=>entry.kind===kind);
   expect(item).toBeDefined();
   expect(performedActSchema.safeParse(emergency(kind,26)).success).toBe(true);
  }
  expect(performedActText(emergency("corsodyl-gel-advice",26))).toContain("הומלץ על שימוש מקומי");
  expect(performedActText(emergency("corsodyl-rinse-advice",26))).toContain("הומלץ על שטיפות פה");
  expect(performedActText(emergency("corsodyl-irrigation",26))).toContain("בוצעה שטיפה בתמיסת Corsodyl");
 });
 it("does not invent Corsodyl irrigation from gel or rinse recommendations",()=>{
  const d=emptyDraft();d.performedActs=[emergency("corsodyl-gel-advice",26),emergency("corsodyl-rinse-advice",26)];
  const text=generateHebrewRecord(d);
  expect(text).toContain("Corsodyl");
  expect(text).not.toContain("בוצעה שטיפה בתמיסת Corsodyl");
 });
 it("offers a separate confirmed Corsodyl irrigation in the emergency abscess preset",()=>{
  const preset=firstAidPresets.find(item=>item.id==="er.abscess");
  expect(preset?.performed).toContain("done.corsodyl_irrigation");
  const id="done.corsodyl_irrigation";
  expect(getClinicalPhrase(id)?.requiresConfirmation).toBe(true);
  expect(renderClinicalPhrase({phraseId:id,vars:{region:"26"},confirmed:false})).toBeNull();
  expect(renderClinicalPhrase({phraseId:id,vars:{region:"26"},confirmed:true})).toContain("Corsodyl");
 });
 it("keeps phrase selections separate per confirmed tooth",()=>{
  const selections=[26,27].map(tooth=>({phraseId:"done.tempbond_crown",vars:{tooth},confirmed:true}));
  const lines=groupFirstAidSelections(selections).get("completed")??[];
  expect(lines).toHaveLength(2);
  expect(lines.join(" ")).toContain("26");
  expect(lines.join(" ")).toContain("27");
 });
});