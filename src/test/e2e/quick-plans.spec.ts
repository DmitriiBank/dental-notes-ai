import {test,expect,type Page} from "@playwright/test";

const click=(page:Page,name:string)=>page.getByRole("button",{name,exact:true}).click();
const note=(page:Page)=>page.getByLabel("Предпросмотр записи на иврите");
test.beforeEach(async({page})=>{
  await page.goto("/");
  await expect(page.locator('main[data-hydrated="true"]')).toBeVisible();
});
test("four stages in three clicks, undo as one plan",async({page})=>{
  await click(page,"36");
  await click(page,"Лечение");
  await click(page,"Каналы → מבנה → временная → цирконий");
  await expect(note(page)).toHaveValue(/טיפול שורש.*מבנה.*כתר זמני.*כתר זירקוניה/);
  await expect(note(page)).not.toHaveValue(/טיפול שבוצע/);
  await expect(page.getByRole("button",{name:"Копировать итоговую запись"})).toBeEnabled();
  await page.locator('button[title="Отменить"]').click();
  await expect(note(page)).not.toHaveValue(/טיפול שורש|מבנה|כתר זמני|כתר זירקוניה/);
});
test("two partial dentures keep both jaws, splint needs no tooth",async({page})=>{
  await click(page,"Лечение");
  await click(page,"Частичный съемный протез · верх");
  await click(page,"Частичный съемный протез · низ");
  await expect(note(page)).toHaveValue(/תותבת חלקית נשלפת ללסת העליונה.*תותבת חלקית נשלפת ללסת התחתונה/);
  await click(page,"Жесткая ночная каппа · верх");
  await expect(note(page)).toHaveValue(/ללסת העליונה סד לילה קשיח/);
});
test("first aid keeps separate surfaces and requires both",async({page})=>{
  await click(page,"36");await click(page,"37");await click(page,"Первая помощь");
  await page.getByRole("button",{name:/Острая боль из-за кариеса/}).click();
  const add=page.getByRole("button",{name:/Добавить полный подтверждённый/});
  await click(page,"Поверхность M зуба 36");
  await expect(add).toBeDisabled();
  await expect(page.getByText("Укажите поверхности для зубов 37",{exact:true})).toBeVisible();
  await click(page,"Поверхность D зуба 37");
  page.once("dialog",dialog=>dialog.accept());
  await add.click();
  await expect(note(page)).toHaveValue(/עששת בשן 36 במשטחים M/);
  await expect(note(page)).toHaveValue(/עששת בשן 37 במשטחים D/);
});
test("a filling keeps MOD while a crown on the same tooth has no surface",async({page})=>{
  for(const name of ["36","M","O","D","Первичный кариес","Лечение"])await click(page,name);
  await page.getByRole("button",{name:/^Пломба /}).click();
  await page.getByRole("button",{name:/^Циркониевая коронка /}).click();
  const text=await note(page).inputValue();
  expect(text).toContain("עששת ראשונית");
  expect(text).toContain("כתר זירקוניה");
  const plan=text.split("תוכנית טיפול והמלצות:")[1];
  expect(plan).toContain("ביצוע שחזור, משטחים MOD");
  expect(plan.match(/MOD/g)).toHaveLength(1);
});
