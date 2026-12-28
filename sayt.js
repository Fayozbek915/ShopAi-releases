// O‘zbekcha matn index.html ning o‘zida turadi, bu yerda faqat ruscha va inglizchasi.
const TARJIMA = {
  uz: {},
  ru: {
    title: "Sellify: касса и склад для магазина", skip: "Перейти к скачиванию",
    nav1: "Возможности", nav2: "POS-терминал", nav3: "Вопросы",
    h1: "Весь учёт магазина в одной программе",
    lead: "Сканируйте штрих-код, принимайте оплату, печатайте чек. Остатки, долги и прибыль Sellify считает сам, даже без интернета.",
    hero: "Скачать для Windows", how: "Как установить?", mob: "Sellify работает на компьютере. Откройте эту страницу на компьютере или POS-терминале.",
    aKassa: "Касса Sellify: пять товаров в корзине, к оплате 96 500 сумов", aPos: "Главная страница Sellify на экране POS-терминала",
    f0: "Весь торговый день, от начала до конца",
    f1: "Склад", f1p: "Разложите товары по категориям, укажите закупочную и продажную цену. С каждой продажей остаток уменьшается сам.",
    f1a: "Штуки, кг, литры или коробки", f1b: "Предупреждения о малом остатке и сроке годности", f1c: "Перенос товаров из Excel и CSV",
    f2: "Тетрадь долгов", f2p: "Кто, что и на какую сумму взял в долг и когда вернёт, хранится в одном месте. После оплаты долг уменьшается сам.",
    f2a: "Срок для каждого долга", f2b: "Напоминание, когда срок близко", f2c: "Можно внести и долги из старой тетради",
    f3: "Продажи и прибыль", f3p: "Смотрите, сколько продано и сколько прибыли осталось за день, неделю или месяц.",
    f3a: "Наличные, карты и долги отдельно", f3b: "Самые продаваемые товары", f3c: "Выгрузка в Excel или CSV",
    p1: "Устанавливается и на POS-терминал", p1p: "Если на терминале Windows 10 или 11, Sellify ставится на него как на обычный компьютер и открывается на весь экран.",
    p1a: "Быстрая продажа с USB-сканером, а без него с камерой", p1b: "Наличные, Uzcard, Humo, Visa, смешанная оплата и долг",
    p1c: "Сдача показана крупными цифрами", p1d: "Чек выходит на принтер или в PDF",
    d0: "Скачайте Sellify", k1: "Устройство", k1v: "Компьютер, ноутбук, POS-терминал", k2: "Система", k2v: "Windows 10 или 11, 64-бит",
    k3: "Версия", k4: "Размер",
    get: "Скачать", s0: "Установка",
    w1: "Дважды щёлкните скачанный файл Sellify_Setup.exe.",
    w2: "Если Windows покажет синее предупреждение, нажмите «Подробнее», затем «Выполнить в любом случае».",
    w3: "Выберите язык и нажмите «Установить».", w4: "В конце нажмите «Да», и программа откроется.",
    q0: "Частые вопросы",
    q1: "Почему Windows показывает предупреждение?", r1: "У установочного файла пока нет платной цифровой подписи, поэтому Windows считает его «неизвестным». Скачивайте файл только с этой страницы.",
    q7: "Подойдёт ли любой POS-терминал?", r7: "Подойдёт терминал с Windows 10 (версия 1809 и новее) или Windows 11, 64-бит. На терминал с Android установить нельзя.",
    q2: "Нужен ли интернет?", r2: "Он нужен для скачивания и обновления. Продажи, склад, долги и отчёты работают без интернета.",
    q3: "Где хранятся мои данные?", r3: "На вашем компьютере. Если он сломается или потеряется, данные пропадут, поэтому время от времени сохраняйте копию на флешку или в другое место.",
    q4: "Что делать, когда выйдет новая версия?", r4: "Программа сама найдёт её и покажет кнопку «Обновить». Товары и продажи сохранятся.",
    q8: "Shop AI и Sellify это одна программа?", r8: "Да, Sellify это новое название Shop AI. Если у вас установлен Shop AI, нажмите «Обновить»: сменится название, а товары и продажи сохранятся.",
    q5: "Какой сканер подойдёт?", r5: "USB-сканер, который подключается к компьютеру как клавиатура. Если сканера нет, используйте камеру компьютера.",
    q6: "Что делать, если нужна помощь?", r6: "Нажмите кнопку «Помощь» в программе и напишите, сообщение придёт к нам.",
    foot: "Магазин, покупатели и суммы на снимках показаны для примера.", old: "Все версии",
  },
  en: {
    title: "Sellify: till and stock app for shops", skip: "Skip to downloads",
    nav1: "Features", nav2: "POS terminal", nav3: "Questions",
    h1: "Run your whole shop from one app",
    lead: "Scan the barcode, take the payment, print the receipt. Sellify keeps track of stock, customer credit and profit for you, even offline.",
    hero: "Download for Windows", how: "How do I install it?", mob: "Sellify runs on a computer. Open this page on your computer or POS terminal.",
    aKassa: "Sellify till: five items in the basket, 96,500 so‘m to pay", aPos: "Sellify home page on a POS terminal screen",
    f0: "A day of trading, start to finish",
    f1: "Stock", f1p: "Sort products into categories and enter the cost and selling price. Every sale lowers the stock count for you.",
    f1a: "Pieces, kg, litres or boxes", f1b: "Alerts for low stock and expiry dates", f1c: "Import products from Excel and CSV",
    f2: "Customer credit", f2p: "See who owes what, for which goods, and when it is due. When a payment comes in, the debt goes down by itself.",
    f2a: "A due date for every debt", f2b: "A reminder when the date is close", f2c: "Add debts from your old notebook too",
    f3: "Sales and profit", f3p: "See how much you sold and how much profit is left for the day, week or month.",
    f3a: "Cash, card and credit shown separately", f3b: "Your best-selling products", f3c: "Export to Excel or CSV",
    p1: "Installs on your POS terminal too", p1p: "If the terminal runs Windows 10 or 11, Sellify installs just as it does on a computer and opens full screen.",
    p1a: "Fast sales with a USB scanner, or a camera if you have none", p1b: "Cash, Uzcard, Humo, Visa, split payment and credit",
    p1c: "Change shown in large digits", p1d: "Receipts go to a printer or PDF",
    d0: "Download Sellify", k1: "Device", k1v: "Computer, laptop, POS terminal", k2: "System", k2v: "Windows 10 or 11, 64-bit",
    k3: "Version", k4: "Size",
    get: "Download", s0: "How to install",
    w1: "Double-click the downloaded Sellify_Setup.exe file.",
    w2: "If Windows shows a blue warning, click “More info”, then “Run anyway”.",
    w3: "Choose your language and click “Install”.", w4: "Click “Yes” at the end and the app opens.",
    q0: "Common questions",
    q1: "Why does Windows show a warning?", r1: "The installer does not have a paid digital signature yet, so Windows calls it “unrecognised”. Only download the file from this page.",
    q7: "Will any POS terminal do?", r7: "It needs Windows 10 (version 1809 or newer) or Windows 11, 64-bit. It cannot be installed on a terminal that runs Android.",
    q2: "Do I need the internet?", r2: "You need it to download and update. Sales, stock, credit and reports work offline.",
    q3: "Where is my data kept?", r3: "On your own computer. If it breaks or gets lost, the data goes with it, so save a copy to a USB stick or another place from time to time.",
    q4: "What happens when a new version comes out?", r4: "The app finds it and shows an “Update” button. Your products and sales are kept.",
    q8: "Are Shop AI and Sellify the same app?", r8: "Yes, Sellify is the new name of Shop AI. If you have Shop AI installed, press “Update”: the name changes and your products and sales are kept.",
    q5: "Which scanner works?", r5: "A USB scanner that connects to the computer like a keyboard. Without one, use the computer’s camera.",
    q6: "What if I need help?", r6: "Press the “Help” button in the app and write to us. Your message reaches us.",
    foot: "The shop, customers and amounts in the pictures are examples.", old: "All versions",
  },
};
const $$ = (s) => [...document.querySelectorAll(s)];
const uz = TARJIMA.uz;
uz.title = document.title;
for (const e of $$("[data-t]")) uz[e.dataset.t] = e.textContent;
for (const e of $$("[data-alt]")) uz[e.dataset.alt] ??= e.alt;

