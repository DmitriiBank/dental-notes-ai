import {it,expect} from "vitest";
import {emptyDraft} from "../domain/fixtures";
import {buildVisit} from "../domain/visit-templates";
import {groupedPerformedTexts} from "../domain/performed-treatment";

it("writes a compact confirmed filling note with explicit anesthesia technique",()=>{
 const d=emptyDraft();d.teeth[43].surfaces=["I","D"];
 const acts=buildVisit(d,[43],["anesthesia","old-filling-removal","caries-removal","composite-filling","occlusal-adjustment","finishing-polishing"],{agent:"Articaine 4% 1:100,000",amount:"0.5 ml",technique:"Инфильтрационная",material:"Filtek",shade:"A2"},"visit");
 const text=groupedPerformedTexts(acts).join("\n");
 expect(text).toContain("באינפילטרציה");
 expect(text).toContain("Filtek");expect(text).toContain("A2");
 expect(text.match(/43/g)).toHaveLength(2);
 expect(text.match(/\(ID\)/g)).toHaveLength(1);
 expect(text).toContain("התאמת סגר");expect(text).toContain("גימור וליטוש");
});
it("does not infer an anesthesia technique or merge techniques",()=>{
 const d=emptyDraft();
 const acts=buildVisit(d,[43],["anesthesia"],{agent:"Articaine",technique:"Проводниковая (блок)"},"v");
 expect(groupedPerformedTexts(acts).join()).toContain("בחסימה עצבית");
 const old=buildVisit(d,[43],["anesthesia"],{agent:"Articaine"},"v");
 expect(groupedPerformedTexts(old).join()).toContain("הרדמה מקומית");
 expect(groupedPerformedTexts([...acts,...old])).toHaveLength(2);
});
