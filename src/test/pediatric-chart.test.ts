import {expect,it} from "vitest";
import {emptyDraft} from "../domain/fixtures";
import {canPlanTreatment,CONSULTATION_TYPES,consultationText} from "../domain/consultation-catalog";
import {generateHebrewRecord} from "../domain/hebrew-templates";
import {primaryRadiographic,pulpRadiographic,conflictingImages} from "../domain/primary-findings";
import type {ConsultationType} from "../domain/types";

it("recommends hygiene without a consultation and restricts plan drafting",()=>{
 const types=Object.keys(CONSULTATION_TYPES) as ConsultationType[];
 expect(types.filter(canPlanTreatment).sort()).toEqual(["pediatric-dentist","prosthodontic-consultant","restorative-dentist"]);
 for(const type of types){
   const text=consultationText({id:"a",type,target:{kind:"plan"},status:"recommended",reasons:[],completionConfirmed:false});
   expect(text?.includes("הכנת תוכנית טיפול")).toBe(canPlanTreatment(type));
   if(type==="hygienist")expect(text).toBe("הומלץ על טיפול אצל שיננית");
 }
});
it("prints only reviewed pediatric and pulp observations with their Hebrew labels",()=>{
 for(const [id,,label] of [...primaryRadiographic,...pulpRadiographic]){
   const d=emptyDraft();
   d.imaging=[{id:"x",kind:"periapical",status:"recommended",target:"שן 84",findings:[id]}];
   expect(generateHebrewRecord(d)).not.toContain(label);
   d.imaging[0].status="reviewed";
   const text=generateHebrewRecord(d);
   expect(text).toContain("שן 84");
   expect(text).toContain(label);
 }
 expect(conflictingImages("deciduous-root-intact","deciduous-resorption-full")).toBe(true);
 expect(conflictingImages("successor-unseen","successor-present")).toBe(true);
 expect(conflictingImages("deciduous-physiologic","deciduous-resorption-half")).toBe(false);
});
