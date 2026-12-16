import {test,expect} from "@playwright/test";

test.beforeEach(async({page})=>{
  await page.goto("/");
  await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
  page.on("dialog",dialog=>dialog.accept());
});

test("primary extraction needs confirmation, supports undo and preserves mixed selection",async({page})=>{
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  const preview=page.getByLabel("Предпросмотр записи на иврите");
  await click("24");
  await page.getByRole("checkbox",{name:/Молочные зубы/}).check();
  await click("84");
  await expect(page.getByRole("heading",{name:"Выбрано: 24, 84"})).toBeVisible();
  await click("Снять выбор зуба 24");
  await click("Проведённое лечение");
  await page.getByLabel("Шаблон лечения").selectOption({label:"Удаление зуба"});
  await page.getByRole("checkbox",{name:"Кровотечение остановлено"}).check();
  await expect(preview).not.toHaveValue(/עקירת שן/);
  await click("Подтвердить лечение и добавить");
  await expect(preview).toHaveValue(/עקירת שן 84.*עצירת דימום/);
  await page.locator('button[title="Отменить"]').click();
  await expect(preview).not.toHaveValue(/עקירת שן/);
  await page.locator('button[title="Повторить"]').click();
  await expect(preview).toHaveValue(/עקירת שן 84/);
});

test("implant findings and full arch filling in first aid",async({page})=>{
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  const preview=page.getByLabel("Предпросмотр записи на иврите");
  await click("46");
  await page.getByRole("button",{name:/Мивне на импланте/}).click();
  await expect(preview).toHaveValue(/שתל באזור 46: מבנה על שתל/);
  await click("Вся верхняя");
  await click("18");
  await click("28");
  await click("Первая помощь");
  await page.getByLabel("Шаблон лечения").selectOption({label:"Композитная пломба"});
  await page.getByLabel("Материал пломбы",{exact:true}).selectOption("Filtek");
  await page.getByLabel("Цвет",{exact:true}).selectOption("A2");
  await click("Подтвердить лечение и добавить");
  await expect(preview).toHaveValue(/17-27, חומר Filtek, גוון A2/);
});
