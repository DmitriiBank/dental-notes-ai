import {test,expect} from "@playwright/test";
test("filling template exposes anesthesia technique and writes one treatment paragraph",async({page})=>{
 await page.goto("/");await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
 const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
 await click("43");await click("Проведённое лечение");
 await page.getByRole("checkbox",{name:/Анестезия|анестезия/}).check();
 await page.getByLabel("Вид анестезии",{exact:true}).selectOption("Инфильтрационная");
 await page.getByLabel("Анестетик",{exact:true}).selectOption("Articaine 4% 1:100,000");
 await page.getByLabel("Объём",{exact:true}).selectOption("0.5 ml");
 await page.getByLabel("Материал пломбы",{exact:true}).selectOption("Filtek");
 await page.getByLabel("Цвет",{exact:true}).selectOption("A2");
 page.once("dialog",dialog=>dialog.accept());
 await click("Подтвердить лечение и добавить");
 await expect(page.getByLabel("Предпросмотр записи на иврите")).toHaveValue(/באינפילטרציה.*0.5 ml[\s\S]*בשן 43.*Filtek.*A2/);
});
