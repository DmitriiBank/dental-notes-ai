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

test("reviewed primary image, hygienist and pediatric plan",async({page})=>{
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  const preview=page.getByLabel("Предпросмотр записи на иврите");
  await page.getByRole("checkbox",{name:/Молочные зубы/}).check();
  await click("84");
  await click("Снимки");
  await click("Добавить исследование");
  await page.getByLabel("Статус снимка").selectOption("reviewed");
  await click("Корни полностью резорбированы");
  await click("Вскрыта полость зуба");
  await expect(preview).toHaveValue(/שן 84.*ספיגה מלאה.*לשכת מוך פתוחה/);
  await click("Консультации и направления");
  await page.getByRole("button",{name:/שיננית/}).click();
  await expect(preview).toHaveValue(/הומלץ על טיפול אצל שיננית/);
  await expect(preview).not.toHaveValue(/ייעוץ/);
  await page.getByRole("button",{name:/רופא שיניים לילדים/}).click();
  await page.getByLabel("Объект консультации").selectOption("plan");
  await expect(preview).toHaveValue(/רופא שיניים לילדים לצורך הכנת תוכנית טיפול/);
});
