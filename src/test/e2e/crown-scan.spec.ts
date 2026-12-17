import {test,expect} from "@playwright/test";
test("scan visit is available with shade and cement and supports undo",async({page})=>{
 await page.goto("/");await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
 const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
 await click("43");await click("Проведённое лечение");
 await page.getByLabel("Шаблон лечения").selectOption({label:"Сканирование под коронку · снятие и фиксация временной"});
 await page.getByLabel("Цвет",{exact:true}).selectOption("A3");
 await page.getByLabel("Цемент",{exact:true}).selectOption("Temp-Bond");
 const note=page.getByLabel("Предпросмотр записи на иврите");
 await expect(note).not.toHaveValue(/סריקה דיגיטלית/);
 page.once("dialog",d=>d.accept());
 await click("Подтвердить лечение и добавить");
 await expect(note).toHaveValue(/הוסר כתר זמני.*סריקה דיגיטלית.*A3.*הדבקה זמנית.*Temp-Bond/);
 await page.locator('button[title="Отменить"]').click();
 await expect(note).not.toHaveValue(/סריקה דיגיטלית/);
});
