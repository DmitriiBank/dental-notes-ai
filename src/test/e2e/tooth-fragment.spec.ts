import {test,expect} from "@playwright/test";
test("first aid records a mobile fragment and its removal without extracting the tooth",async({page})=>{
 await page.goto("/");await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
 const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
 await click("43");await click("Первая помощь");
 await page.getByRole("button",{name:/Откол зуба · подвижный осколок/}).click();
 const note=page.getByLabel("Предпросмотр записи на иврите");
 await expect(note).not.toHaveValue(/הסרת המקטע/);
 page.once("dialog",d=>d.accept());
 await page.getByRole("button",{name:/Добавить полный подтверждённый/}).click();
 await expect(note).toHaveValue(/שבר של חלק משן 43[\s\S]*מקטע נייד[\s\S]*הסרת המקטע הנייד משן 43/);
 await expect(note).not.toHaveValue(/עקיר|הרדמה|אנטיביוט/);
 await page.locator('button[title="Отменить"]').click();
 await expect(note).not.toHaveValue(/הסרת המקטע/);
});
