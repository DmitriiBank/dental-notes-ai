import {describe,it,expect} from "vitest";
import {emptyDraft} from "../domain/fixtures";
import {normalizeDraft} from "../domain/normalize-draft";
import {formatTeeth,UPPER,PRIMARY_TEETH,surfacesFor,jawFor,isFDI,toothRanges} from "../domain/teeth";
import {buildVisit,templateSteps,visitTemplates,visitConflict} from "../domain/visit-templates";
import {generateHebrewRecord} from "../domain/hebrew-templates";
import {performedActSchema} from "../domain/structured-validation";
import {firstAidPresets,getClinicalPhrase} from "../domain/first-aid-catalog";
import {toggleImplantFinding} from "../domain/implant-findings";

describe("Chart to Hebrew record",()=>{
 it("keeps mixed dentition and upgrades existing charts",()=>{
  const old=emptyDraft();
  PRIMARY_TEETH.forEach(n=>delete old.teeth[n]);
  old.teeth[14].findings=["intact"];
  const d=normalizeDraft(old);
  expect(d.teeth[14].findings).toEqual(["intact"]);
  expect(d.teeth[54].findings).toEqual([]);
  expect(PRIMARY_TEETH.every(isFDI)).toBe(true);
  expect([19,50,56,66,76,86].some(isFDI)).toBe(false);
  expect(jawFor(64)).toBe("upper");
  expect(surfacesFor(64)).toContain("P");
  expect(surfacesFor(84)).toContain("L");
 });
 it("compresses complete spans without filling gaps or losing surfaces",()=>{
  const teeth=UPPER.slice(1,-1);
  expect(formatTeeth([...teeth].reverse())).toBe("17-27");
  expect(formatTeeth(teeth.filter(n=>n!==11))).toBe("17-12, 21-27");
  expect(formatTeeth(PRIMARY_TEETH)).toBe("55-65, 85-75");
  expect(toothRanges(["14 (O)","15 (MO)","16 (O)"])).toHaveLength(3);
 });
 it("renders every template with valid confirmed stages",()=>{
  const d=emptyDraft();
  for(const t of visitTemplates){
    const steps=templateSteps(t);
    const acts=buildVisit(d,[84],steps,{},"now");
    expect(acts).toHaveLength(steps.length);
    for(const a of acts)expect(performedActSchema.safeParse(a).success).toBe(true);
  }
  for(const t of firstAidPresets){
    for(const group of [t.complaint,t.findings,t.performed,t.recommendations]){
      expect(group.length).toBeGreaterThan(0);
      for(const id of group)expect(getClinicalPhrase(id)).toBeDefined();
    }
  }
 });
 it("separates extraction and filling details",()=>{
  const d=emptyDraft();
  d.performedActs=buildVisit(d,[84],["extraction","hemostasis"],{},"v");
  expect(visitConflict(d,buildVisit(d,[84],["surgical-extraction"],{},"v"))).toBeTruthy();
  d.performedActs.push(...buildVisit(d,UPPER.slice(1,-1),["composite-filling"],{material:"Filtek",shade:"A2"},"v"));
  const text=generateHebrewRecord(d);
  expect(text).toContain("עקירת שן 84");
  expect(text).toContain("17-27");
  expect(text.match(/Filtek/g)).toHaveLength(1);
  expect(text).toContain("A2");
  expect(text).not.toMatch(/הרדמה|תפירה/);
 });
 it("records existing implant abutments independently of missing teeth and performed work",()=>{
  const d=emptyDraft();d.teeth[14].missing=true;
  toggleImplantFinding(d,[14],"implant-abutment");
  expect(generateHebrewRecord(d)).toContain("שתל באזור 14: מבנה על שתל");
  expect(generateHebrewRecord(d)).not.toContain("טיפול שבוצע");
  toggleImplantFinding(d,[14],"implant-abutment");
  expect(d.implants).toHaveLength(1);
  expect(d.teeth[14].missing).toBe(true);
 });
});
