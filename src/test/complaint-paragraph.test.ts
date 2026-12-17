import {it,expect} from "vitest";
import {complaintParagraph,COMPLAINT_CATALOG} from "../domain/complaint-catalog";
it("joins reported complaints while keeping their targets and qualifiers",()=>{
 const text=complaintParagraph(["לדברי המטופל/ת, כאב בשן 36, בעוצמה חזקה.","לדברי המטופל/ת, רגישות לקור בשן 37.","המטופל הגיע להמשך טיפול."]);
 expect(text.match(/לדברי המטופל\/ת/g)).toHaveLength(1);
 expect(text).toBe("לדברי המטופל/ת, כאב בשן 36, בעוצמה חזקה, וכן רגישות לקור בשן 37. המטופל הגיע להמשך טיפול.");
});
it("makes absence of complaints general and keeps standalone text intact",()=>{
 expect(COMPLAINT_CATALOG.find(c=>c.id==="no-complaints")?.scope).toBe("general");
 expect(complaintParagraph(["לדברי המטופל/ת, אין תלונות."])).toBe("לדברי המטופל/ת, אין תלונות.");
});
