import {it,expect} from "vitest";
import {groupedPerformedTexts} from "../domain/performed-treatment";
import {generateHebrewRecord} from "../domain/hebrew-templates";
import {emptyDraft} from "../domain/fixtures";
import type {FixedPerformedAct,RemovablePerformedAct} from "../domain/types";
const fixed=(kind:FixedPerformedAct["kind"],extra:Partial<FixedPerformedAct>={}):FixedPerformedAct=>({
 id:kind,category:"fixed",kind,target:{type:"tooth",teeth:[43]},visitId:"v",
 status:"completed",clinicianConfirmed:true,...extra
});
const removable=(kind:RemovablePerformedAct["kind"],extra:Partial<RemovablePerformedAct>={}):RemovablePerformedAct=>({
 id:kind,category:"removable",kind,target:{type:"construction",constructionId:"upper-denture",jaw:"upper"},
 visitId:"v",status:"completed",clinicianConfirmed:true,...extra
});
it("writes preparation, scan and temporary crown as one paragraph, keeping every parameter",()=>{
 const acts=[fixed("fiber-post-core",{material:"Core-Flo DC"}),fixed("crown-preparation"),fixed("fixed-scan"),fixed("temporary-crown-placement",{shade:"A2"}),fixed("temporary-crown-cementation",{cement:"Temp-Bond"})];
 const paragraphs=groupedPerformedTexts(acts);
 expect(paragraphs).toHaveLength(1);
 expect(paragraphs[0].match(/43/g)).toHaveLength(1);
 for(const text of ["Core-Flo DC","A2","Temp-Bond","פוסט סיבי","השחזת שן","סריקה דיגיטלית","כתר זמני"])expect(paragraphs[0]).toContain(text);
 const d=emptyDraft();d.performedActs=acts;
 expect(generateHebrewRecord(d)).toContain(paragraphs[0]);
});
it("combines denture stages and keeps refusal and laboratory instructions explicit",()=>{
 const acts=[removable("centric-relation"),removable("shade-selection",{shade:"A3"}),removable("wax-try-in",{waxTryInOutcome:"rearrangement",waxTryInRearrangementReason:"שינוי קו אמצע"})];
 const text=groupedPerformedTexts(acts);
 expect(text).toHaveLength(1);
 expect(text[0].match(/upper-denture/g)).toHaveLength(1);
 for(const value of ["יחס מרכזי","A3","לא אושר","שינוי קו אמצע","לא ניתן אישור"])expect(text[0]).toContain(value);
 expect(text[0]).not.toContain("נמסרה");
});
it("keeps dates, visits, teeth, constructions, prosthesis types and splints separate",()=>{
 const a=fixed("crown-preparation");
 for(const extra of [{visitId:"other"},{performedAt:"2026-12-17"},{target:{type:"tooth" as const,teeth:[44]}}]){
   expect(groupedPerformedTexts([a,fixed("fixed-scan",extra)])).toHaveLength(2);
 }
 expect(groupedPerformedTexts([removable("centric-relation"),removable("shade-selection",{target:{type:"construction",jaw:"upper",constructionId:"other"}})])).toHaveLength(2);
 expect(groupedPerformedTexts([removable("centric-relation"),removable("night-guard-impression")])).toHaveLength(2);
 expect(groupedPerformedTexts([removable("centric-relation",{prosthesisType:"complete"}),removable("shade-selection",{prosthesisType:"partial-acrylic"})])).toHaveLength(2);
});
it("omits unconfirmed stages and keeps single-stage text unchanged",()=>{
 const acts=[fixed("crown-preparation"),fixed("fixed-scan",{clinicianConfirmed:false as never})];
 expect(groupedPerformedTexts(acts)).toEqual(groupedPerformedTexts([acts[0]]));
 expect(groupedPerformedTexts(acts)[0]).not.toContain("סריקה");
});
