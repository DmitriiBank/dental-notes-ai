// Labels describe a clinician's observations. No selection is inferred from age or FDI.
export const primaryClinical=[
 ["primary-present","Молочный зуб","שן חלב"],
 ["primary-retained","Задержавшийся молочный зуб","שן חלב שנותרה מעבר למועד הנשירה"],
 ["primary-exfoliating","Молочный зуб в стадии смены","שן חלב בתהליך נשירה"],
 ["primary-mobility-1","Подвижность I степени","ניידות בדרגה I"],
 ["primary-mobility-2","Подвижность II степени","ניידות בדרגה II"],
 ["primary-mobility-3","Подвижность III степени","ניידות בדרגה III"],
 ["primary-infra","Инфраокклюзия","תת־סגר של שן חלב"],
 ["primary-ankylosis","Подозрение на анкилоз","חשד לאנקילוזה של שן חלב"],
 ["primary-double-row","Постоянный зуб прорезывается вторым рядом","בקיעת שן קבועה לצד שן החלב"],
 ["primary-lingual","Постоянный зуб прорезывается язычно","בקיעת השן הקבועה בצד הלשוני של שן החלב"],
 ["primary-buccal","Постоянный зуб прорезывается вестибулярно","בקיעת השן הקבועה בצד הבוקאלי של שן החלב"],
 ["primary-steel","Стандартная металлическая коронка (SSC)","כתר טרומי ממתכת"],
 ["primary-space","Удерживатель места","שומר מקום"],
 ["primary-pulp-open","Вскрыта полость зуба","לשכת המוך פתוחה"],
 ["primary-exposed","Обнажение пульпы","חשיפת מוך"]
] as const;
export const primaryRadiographic=[
 ["deciduous","Молочный зуб на снимке","מודגמת שן חלב"],
 ["deciduous-root-intact","Резорбция корней не определяется","לא נראית ספיגת שורשים בשן החלב"],
 ["deciduous-resorption","Резорбция корней","נראית ספיגת שורשים בשן החלב"],
 ["deciduous-resorption-start","Начальная резорбция корней","נראית ספיגת שורשים התחלתית בשן החלב"],
 ["deciduous-resorption-third","Резорбция примерно на 1/3 длины корня","נראית ספיגה של כשליש מאורך השורש"],
 ["deciduous-resorption-half","Резорбция примерно на 1/2 длины корня","נראית ספיגה של כמחצית מאורך השורש"],
 ["deciduous-resorption-two-thirds","Резорбция примерно на 2/3 длины корня","נראית ספיגה של כשני שלישים מאורך השורש"],
 ["deciduous-resorption-advanced","Почти полная резорбция корней","נראית ספיגת שורשים כמעט מלאה בשן החלב"],
 ["deciduous-resorption-full","Корни полностью резорбированы","נראית ספיגה מלאה של שורשי שן החלב"],
 ["deciduous-physiologic","Физиологическая резорбция","מראה המתאים לספיגת שורשים פיזיולוגית"],
 ["deciduous-pathologic","Подозрение на патологическую резорбцию","חשד לספיגת שורשים פתולוגית"],
 ["deciduous-asymmetric","Неравномерная резорбция корней","ספיגת שורשים לא סימטרית"],
 ["deciduous-internal","Внутренняя резорбция","נראית ספיגה פנימית בשן החלב"],
 ["deciduous-external","Наружная резорбция","נראית ספיגה חיצונית של השורש"],
 ["deciduous-remnant","Остаток корня молочного зуба","מודגמת שארית שורש של שן חלב"],
 ["deciduous-furcation","Межкорневое просветление","מודגם אזור רדיולוצנטי בין שורשי שן החלב"],
 ["deciduous-furcation-clear","Без изменений в области фуркации","לא נראים שינויים באזור פיצול השורשים"],
 ["deciduous-pulpotomy","Признаки ранее проведённой пульпотомии","מראה מתאים לקיטוע מוך קודם"],
 ["deciduous-pulpectomy","Пломбировочный материал в каналах молочного зуба","מודגם חומר מילוי בתעלות שן החלב"],
 ["deciduous-ssc","Металлическая коронка на молочном зубе","מודגם כתר טרומי ממתכת על שן החלב"],
 ["successor-present","Визуализируется зачаток постоянного зуба","מודגם נבט השן הקבועה המחליפה"],
 ["successor-unseen","Зачаток постоянного зуба на этом снимке не виден","נבט השן הקבועה המחליפה אינו מודגם בצילום זה"],
 ["successor-between","Зачаток между корнями молочного зуба","נבט השן הקבועה מודגם בין שורשי שן החלב"],
 ["successor-development","Корень постоянного зуба формируется","שורש השן הקבועה בתהליך התפתחות"],
 ["successor-open-apex","Незакрытая верхушка постоянного зуба","חוד השורש של השן הקבועה פתוח"],
 ["successor-erupting","Постоянный зуб в процессе прорезывания","השן הקבועה בתהליך בקיעה"],
 ["successor-ectopic","Эктопическое положение постоянного зуба","השן הקבועה בעמדה אקטופית"],
 ["successor-displaced","Смещение зачатка постоянного зуба","נראית סטייה במנח נבט השן הקבועה"],
 ["successor-follicle","Расширение фолликулярного пространства","נראית הרחבה של המרווח הפוליקולרי"]
] as const;
export const pulpRadiographic=[
 ["open-pulp-chamber","Вскрыта полость зуба","מודגמת לשכת מוך פתוחה"],
 ["pulp-access","Сформирован эндодонтический доступ","מודגם חלל גישה אנדודונטי"],
 ["caries-near-pulp","Кариозная полость близка к полости зуба","מודגם נגע עששתי בסמיכות ללשכת המוך"],
 ["caries-to-pulp","Кариозная полость сообщается с полостью зуба","מודגם קשר בין חלל העששת ללשכת המוך"],
 ["caries-pulp-suspected","Подозрение на сообщение с полостью зуба","חשד לקשר בין חלל העששת ללשכת המוך"]
] as const;
const stages=primaryRadiographic.map(([id])=>String(id)).filter(id=>id.startsWith("deciduous-resorption"));
const exclusive:string[][]=[
 ["deciduous-root-intact",...stages],
 ...["deciduous-internal","deciduous-external","deciduous-asymmetric","deciduous-pathologic","deciduous-physiologic"].map(k=>["deciduous-root-intact",k]),
 ["deciduous-physiologic","deciduous-pathologic"],
 ["deciduous-furcation-clear","deciduous-furcation","furcation-radiolucency"],
 ["caries-near-pulp","caries-to-pulp","caries-pulp-suspected"],
 ...primaryRadiographic.filter(([id])=>id.startsWith("successor-")&&id!=="successor-unseen").map(([id])=>["successor-unseen",id])
];
export function conflictingImages(a:string,b:string){
 return a!==b&&exclusive.some(g=>g.includes(a)&&g.includes(b));
}
