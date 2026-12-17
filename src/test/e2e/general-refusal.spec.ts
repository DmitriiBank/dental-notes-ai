import {test,expect} from "@playwright/test";
test("records general refusal without a plan or an empty decision card",async({page})=>{
 await page.goto("/");await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
 await page.getByRole("button",{name:"Альтернативы",exact:true}).click();
 await expect(page.getByRole("button",{name:"Добавить решение пациента",exact:true})).toBeDisabled();
 await page.getByRole("button",{name:"Пациент отказался от лечения",exact:true}).click();
 await expect(page.getByLabel("Предпросмотр записи на иврите")).toHaveValue(/המטופל אינו מעוניין בטיפול בשלב זה/);
 await expect(page.getByLabel("Предпросмотр записи на иврите")).not.toHaveValue(/הסיכונים הוסברו|החלופות הוסברו/);
 await expect(page.getByRole("button",{name:"Копировать итоговую запись",exact:true})).toBeEnabled();
 await expect(page.getByLabel("Связанная предложенная процедура")).toHaveCount(0);
});
test("previously saved empty decision cards can be removed",async({page})=>{
 await page.goto("/");await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
 await page.getByRole("button",{name:"Сохранить локально",exact:true}).click();
 await page.evaluate(()=>{
   const saved=JSON.parse(localStorage.getItem("dental-notes-demo")!);
   saved.draft.patientDecisions=[{id:"empty",offeredProcedureId:"",label:"",status:"pending",treatmentDeferred:false,documentedExplanation:false,risksExplained:false,alternativesExplained:false}];
   localStorage.setItem("dental-notes-demo",JSON.stringify(saved));
 });
 await page.getByRole("button",{name:"Загрузить локальный черновик",exact:true}).click();
 await page.getByRole("button",{name:"Альтернативы",exact:true}).click();
 await expect(page.getByRole("button",{name:"Копировать итоговую запись",exact:true})).toBeDisabled();
 await page.getByRole("button",{name:"Удалить решение пациента",exact:true}).click();
 await expect(page.getByRole("button",{name:"Копировать итоговую запись",exact:true})).toBeEnabled();
});
