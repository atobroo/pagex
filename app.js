/* PageX Website — EN/RU i18n, single APP_STORE_URL constant, Before/After slider, scroll reveal */

(function () {
  "use strict";

  // Insert your App Store URL here when published — every App Store button updates automatically:
  const APP_STORE_URL = "https://apps.apple.com/app/id6843955875";

  const SUPPORTED_LANGS = ["en", "ru"];
  const RU_REGIONS = ["ru", "kk", "ky", "uz", "be"];
  const STORAGE_KEY = "pagex_lang";

  const I18N = {
    en: {
      page_title_home: "PageX — Clean book scans on Mac & iPhone",
      page_desc_home: "PageX cleans hundreds of book pages in minutes — straightens, whitens and sharpens text while keeping photos, stamps and signatures untouched. On Mac and iPhone, completely offline.",
      page_title_privacy: "Privacy Policy — PageX",
      page_desc_privacy: "PageX Privacy Policy: no accounts, no servers, no tracking. All scan cleanup and OCR happen on your device.",
      page_title_terms: "Terms of Use — PageX",
      page_desc_terms: "Terms of Use for PageX, free trial, and PageX Pro subscription.",
      page_title_support: "Support — PageX",
      page_desc_support: "PageX support and frequently asked questions for Mac and iPhone.",

      nav_features: "Features",
      nav_tools: "Tools",
      nav_iphone: "iPhone",
      nav_pricing: "Pricing",
      nav_support: "Support",
      nav_try_free: "Try free",
      back_home: "← Back to PageX",

      cta_soon: "Coming soon to the App Store",
      cta_try_7days: "Try free for 7 days",
      cta_download: "Download on the App Store",
      cta_see_pricing: "See pricing",

      hero_title: "Book scans that look like a flatbed scanner made them.",
      hero_subtitle: "PageX cleans hundreds of pages in minutes — straightens, whitens and sharpens text, while photos, stamps and signatures stay untouched.",
      hero_meta: "7 days free · Mac · iPhone · Works offline",
      hero_mac_alt: "PageX on Mac showing a 616-page book overview ready for export",
      hero_phone_alt: "PageX Studio on iPhone with offline PDF and scanning tools",

      fact1_kicker: "Scale",
      fact1_val: "600+ page books",
      fact2_kicker: "Privacy",
      fact2_val: "Works fully offline",
      fact3_kicker: "Access",
      fact3_val: "Mac + iPhone, one subscription",
      fact4_kicker: "Recognition",
      fact4_val: "Kazakh · Russian · English OCR",

      ba_eyebrow: "Before & After",
      ba_title: "Yellowed paper in. Crisp white pages out.",
      ba_desc: "Photographed indoors with a phone. PageX removes shadows and paper cast while keeping ink sharp.",
      ba_before: "Before",
      ba_after: "After PageX",
      ba_hint: "Drag to compare",
      ba_aria: "Compare scan before and after PageX",
      ba_before_alt: "Book page photographed on a phone with yellow paper and shadow",
      ba_after_alt: "Same book page after PageX cleanup: crisp white paper and sharp text",

      feat_eyebrow: "Built for real books",
      feat_title: "Four things PageX gets right.",

      f1_tag: "Batch cleanup",
      f1_title: "Clean whole books",
      f1_desc: "Drop a folder of scans or a 600-page PDF — PageX splits spreads, straightens tilted lines, whitens paper and clears specks in one pass.",
      f1_alt: "PageX on Mac processing a 616-page book across Analysis & Protection and Cleaning & Restoration",

      f2_tag: "Illustration guard",
      f2_title: "Protects what matters",
      f2_desc: "Photographs, archival drawings, stamps and handwritten signatures are detected automatically and shielded from harsh whitening.",
      f2_alt: "Book map with purple protected pages and recently processed pages carrying protection shields",

      f3_tag: "Quality control",
      f3_title: "Check only what needs you",
      f3_desc: "Instead of paging through 600 sheets by hand, PageX flags the handful with clipped text, blur or skew for fast one-key review.",
      f3_alt: "Pages with issues list and Quick Review workflow in PageX on Mac",

      f4_tag: "Seamless handoff",
      f4_title: "iPhone → Mac → back",
      f4_desc: "Capture pages, redact IDs or sign contracts on your iPhone, then send the project straight to Mac for heavy book cleanup.",
      f4_mac_alt: "PageX on Mac showing documents received in the From iPhone sidebar",
      f4_phone_alt: "PageX Studio screen on iPhone",

      tools_eyebrow: "Everything included",
      tools_title: "One studio for Mac and iPhone.",
      tools_desc: "Every document tool you actually reach for — offline, fast, and included in one subscription.",

      // Row 1 — Mac tools
      t_clean_title: "Clean books",
      t_clean_desc: "Straighten, whiten and despeckle hundreds of pages in one pass.",
      t_blocker_title: "Blocker",
      t_blocker_desc: "Lock photos, stamps and margins so cleanup never touches them.",
      t_ocr_title: "Recognize text (OCR)",
      t_ocr_desc: "Searchable PDFs in Kazakh, Russian, English and more.",
      t_editor_title: "Editor & signature",
      t_editor_desc: "Reorder pages, protect with a password and place ink signatures.",
      t_qr_title: "QR Studio",
      t_qr_desc: "Create offline QR codes that never expire and drop them into PDFs.",
      t_office_title: "PDF → Word / Excel",
      t_office_desc: "Convert documents to editable .docx, .xlsx and Markdown offline.",
      t_batch_title: "Batch & hot folder",
      t_batch_desc: "Watch a scanner folder and clean incoming books automatically.",

      // Row 2 — iPhone tools
      t_cam_title: "Scan with camera",
      t_cam_desc: "Auto-edge capture that flattens book curves and removes shadows.",
      t_send_title: "Send to Mac",
      t_send_desc: "Transfer .pagex projects with originals directly to your Mac.",
      t_redact_title: "Redact",
      t_redact_desc: "Permanently black out IINs, bank cards and phone numbers in PDFs.",
      t_trans_title: "Photo translation",
      t_trans_desc: "Translate text right over a photographed page without retyping.",
      t_card_title: "Card → Contacts",
      t_card_desc: "Point at a business card and save name, phone and email in a tap.",
      t_reader_title: "Reader & listen",
      t_reader_desc: "Read cleaned books comfortably or listen to recognized text aloud.",
      t_p2pdf_title: "Photos → PDF",
      t_p2pdf_desc: "Combine gallery photos into a clean, compact PDF in seconds.",

      priv_eyebrow: "Privacy by architecture",
      priv_title: "Your documents never leave your devices.",
      priv_desc: "Everything runs locally on your Mac and iPhone — no remote servers, no uploads, no accounts.",
      priv1_title: "100% on-device",
      priv1_desc: "Cleanup, illustration protection, OCR and PDF conversion execute purely on your Mac and iPhone.",
      priv2_title: "Only your iCloud",
      priv2_desc: "Optional project sync uses your personal iCloud Drive — we never see or store your files.",
      priv3_title: "Zero accounts or trackers",
      priv3_desc: "No sign-up wall, no analytics SDKs, no ads. Open PageX and start working immediately.",
      priv_link: "Read Privacy Policy →",

      aud_eyebrow: "Who uses PageX",
      aud_title: "Made for people who work with real paper.",
      aud1_title: "Libraries & archives",
      aud1_desc: "Digitize rare editions and regional press at scale without losing illustrations.",
      aud2_title: "Students & researchers",
      aud2_desc: "Turn library chapters into crisp, searchable PDFs you can quote and highlight.",
      aud3_title: "Lawyers & offices",
      aud3_desc: "Clean contracts, redact personal numbers, sign and export confidential files offline.",
      aud4_title: "Families digitizing old books",
      aud4_desc: "Preserve heirloom albums, diaries and out-of-print family books with care.",

      story_eyebrow: "Why PageX exists",
      story_quote: "“Built in Kazakhstan by a developer who used to digitize old books by hand.”",
      story_body: "Every tool in PageX grew out of real shelves — 600-page volumes with yellowed paper, fragile photographs, tight deadlines and zero patience for bloated cloud apps.",
      story_name: "Aidos Marat",
      story_role: "Creator of PageX · Independent developer",

      price_eyebrow: "Simple pricing",
      price_title: "One subscription for Mac and iPhone.",
      price_desc: "Start with 7 days free. Full access on every Apple device signed in with your Apple ID.",
      price_month_name: "Monthly",
      price_month_period: "/ month",
      price_year_name: "Annual",
      price_year_period: "/ year",
      price_save: "Save 50%",
      price_trial: "7 days free",
      price_f1: "Mac and iPhone included",
      price_f2: "Unlimited books and pages",
      price_f3: "Offline OCR & all PDF tools",
      price_note: "Cancel anytime in App Store settings. Prices in USD; local prices in your App Store.",

      final_title: "Try PageX free for 7 days.",
      final_desc: "Clean whole books on Mac and scan on iPhone — privately, offline, without friction.",

      footer_tagline: "Clean book scans and offline PDF tools for Mac and iPhone.",
      footer_col_product: "Product",
      footer_col_support: "Support",
      footer_col_legal: "Legal",
      footer_help: "Help & FAQ",
      footer_contact: "Contact",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms of Use",
      mailto_subject: "PageX — Support"
    },

    ru: {
      page_title_home: "PageX — Чистые сканы книг на Mac и iPhone",
      page_desc_home: "PageX за минуты чистит сотни страниц: выравнивает, отбеливает и делает текст чётким, а фото, печати и подписи не трогает. На Mac и iPhone, полностью офлайн.",
      page_title_privacy: "Политика конфиденциальности — PageX",
      page_desc_privacy: "Политика конфиденциальности PageX: без аккаунтов, серверов и трекеров. Вся очистка и OCR выполняются на устройстве.",
      page_title_terms: "Условия использования — PageX",
      page_desc_terms: "Условия использования PageX, пробного периода и подписки PageX Pro.",
      page_title_support: "Поддержка — PageX",
      page_desc_support: "Поддержка PageX и ответы на частые вопросы для Mac и iPhone.",

      nav_features: "Возможности",
      nav_tools: "Инструменты",
      nav_iphone: "iPhone",
      nav_pricing: "Цены",
      nav_support: "Поддержка",
      nav_try_free: "Попробовать",
      back_home: "← На главную PageX",

      cta_soon: "Скоро в App Store",
      cta_try_7days: "7 дней бесплатно",
      cta_download: "Скачать в App Store",
      cta_see_pricing: "Смотреть цены",

      hero_title: "Сканы книг — как с планшетного сканера.",
      hero_subtitle: "PageX за минуты чистит сотни страниц: выравнивает, отбеливает и делает текст чётким, а фото, печати и подписи не трогает.",
      hero_meta: "7 дней бесплатно · Mac · iPhone · Работает офлайн",
      hero_mac_alt: "PageX на Mac: обзор книги на 616 страниц, готовой к проверке и экспорту",
      hero_phone_alt: "PageX Studio на iPhone с офлайн-инструментами для PDF и сканов",

      fact1_kicker: "Масштаб",
      fact1_val: "Книги на 600+ страниц",
      fact2_kicker: "Приватность",
      fact2_val: "Полностью офлайн",
      fact3_kicker: "Доступ",
      fact3_val: "Mac + iPhone, одна подписка",
      fact4_kicker: "Распознавание",
      fact4_val: "OCR: казахский · русский · английский",

      ba_eyebrow: "До и после",
      ba_title: "Жёлтая бумага на входе. Чистый белый лист на выходе.",
      ba_desc: "Снято на телефон при обычном освещении. PageX убирает тени и желтизну, сохраняя чёткость шрифта.",
      ba_before: "До",
      ba_after: "После PageX",
      ba_hint: "Потяните, чтобы сравнить",
      ba_aria: "Сравнить скан до и после обработки в PageX",
      ba_before_alt: "Страница книги, снятая на телефон: жёлтая бумага и тень",
      ba_after_alt: "Та же страница после PageX: чистый белый лист и чёткий текст",

      feat_eyebrow: "Для настоящих книг",
      feat_title: "Четыре вещи, которые PageX делает правильно.",

      f1_tag: "Пакетная очистка",
      f1_title: "Чистит целые книги",
      f1_desc: "Перетащите папку со сканами или PDF на 600 страниц — PageX разделит развороты, выровняет строки, отбелит фон и уберёт пыль за один проход.",
      f1_alt: "Экран обработки книги на 616 страниц в PageX на Mac",

      f2_tag: "Защита иллюстраций",
      f2_title: "Бережёт то, что важно",
      f2_desc: "Фотографии, архивные рисунки, печати и живые подписи находятся автоматически и защищаются от отбеливания.",
      f2_alt: "Карта книги с фиолетовыми защищёнными страницами и лента последних обработанных страниц",

      f3_tag: "Контроль качества",
      f3_title: "Проверяйте только важное",
      f3_desc: "Вместо просмотра всех 600 листов вручную PageX отмечает те несколько страниц с перекосом, обрезкой или размытием для быстрой проверки одной клавишей.",
      f3_alt: "Список проблемных страниц и режим быстрой проверки в PageX на Mac",

      f4_tag: "Общий процесс",
      f4_title: "iPhone → Mac → обратно",
      f4_desc: "Снимайте страницы, скрывайте личные данные или подписывайте документы на iPhone и отправляйте проект на Mac для глубокой чистки.",
      f4_mac_alt: "PageX на Mac с разделом «С iPhone» в боковой панели",
      f4_phone_alt: "Экран Студии PageX на iPhone",

      tools_eyebrow: "Всё включено",
      tools_title: "Одна студия для Mac и iPhone.",
      tools_desc: "Все нужные инструменты для книг и PDF — быстро, офлайн и в одной подписке.",

      // Row 1 — Mac tools
      t_clean_title: "Чистка книг",
      t_clean_desc: "Выравнивает, отбеливает и убирает шум на сотнях страниц сразу.",
      t_blocker_title: "Блокатор",
      t_blocker_desc: "Защищает фото, печати и поля, чтобы чистка их не затрагивала.",
      t_ocr_title: "Распознать текст (OCR)",
      t_ocr_desc: "PDF с поиском по тексту на казахском, русском, английском и других языках.",
      t_editor_title: "Редактор и подпись",
      t_editor_desc: "Порядок страниц, защита паролем и аккуратная живая подпись.",
      t_qr_title: "QR-студия",
      t_qr_desc: "Вечные офлайн QR-коды с оформлением и вставкой прямо в PDF.",
      t_office_title: "PDF → Word / Excel",
      t_office_desc: "Локальная конвертация в редактируемые .docx, .xlsx и Markdown.",
      t_batch_title: "Пакет и горячая папка",
      t_batch_desc: "Автоматически чистит книги, как только файлы попадают в папку.",

      // Row 2 — iPhone tools
      t_cam_title: "Сканер камерой",
      t_cam_desc: "Автозахват границ, выпрямление изгиба книги и удаление теней.",
      t_send_title: "Отправить на Mac",
      t_send_desc: "Передача проекта .pagex с оригиналами напрямую на ваш Mac.",
      t_redact_title: "Скрыть данные",
      t_redact_desc: "Надёжно закрашивает ИИН, номера карт и телефоны в PDF.",
      t_trans_title: "Перевод по фото",
      t_trans_desc: "Перевод текста прямо поверх снимка страницы без перепечатки.",
      t_card_title: "Визитка → Контакты",
      t_card_desc: "Наведите камеру на визитку и сохраните контакт в одно касание.",
      t_reader_title: "Читалка и озвучка",
      t_reader_desc: "Удобное чтение очищенных книг и озвучивание распознанного текста.",
      t_p2pdf_title: "Фото → PDF",
      t_p2pdf_desc: "Собирает снимки из галереи в аккуратный компактный PDF за секунды.",

      priv_eyebrow: "Приватность в основе",
      priv_title: "Ваши документы не покидают ваши устройства.",
      priv_desc: "Вся обработка идёт локально на Mac и iPhone — без серверов, загрузок и аккаунтов.",
      priv1_title: "100% на устройстве",
      priv1_desc: "Чистка, защита иллюстраций, OCR и конвертация выполняются процессором вашего устройства.",
      priv2_title: "Только ваш iCloud",
      priv2_desc: "Резервные копии по желанию хранятся в вашем личном iCloud Drive — доступа у нас нет.",
      priv3_title: "Без аккаунтов и слежки",
      priv3_desc: "Никаких регистраций, рекламных баннеров и аналитики. Открыли — сразу работаете.",
      priv_link: "Читать Политику конфиденциальности →",

      aud_eyebrow: "Для кого",
      aud_title: "Сделано для тех, кто работает с настоящей бумагой.",
      aud1_title: "Библиотеки и архивы",
      aud1_desc: "Оцифровывайте редкие фонды и периодику потоком, не теряя иллюстрации.",
      aud2_title: "Студенты и исследователи",
      aud2_desc: "Превращайте главы из читального зала в чёткие PDF с поиском по тексту.",
      aud3_title: "Юристы и офисы",
      aud3_desc: "Чистите договоры, скрывайте личные номера, подписывайте и отправляйте офлайн.",
      aud4_title: "Семьи и домашние архивы",
      aud4_desc: "Бережно сохраняйте старые семейные книги, дневники и памятные издания.",

      story_eyebrow: "История создания",
      story_quote: "«Сделано в Казахстане разработчиком, который сам оцифровывал старые книги.»",
      story_body: "Каждый инструмент PageX родился на реальных полках — из 600-страничных томов с пожелтевшей бумагой, хрупкими фотографиями и нежеланием мириться с громоздкими облачными сервисами.",
      story_name: "Айдос Марат",
      story_role: "Автор PageX · Независимый разработчик",

      price_eyebrow: "Прозрачные цены",
      price_title: "Одна подписка на Mac и iPhone.",
      price_desc: "Начните с 7 дней бесплатно. Полный доступ на всех устройствах с вашим Apple ID.",
      price_month_name: "Месяц",
      price_month_period: "/ месяц",
      price_year_name: "Год",
      price_year_period: "/ год",
      price_save: "Выгода 50%",
      price_trial: "7 дней бесплатно",
      price_f1: "Mac и iPhone в одной подписке",
      price_f2: "Без ограничений по книгам и страницам",
      price_f3: "Офлайн OCR и все инструменты PDF",
      price_note: "Отмена в любой момент в настройках App Store. Цены в USD; в вашем App Store — в местной валюте.",

      final_title: "Попробуйте PageX бесплатно 7 дней.",
      final_desc: "Чистите целые книги на Mac и сканируйте на iPhone — спокойно, быстро и приватно.",

      footer_tagline: "Чистые сканы книг и офлайн-инструменты PDF для Mac и iPhone.",
      footer_col_product: "Продукт",
      footer_col_support: "Поддержка",
      footer_col_legal: "Документы",
      footer_help: "Справка и FAQ",
      footer_contact: "Написать нам",
      footer_privacy: "Политика конфиденциальности",
      footer_terms: "Условия использования",
      mailto_subject: "PageX — поддержка"
    }
  };

  function detectDefaultLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {}

    const navLangs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    const primary = String(navLangs[0] || "").toLowerCase().split("-")[0];
    if (RU_REGIONS.includes(primary)) {
      return "ru";
    }
    return "en";
  }

  function applyLanguage(lang, persist) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = "en";
    const dict = I18N[lang];

    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-active-lang", lang);

    const pageKind = document.body.getAttribute("data-page") || "home";
    const titleKey = "page_title_" + pageKind;
    const descKey = "page_desc_" + pageKind;
    if (dict[titleKey]) document.title = dict[titleKey];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict[descKey]) metaDesc.setAttribute("content", dict[descKey]);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (key && dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".js-mailto-support").forEach(function (el) {
      const subj = encodeURIComponent(dict.mailto_subject || "PageX — Support");
      el.setAttribute("href", "mailto:pagex.support@icloud.com?subject=" + subj);
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    updateAppStoreButtons(dict);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {}
    }
  }

  function updateAppStoreButtons(dict) {
    const hasLink = typeof APP_STORE_URL === "string" && APP_STORE_URL.trim().length > 0;
    document.querySelectorAll(".js-appstore-btn").forEach(function (btn) {
      const label = btn.querySelector(".js-appstore-label");
      const liveKey = btn.getAttribute("data-live-i18n") || "cta_download";
      if (label) {
        label.textContent = hasLink ? (dict[liveKey] || dict.cta_download) : dict.cta_soon;
      }
      if (hasLink) {
        btn.setAttribute("href", APP_STORE_URL);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener");
        btn.removeAttribute("aria-disabled");
        btn.classList.remove("is-disabled");
      } else {
        btn.removeAttribute("href");
        btn.setAttribute("aria-disabled", "true");
        btn.classList.add("is-disabled");
      }
    });
  }

  function initBeforeAfter() {
    const stage = document.getElementById("ba-stage");
    const range = document.getElementById("ba-range");
    if (!stage || !range) return;

    function setPos(val) {
      const clamped = Math.max(0, Math.min(100, Number(val)));
      stage.style.setProperty("--pos", clamped + "%");
      range.value = String(clamped);
    }

    range.addEventListener("input", function () {
      setPos(range.value);
    });

    // Direct pointer dragging anywhere on the stage for buttery mouse & touch control
    let dragging = false;
    function updateFromClientX(clientX) {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPos(pct);
    }

    stage.addEventListener("pointerdown", function (e) {
      dragging = true;
      updateFromClientX(e.clientX);
      if (stage.setPointerCapture) {
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (stage.releasePointerCapture) {
        try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    }

    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    setPos(range.value || 50);
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    items.forEach(function (el) { observer.observe(el); });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", function () {
      const isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"), true);
      });
    });

    applyLanguage(detectDefaultLang(), false);
    initBeforeAfter();
    initReveal();
    initMobileMenu();
  });
})();
