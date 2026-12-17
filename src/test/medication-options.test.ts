import {it,expect} from "vitest";
import {medicationFromPreset,MEDICATION_PRESETS,repeatedIngredients} from "../domain/medication-catalog";
import {emptyDraft} from "../domain/fixtures";
import {validateDraft} from "../domain/clinical-rules";
import {generateHebrewRecord} from "../domain/hebrew-templates";

it.each(MEDICATION_PRESETS.map(p=>p.id))("keeps the regimen blank for %s",id=>{
  const item=medicationFromPreset(id,"a");
  expect(item.dose).toBeUndefined();
  expect(item.frequency).toBeUndefined();
  expect(item.duration).toBeUndefined();
});
it.each(["moxypen-500","zeto-250","flagyl-250"] as const)("requires confirmation without asserting allergy for %s",id=>{
  const d=emptyDraft();
  const item=medicationFromPreset(id,"new");
  d.medications=[item];
  expect(item.allergyCheck).toBe("not-checked");
  expect(item.status).toBe("recommended");
  expect(generateHebrewRecord(d)).not.toContain("אלרגיה");
  expect(validateDraft(d).some(i=>i.id==="antibiotic-check-new"&&i.severity==="blocking")).toBe(true);
  item.clinicianSelectionConfirmed=true;
  expect(validateDraft(d).some(i=>i.id==="antibiotic-check-new")).toBe(false);
});
it("keeps oral care recommendations distinct from prescriptions",()=>{
  const d=emptyDraft();
  d.medications=[medicationFromPreset("sensodyne","a"),medicationFromPreset("corsodyl-rinse","b"),medicationFromPreset("saline-rinse","c")];
  const text=generateHebrewRecord(d);
  expect(text).toContain("משחת שיניים לשיניים רגישות מסוג Sensodyne");
  expect(text).toContain("שטיפות פה עם Corsodyl");
  expect(text).toContain("שטיפות פה עם מי מלח");
  expect(text).not.toMatch(/נרשם מרשם|ניתנה תרופה/);
});
it("flags shared ingredients, including products with different names",()=>{
  const advil=medicationFromPreset("advil-200","a");
  expect(repeatedIngredients([advil,medicationFromPreset("nurofen-200","b")]).join()).toContain("ibuprofen");
  expect(repeatedIngredients([advil,medicationFromPreset("acamol-500","c")])).toEqual([]);
});