function chiz(til) {
  const t = TARJIMA[til];
  document.documentElement.lang = til;
  document.title = t.title;
  for (const e of $$("[data-t]")) e.textContent = t[e.dataset.t];
  for (const e of $$("[data-alt]")) e.alt = t[e.dataset.alt];
  for (const b of $$("[data-til]")) b.ariaPressed = b.dataset.til === til;
}

function xotira(yangi) {  // ba’zi brauzerlarda localStorage yopiq bo‘ladi
  try { return yangi ? localStorage.setItem("sayt-til", yangi) : localStorage.getItem("sayt-til"); } catch { return null; }
}

for (const b of $$("[data-til]")) b.onclick = () => { xotira(b.dataset.til); chiz(b.dataset.til); };
const soralgan = new URLSearchParams(location.search).get("til") || xotira();
chiz(Object.hasOwn(TARJIMA, soralgan ?? "") ? soralgan : "uz");

// Versiya va hajm GitHub’dan olinadi. Javob kelmasa, bu ikki qator ko‘rinmaydi, yuklash tugmasi baribir ishlaydi.
fetch("https://api.github.com/repos/Fayozbek915/ShopAi-releases/releases/latest").then((r) => r.ok ? r.json() : null).then((d) => {
  const fayl = d?.assets?.find((a) => a.name === "Sellify_Setup.exe");
  if (!fayl) return;
  for (const [id, qiymat] of [["versiya", d.tag_name.replace(/^v/, "")], ["hajm", `${Math.round(fayl.size / 1e6)} MB`]]) {
    const e = document.getElementById(id);
    e.textContent = qiymat;
    e.parentElement.hidden = false;
  }
}).catch(() => {});

// Sahifa pastga tushganda bo‘limlar navbat bilan chiqadi (ko‘rinishi sayt.css oxirida)
if (matchMedia("(prefers-reduced-motion:no-preference)").matches) {
  const kuzatuvchi = new IntersectionObserver((lar) => {
    for (const { target: e, isIntersecting, boundingClientRect: r } of lar) {
      if (!isIntersecting && r.top > 0) continue;  // hali pastda
      e.classList.remove("kut");
      kuzatuvchi.unobserve(e);
    }
  }, { rootMargin: "0px 0px -80px" });
  for (const e of $$("main h2, main h3, main p:not(details p), main li, article > img, .mono, .chek, details")) {
    if (e.parentElement.closest(".chek") || e.getBoundingClientRect().top < innerHeight) continue;
    if (e.matches("li, details")) e.style.setProperty("--kech", `${[...e.parentElement.children].indexOf(e) * 0.09}s`);
    e.classList.add("chiq", "kut");
    kuzatuvchi.observe(e);
  }
}
