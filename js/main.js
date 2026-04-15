/* ========================================
   MAIN JS - FAYREX
   هذا الملف مسؤول عن:
   1) الترجمة عربي / إنجليزي
   2) تغيير اتجاه الصفحة RTL / LTR
   3) زر اللغة
   4) سلوك منيو الجوال
   5) سلايدر صفحة التواصل
   6) فلتر صفحة الأعمال
   7) لايت بوكس صفحة الأعمال
   8) صور الأعمال (كل مشروع فيه 5 صور)
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ========================================
     1) عناصر أساسية مشتركة
     هذا القسم يجهز العناصر اللي نحتاجها في كل الموقع
  ======================================== */
  const html = document.documentElement;
  const body = document.body;

  const langToggleBtn = document.getElementById("langToggle");
  const navToggle = document.getElementById("nav-toggle");
  const siteNavLinks = document.querySelectorAll(".site-nav a");
  const siteNav = document.querySelector(".site-nav");
  const menuBtn = document.querySelector(".menu-btn");
  const footerLogoLink = document.querySelector(".footer-logo-link");

  /* ========================================
     2) ترجمة الموقع
     هذا القسم فيه كل النصوص بالعربي والإنجليزي
  ======================================== */
  const translations = {
    en: {
      /* الهيدر */
      nav_home: "Home",
      nav_about: "About",
      nav_services: "Services",
      nav_work: "Work",
      nav_contact: "Contact",

      /* الصفحة الرئيسية */
      hero_title: "Not Just Design. Engineering Logic.",
      hero_text:
        "Converting complex requirements into structured digital realities, where logic dictates form and every pixel serves a purpose, while every line of code serves a function.",
      hero_btn_work: "View Work",
      hero_btn_contact: "Contact",

      showcase_label: "Explore",
      showcase_title: "Core Design and Technical Disciplines",
      showcase_desc:
        "Focused areas of work across branding, interfaces, websites, and digital systems.",

      card_branding_title: "Branding & Graphic Design",
      card_branding_desc:
        "Visual identity, logo design, and cohesive brand systems.",

      card_uiux_title: "UI/UX Design",
      card_uiux_desc: "Clean interfaces and structured user experiences.",

      card_website_title: "Web Design & Development",
      card_website_desc:
        "Professional business websites designed and built with clean structure.",

      card_pos_title: "POS Systems",
      card_pos_desc: "Digital cashier and structured system interfaces.",

      /* صفحة من نحن */
      about_label: "ABOUT",
      about_title:
        "Design direction shaped by structure, clarity, and engineering logic.",
      about_desc:
        "FAYREX approaches digital work with a balance of visual refinement, structured thinking, and practical execution.",

      about_intro_label: "WHO WE ARE",
      about_intro_title:
        "A design direction built on clarity, purpose, and digital structure.",
      about_intro_text_1:
        "FAYREX is focused on digital work that feels visually clean, logically arranged, and professionally presented. The aim is not simply to make things look better, but to make them feel clearer, stronger, and more intentional.",
      about_intro_text_2:
        "From brand identity to interfaces, websites, and system-oriented screens, every project is approached with structure, balance, and a practical understanding of how design should function in real use.",

      about_areas_label: "CORE AREAS",
      about_areas_title: "Four focused digital disciplines",
      about_areas_desc:
        "A clear direction across brand identity, interface design, web presentation, and structured system work.",

      about_branding_title: "Branding & Graphic Design",
      about_branding_desc:
        "Visual identity, logo direction, and brand systems designed to feel clear, balanced, and memorable.",

      about_uiux_title: "UI/UX Design",
      about_uiux_desc:
        "Clean interfaces and structured user experiences shaped around flow, clarity, and usability.",

      about_web_title: "Web Design & Development",
      about_web_desc:
        "Professional websites designed and built with visual consistency, cleaner structure, and stronger presentation.",

      about_pos_title: "POS Systems",
      about_pos_desc:
        "Digital cashier and structured system interfaces developed with a focus on logic, flow, and practical use.",

      about_process_label: "APPROACH",
      about_process_title: "A clear and structured way of working",
      about_process_desc:
        "Each project moves through a focused process shaped by clarity, structure, refinement, and delivery.",

      process_1_title: "Understand",
      process_1_desc:
        "Identify the project goal, business direction, and practical need.",

      process_2_title: "Structure",
      process_2_desc:
        "Build the layout, hierarchy, and visual logic in a clear way.",

      process_3_title: "Design",
      process_3_desc:
        "Refine the visual direction into something cleaner, stronger, and more intentional.",

      process_4_title: "Deliver",
      process_4_desc:
        "Present polished work that is usable, balanced, and ready to move forward.",

      about_closing_text:
        "FAYREX is built around thoughtful execution, visual clarity, and digital work that feels structured from the first impression to the final detail.",

      /* صفحة الخدمات */
      services_label: "SERVICES",
      services_title: "Four focused digital disciplines",
      services_desc:
        "Branding, interfaces, websites, and structured systems designed with clarity and engineering logic.",

      service_branding_title: "Branding & Graphic Design",
      service_branding_desc:
        "Visual identity, logo design, and cohesive brand systems created with clarity and structure.",

      service_uiux_title: "UI/UX Design",
      service_uiux_desc:
        "Clean interfaces and structured user experiences designed for clarity and usability.",

      service_web_title: "Web Design & Development",
      service_web_desc:
        "Professional business websites designed and built with clean structure and modern presentation.",

      service_pos_title: "POS Systems",
      service_pos_desc:
        "Digital cashier and structured system interfaces built with logical workflow and usability.",

      service_btn: "Start Project",

      /* صفحة الأعمال */
      work_label: "WORK",
      work_title: "Selected work from FAYREX",
      work_desc:
        "Branding, interfaces, websites, and cashier systems presented in a cleaner and stronger visual way.",

      filter_all: "All",
      filter_branding: "Branding & Graphic Design",
      filter_uiux: "UI/UX Design",
      filter_websites: "Web Design & Development",
      filter_pos: "POS Systems",

      branding_title: "Branding & Graphic Design",
      branding_desc:
        "Visual Identity, logo design, and cohesive brand systems.",

      uiux_title: "UI/UX Design",
      uiux_desc: "Clean Interfaces and Structured User Experiences.",

      web_title: "Web Design & Development",
      web_desc:
        "Professional Business Websites Designed and Built with Clean Structure.",

      pos_title: "POS Systems",
      pos_desc: "Digital Cashier and Structured System Interfaces.",

      /* صفحة التواصل */
      contact_label: "CONTACT",
      contact_title:
        "Let’s build something clear, strong, and professionally presented.",
      contact_desc:
        "Share your idea, business direction, or project type and start the next step with FAYREX.",
      contact_whatsapp_btn: "Start on WhatsApp",

      contact_showcase_label: "SELECTED WORK",
      contact_showcase_title: "A quick look at recent visual work",
      contact_showcase_desc:
        "A rotating preview from branding, interfaces, websites, and system design.",

      contact_form_label: "SEND A MESSAGE",
      contact_form_title: "Project inquiry form",
      contact_form_desc:
        "Tell us what you need and we’ll get back to you clearly and quickly.",

      form_name_label: "Full Name",
      form_name_placeholder: "Your full name",
      form_email_label: "Email Address",
      form_email_placeholder: "Your email",
      form_type_label: "Project Type",
      form_type_placeholder: "Branding / UI UX / Website / POS System",
      form_details_label: "Project Details",
      form_details_placeholder:
        "Tell us about your project, brand, or business idea...",
      form_btn_send: "Send Message",

      /* الفوتر */
      footer_nav: "Navigate",
      footer_touch: "Connect",
    },

    ar: {
      /* الهيدر */
      nav_home: "الرئيسية",
      nav_about: "من نحن",
      nav_services: "الخدمات",
      nav_work: "الأعمال",
      nav_contact: "تواصل",

      /* الصفحة الرئيسية */
      hero_title: "مو مجرد تصميم. منطق هندسي.",
      hero_text:
        "تحويل المتطلبات المعقدة إلى واقع رقمي منظم، حيث المنطق يشكل الشكل وكل بكسل له هدف وكل سطر كود له وظيفة.",
      hero_btn_work: "أعمالنا",
      hero_btn_contact: "تواصل",

      showcase_label: "استكشف",
      showcase_title: "التخصصات الأساسية في التصميم والعمل التقني",
      showcase_desc:
        "مجالات العمل المركزة عبر الهوية البصرية، الواجهات، المواقع، والأنظمة الرقمية.",

      card_branding_title: "الهوية البصرية والتصميم الجرافيكي",
      card_branding_desc: "هوية بصرية، تصميم شعارات، وأنظمة براند متناسقة.",

      card_uiux_title: "تصميم واجهات وتجربة المستخدم",
      card_uiux_desc: "واجهات نظيفة وتجارب مستخدم منظمة.",

      card_website_title: "تصميم وتطوير المواقع",
      card_website_desc: "مواقع أعمال احترافية مصممة ومبنية بهيكل نظيف.",

      card_pos_title: "أنظمة الكاشير",
      card_pos_desc: "واجهات كاشير رقمية وأنظمة مرتبة.",

      /* صفحة من نحن */
      about_label: "من نحن",
      about_title: "اتجاه تصميمي مبني على التنظيم والوضوح والمنطق الهندسي.",
      about_desc:
        "فاينكس يتعامل مع العمل الرقمي بتوازن بين الجودة البصرية، التفكير المنظم، والتنفيذ العملي.",

      about_intro_label: "من نحن",
      about_intro_title:
        "اتجاه تصميمي مبني على الوضوح، الهدف، والبناء الرقمي المنظم.",
      about_intro_text_1:
        "فاينكس يركز على أعمال رقمية تبدو نظيفة بصريًا، مرتبة منطقيًا، ومعروضة بشكل احترافي. الهدف ليس فقط تحسين الشكل، بل جعل العمل أوضح وأقوى وأكثر قصدًا.",
      about_intro_text_2:
        "من الهوية البصرية إلى الواجهات والمواقع والشاشات المرتبطة بالأنظمة، كل مشروع يتم التعامل معه ببناء واضح وتوازن وفهم عملي لكيف يجب أن يعمل التصميم في الاستخدام الحقيقي.",

      about_areas_label: "المجالات الأساسية",
      about_areas_title: "أربع تخصصات رقمية مركزة",
      about_areas_desc:
        "اتجاه واضح عبر الهوية البصرية، تصميم الواجهات، عرض المواقع، والعمل المنظم المرتبط بالأنظمة.",

      about_branding_title: "الهوية البصرية والتصميم الجرافيكي",
      about_branding_desc:
        "هوية بصرية، اتجاه شعار، وأنظمة براند مصممة لتبدو واضحة ومتوازنة ويسهل تذكرها.",

      about_uiux_title: "تصميم واجهات وتجربة المستخدم",
      about_uiux_desc:
        "واجهات نظيفة وتجارب مستخدم منظمة مبنية على التدفق والوضوح وسهولة الاستخدام.",

      about_web_title: "تصميم وتطوير المواقع",
      about_web_desc:
        "مواقع احترافية مصممة ومبنية بتناسق بصري وهيكل أنظف وعرض أقوى.",

      about_pos_title: "أنظمة الكاشير",
      about_pos_desc:
        "واجهات كاشير وأنظمة منظمة تم تطويرها مع التركيز على المنطق والتدفق والاستخدام العملي.",

      about_process_label: "المنهجية",
      about_process_title: "طريقة عمل واضحة ومنظمة",
      about_process_desc:
        "كل مشروع يمر عبر عملية مركزة مبنية على الوضوح والتنظيم والتحسين والتسليم.",

      process_1_title: "الفهم",
      process_1_desc: "تحديد هدف المشروع واتجاه النشاط والاحتياج العملي.",

      process_2_title: "الهيكلة",
      process_2_desc: "بناء الترتيب والتدرج والمنطق البصري بشكل واضح.",

      process_3_title: "التصميم",
      process_3_desc: "صقل الاتجاه البصري ليصبح أنظف وأقوى وأكثر قصدًا.",

      process_4_title: "التسليم",
      process_4_desc: "تقديم عمل نهائي مصقول وجاهز وواضح.",

      about_closing_text:
        "فاينكس مبني على تنفيذ مدروس، ووضوح بصري، وأعمال رقمية تشعرك بالتنظيم من أول انطباع إلى آخر تفصيل.",

      /* صفحة الخدمات */
      services_label: "الخدمات",
      services_title: "أربع تخصصات رقمية مركزة",
      services_desc:
        "هوية بصرية، واجهات، مواقع، وأنظمة منظمة مصممة بوضوح ومنطق هندسي.",

      service_branding_title: "الهوية البصرية والتصميم الجرافيكي",
      service_branding_desc:
        "هوية بصرية، تصميم شعار، وأنظمة براند متناسقة مبنية بوضوح وتنظيم.",

      service_uiux_title: "تصميم واجهات وتجربة المستخدم",
      service_uiux_desc:
        "واجهات نظيفة وتجارب مستخدم منظمة مبنية على الوضوح وسهولة الاستخدام.",

      service_web_title: "تصميم وتطوير المواقع",
      service_web_desc:
        "مواقع أعمال احترافية مصممة ومبنية بهيكل نظيف وعرض حديث.",

      service_pos_title: "أنظمة الكاشير",
      service_pos_desc:
        "واجهات كاشير وأنظمة منظمة مبنية على تدفق منطقي وسهولة استخدام.",

      service_btn: "ابدأ المشروع",

      /* صفحة الأعمال */
      work_label: "الأعمال",
      work_title: "أعمال مختارة من فاينكس",
      work_desc:
        "هوية بصرية، واجهات، مواقع، وأنظمة كاشير معروضة بطريقة أنظف وأقوى بصريًا.",

      filter_all: "الكل",
      filter_branding: "الهوية والتصميم",
      filter_uiux: "واجهات المستخدم",
      filter_websites: "المواقع",
      filter_pos: "الكاشير",

      branding_title: "الهوية البصرية والتصميم الجرافيكي",
      branding_desc: "هوية بصرية، تصميم شعار، وأنظمة براند متناسقة.",

      uiux_title: "تصميم واجهات وتجربة المستخدم",
      uiux_desc: "واجهات نظيفة وتجارب مستخدم منظمة.",

      web_title: "تصميم وتطوير المواقع",
      web_desc: "مواقع أعمال احترافية مصممة ومبنية بهيكل نظيف.",

      pos_title: "أنظمة الكاشير",
      pos_desc: "واجهات كاشير رقمية وأنظمة مرتبة.",

      /* صفحة التواصل */
      contact_label: "تواصل",
      contact_title: "خلنا نبني شيء واضح، قوي، ومعروض بشكل احترافي.",
      contact_desc:
        "شاركنا فكرتك أو نوع مشروعك أو اتجاه نشاطك وابدأ الخطوة القادمة مع فاينكس.",
      contact_whatsapp_btn: "ابدأ عبر واتساب",

      contact_showcase_label: "أعمال مختارة",
      contact_showcase_title: "نظرة سريعة على أعمال حديثة",
      contact_showcase_desc:
        "عرض متغير من الهوية البصرية، الواجهات، المواقع، والأنظمة.",

      contact_form_label: "أرسل رسالة",
      contact_form_title: "نموذج طلب مشروع",
      contact_form_desc: "اكتب احتياجك وسنرجع لك بشكل واضح وسريع.",

      form_name_label: "الاسم الكامل",
      form_name_placeholder: "اسمك الكامل",
      form_email_label: "البريد الإلكتروني",
      form_email_placeholder: "بريدك الإلكتروني",
      form_type_label: "نوع المشروع",
      form_type_placeholder: "هوية / واجهات / موقع / نظام كاشير",
      form_details_label: "تفاصيل المشروع",
      form_details_placeholder: "اكتب لنا عن مشروعك أو فكرتك أو اتجاه نشاطك...",
      form_btn_send: "إرسال الرسالة",

      /* الفوتر */
      footer_nav: "التنقل",
      footer_touch: "التواصل",
    },
  };

  /* ========================================
     3) ترجمة النصوص التي فيها data-i18n
     هذا القسم يغير الكلام مباشرة حسب اللغة
  ======================================== */
  function applyDataTranslations(lang) {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (translations[lang] && translations[lang][key]) {
        element.placeholder = translations[lang][key];
      }
    });
  }

  /* ========================================
     4) ترجمة العناصر اللي ما فيها data-i18n
     هذا القسم حق النصوص الثابتة القديمة
  ======================================== */
  function applyStaticTranslations(lang) {
    const t = translations[lang];

    /* الفوتر */
    /* ترجمة نص الفوتر تحت اللوقو */
    const footerBrandText = document.querySelector(".footer-brand-text");

    if (footerBrandText) {
      footerBrandText.textContent =
        lang === "ar"
          ? "مو مجرد تصميم. منطق هندسي."
          : "Not Just Design. Engineering Logic.";
    }

    /* ترجمة الخدمات في الفوتر */
    const footerServices = document.querySelectorAll(
      ".footer-services-list span",
    );

    if (footerServices.length === 4) {
      if (lang === "ar") {
        footerServices[0].textContent = "الهوية البصرية والتصميم";
        footerServices[1].textContent = "واجهات وتجربة المستخدم";
        footerServices[2].textContent = "تصميم وتطوير المواقع";
        footerServices[3].textContent = "أنظمة الكاشير";
      } else {
        footerServices[0].textContent = "Branding & Graphic Design";
        footerServices[1].textContent = "UI/UX Design";
        footerServices[2].textContent = "Web Design & Development";
        footerServices[3].textContent = "POS Systems";
      }
    }
    /* الخدمات - إذا النصوص بدون data-i18n */
    const servicesHeroLabel = document.querySelector(
      ".services-hero .section-label",
    );
    const servicesHeroTitle = document.querySelector(
      ".services-hero-content h1",
    );
    const servicesHeroDesc = document.querySelector(".services-hero-content p");
    const serviceBoxes = document.querySelectorAll(".service-box");

    if (servicesHeroLabel) servicesHeroLabel.textContent = t.services_label;
    if (servicesHeroTitle) servicesHeroTitle.textContent = t.services_title;
    if (servicesHeroDesc) servicesHeroDesc.textContent = t.services_desc;

    if (serviceBoxes[0]) {
      const h2 = serviceBoxes[0].querySelector("h2");
      const p = serviceBoxes[0].querySelector("p");
      const btn = serviceBoxes[0].querySelector(".service-btn");
      if (h2) h2.textContent = t.service_branding_title;
      if (p) p.textContent = t.service_branding_desc;
      if (btn) btn.textContent = t.service_btn;
    }

    if (serviceBoxes[1]) {
      const h2 = serviceBoxes[1].querySelector("h2");
      const p = serviceBoxes[1].querySelector("p");
      const btn = serviceBoxes[1].querySelector(".service-btn");
      if (h2) h2.textContent = t.service_uiux_title;
      if (p) p.textContent = t.service_uiux_desc;
      if (btn) btn.textContent = t.service_btn;
    }

    if (serviceBoxes[2]) {
      const h2 = serviceBoxes[2].querySelector("h2");
      const p = serviceBoxes[2].querySelector("p");
      const btn = serviceBoxes[2].querySelector(".service-btn");
      if (h2) h2.textContent = t.service_web_title;
      if (p) p.textContent = t.service_web_desc;
      if (btn) btn.textContent = t.service_btn;
    }

    if (serviceBoxes[3]) {
      const h2 = serviceBoxes[3].querySelector("h2");
      const p = serviceBoxes[3].querySelector("p");
      const btn = serviceBoxes[3].querySelector(".service-btn");
      if (h2) h2.textContent = t.service_pos_title;
      if (p) p.textContent = t.service_pos_desc;
      if (btn) btn.textContent = t.service_btn;
    }
    /* ========================================
   إضافة ترجمة تفاصيل الخدمات
======================================== */

    const serviceLists = document.querySelectorAll(".service-box ul");

    if (serviceLists[0]) {
      serviceLists[0].innerHTML =
        lang === "ar"
          ? `
      <li>تصميم شعار</li>
      <li>هوية بصرية</li>
      <li>أنظمة براند</li>
      <li>تصاميم سوشيال ميديا</li>
    `
          : `
      <li>Logo design</li>
      <li>Visual identity</li>
      <li>Brand systems</li>
      <li>Social media visuals</li>
    `;
    }

    if (serviceLists[1]) {
      serviceLists[1].innerHTML =
        lang === "ar"
          ? `
      <li>تدفق المستخدم</li>
      <li>وايرفريم</li>
      <li>شاشات التطبيقات</li>
      <li>لوحات التحكم</li>
    `
          : `
      <li>User flows</li>
      <li>Wireframes</li>
      <li>App screens</li>
      <li>Dashboard interfaces</li>
    `;
    }

    if (serviceLists[2]) {
      serviceLists[2].innerHTML =
        lang === "ar"
          ? `
      <li>مواقع أعمال</li>
      <li>صفحات هبوط</li>
      <li>تصميم متجاوب</li>
      <li>تطوير واجهات</li>
    `
          : `
      <li>Business websites</li>
      <li>Landing pages</li>
      <li>Responsive layouts</li>
      <li>Front-end build</li>
    `;
    }

    if (serviceLists[3]) {
      serviceLists[3].innerHTML =
        lang === "ar"
          ? `
      <li>واجهات الكاشير</li>
      <li>تدفق الطلبات</li>
      <li>لوحات الإدارة</li>
      <li>تصميم الأنظمة</li>
    `
          : `
      <li>Cashier interfaces</li>
      <li>Order flow</li>
      <li>Admin screens</li>
      <li>Structured system design</li>
    `;
    }
  }

  /* ========================================
     5) ترجمة بطاقات الأعمال
     هذا القسم يغير عناوين ووصف كروت صفحة الأعمال
  ======================================== */
  function applyWorkCardTranslations(lang) {
    const isArabic = lang === "ar";

    const map = {
      branding: {
        title: isArabic ? "هوية بصرية" : "Branding",
        desc: isArabic
          ? "اتجاهات هوية وأنظمة بصرية وعرض شعار وإحساس براند."
          : "Identity directions, visual systems, logo presentation, and brand feel.",
      },
      uiux: {
        title: isArabic ? "واجهات المستخدم" : "UI / UX",
        desc: isArabic
          ? "واجهات حديثة، شاشات أنظف، وتدفق رقمي أوضح."
          : "Modern interfaces, cleaner screens, and clearer digital flow.",
      },
      websites: {
        title: isArabic ? "موقع" : "Website",
        desc: isArabic
          ? "عرض مواقع أنظف مع توازن بصري أقوى وثقة أفضل."
          : "Clean website presentation with stronger balance and visual trust.",
      },
      pos: {
        title: isArabic ? "نظام كاشير" : "POS System",
        desc: isArabic
          ? "تدفق كاشير، شاشات الطلبات، واتجاه أوضح للنظام."
          : "Cashier flow, order screens, and clearer business system direction.",
      },
    };

    document.querySelectorAll(".work-item").forEach((item) => {
      const category = item.dataset.category;
      const titleEl = item.querySelector(".work-card-content h3");
      const descEl = item.querySelector(".work-card-content p");

      if (map[category]) {
        if (titleEl) titleEl.textContent = map[category].title;
        if (descEl) descEl.textContent = map[category].desc;
      }
    });
  }

  /* ========================================
     6) تطبيق اللغة على الموقع
     هذا القسم يغير:
     - lang
     - dir
     - النصوص
     - زر اللغة
  ======================================== */
  function applyLanguage(lang) {
    const safeLang = lang === "ar" ? "ar" : "en";

    localStorage.setItem("FAYREXLang", safeLang);

    html.lang = safeLang;
    html.dir = safeLang === "ar" ? "rtl" : "ltr";

    body.classList.toggle("is-ar", safeLang === "ar");
    body.classList.toggle("is-en", safeLang === "en");

    if (langToggleBtn) {
      langToggleBtn.textContent = safeLang === "ar" ? "EN" : "AR";
    }

    applyDataTranslations(safeLang);
    applyStaticTranslations(safeLang);
    applyWorkCardTranslations(safeLang);
  }

  /* ========================================
     7) تشغيل اللغة المحفوظة
     هذا القسم يشغل آخر لغة مختارة
  ======================================== */
  const savedLang = localStorage.getItem("FAYREXLang") || "en";
  applyLanguage(savedLang);

  /* ========================================
     8) زر اللغة
     هذا القسم يبدل اللغة لما تضغط الزر
  ======================================== */
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const currentLang = localStorage.getItem("FAYREXLang") || "en";
      const nextLang = currentLang === "en" ? "ar" : "en";
      applyLanguage(nextLang);
    });
  }

  /* ========================================
   9) منيو الجوال
   هذا القسم حق:
   - إغلاق المنيو بعد الضغط على رابط
   - إغلاق المنيو إذا ضغطت خارجها
======================================== */

  siteNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) {
        navToggle.checked = false;
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!navToggle || !siteNav || !menuBtn) return;

    const clickedInsideNav = siteNav.contains(event.target);
    const clickedMenuBtn = event.target.closest(".menu-btn");
    const clickedNavToggle = event.target === navToggle;

    if (!clickedInsideNav && !clickedMenuBtn && !clickedNavToggle) {
      navToggle.checked = false;
    }
  });

  /* ========================================
     10) لوقو الفوتر يرجعك فوق
     هذا القسم يخلي الضغط على لوقو الفوتر يطلع فوق الصفحة
  ======================================== */
  if (footerLogoLink) {
    footerLogoLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* ========================================
     11) سلايدر صفحة التواصل
     هذا القسم يبدل 4 صور كل 3 ثواني
  ======================================== */
  const contactSliderImages = document.querySelectorAll(
    ".contact-slider-image",
  );

  if (contactSliderImages.length > 1) {
    let contactSliderIndex = 0;

    setInterval(() => {
      contactSliderImages[contactSliderIndex].classList.remove("active");
      contactSliderIndex =
        (contactSliderIndex + 1) % contactSliderImages.length;
      contactSliderImages[contactSliderIndex].classList.add("active");
    }, 3000);
  }

  /* ========================================
     12) فلتر صفحة الأعمال
     هذا القسم يخلي الأزرار تعرض القسم المطلوب
  ======================================== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workSections = document.querySelectorAll(".work-section");

  if (filterButtons.length && workSections.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        workSections.forEach((section) => {
          const sectionName = section.dataset.section;

          if (filter === "all" || filter === sectionName) {
            section.style.display = "";
          } else {
            section.style.display = "none";
          }
        });

        const firstVisibleSection = [...workSections].find(
          (section) => section.style.display !== "none",
        );

        if (firstVisibleSection) {
          const offset = 100;
          const topPosition =
            firstVisibleSection.getBoundingClientRect().top +
            window.scrollY -
            offset;

          window.scrollTo({
            top: topPosition,
            behavior: "smooth",
          });
        }
      });
    });
  }

  /* ========================================
   13) صور صفحة الأعمال
   هذا القسم فيه كل صور المشاريع
   كل مشروع فيه 5 صور أو أكثر حسب ترتيبك
======================================== */
  const galleries = {
    "branding-1": [
      "../assets/branding/brand1/cover.jpg",
      "../assets/branding/brand1/1.jpg",
      "../assets/branding/brand1/2.jpg",
      "../assets/branding/brand1/3.jpg",
      "../assets/branding/brand1/4.jpg",
      "../assets/branding/brand1/5.jpg",
    ],
    "branding-2": [
      "../assets/branding/brand2/cover.jpg",
      "../assets/branding/brand2/1.jpg",
      "../assets/branding/brand2/2.jpg",
      "../assets/branding/brand2/3.jpg",
      "../assets/branding/brand2/4.jpg",
      "../assets/branding/brand2/5.jpg",
    ],
    "branding-3": [
      "../assets/branding/brand3/cover.jpg",
      "../assets/branding/brand3/1.jpg",
      "../assets/branding/brand3/2.jpg",
      "../assets/branding/brand3/3.jpg",
      "../assets/branding/brand3/4.jpg",
      "../assets/branding/brand3/5.jpg",
    ],
    "branding-4": [
      "../assets/branding/brand4/cover.jpg",
      "../assets/branding/brand4/1.jpg",
      "../assets/branding/brand4/2.jpg",
      "../assets/branding/brand4/3.jpg",
      "../assets/branding/brand4/4.jpg",
      "../assets/branding/brand4/5.jpg",
    ],
    "branding-5": [
      "../assets/branding/brand5/cover.jpg",
      "../assets/branding/brand5/1.jpg",
      "../assets/branding/brand5/2.jpg",
      "../assets/branding/brand5/3.jpg",
      "../assets/branding/brand5/4.jpg",
      "../assets/branding/brand5/5.jpg",
    ],
    "branding-6": [
      "../assets/branding/brand6/cover.jpg",
      "../assets/branding/brand6/1.jpg",
      "../assets/branding/brand6/2.jpg",
      "../assets/branding/brand6/3.jpg",
      "../assets/branding/brand6/4.jpg",
      "../assets/branding/brand6/5.jpg",
    ],
    "branding-7": [
      "../assets/branding/brand7/cover.jpg",
      "../assets/branding/brand7/1.jpg",
      "../assets/branding/brand7/2.jpg",
      "../assets/branding/brand7/3.jpg",
      "../assets/branding/brand7/4.jpg",
      "../assets/branding/brand7/5.jpg",
    ],
    "branding-8": [
      "../assets/branding/brand8/cover.jpg",
      "../assets/branding/brand8/1.jpg",
      "../assets/branding/brand8/2.jpg",
      "../assets/branding/brand8/3.jpg",
      "../assets/branding/brand8/4.jpg",
      "../assets/branding/brand8/5.jpg",
    ],

    "uiux-1": [
      "../assets/uiux/ui1/cover.jpg",
      "../assets/uiux/ui1/1.jpg",
      "../assets/uiux/ui1/2.jpg",
      "../assets/uiux/ui1/3.jpg",
      "../assets/uiux/ui1/4.jpg",
      "../assets/uiux/ui1/5.jpg",
    ],
    "uiux-2": [
      "../assets/uiux/ui2/cover.jpg",
      "../assets/uiux/ui2/1.jpg",
      "../assets/uiux/ui2/2.jpg",
      "../assets/uiux/ui2/3.jpg",
      "../assets/uiux/ui2/4.jpg",
      "../assets/uiux/ui2/5.jpg",
    ],
    "uiux-3": [
      "../assets/uiux/ui3/cover.jpg",
      "../assets/uiux/ui3/1.jpg",
      "../assets/uiux/ui3/2.jpg",
      "../assets/uiux/ui3/3.jpg",
      "../assets/uiux/ui3/4.jpg",
      "../assets/uiux/ui3/5.jpg",
    ],

    "website-1": [
      "../assets/websites/site1/cover.jpg",
      "../assets/websites/site1/1.jpg",
      "../assets/websites/site1/2.jpg",
      "../assets/websites/site1/3.jpg",
      "../assets/websites/site1/4.jpg",
      "../assets/websites/site1/5.jpg",
    ],
    "website-2": [
      "../assets/websites/site2/cover.jpg",
      "../assets/websites/site2/1.jpg",
      "../assets/websites/site2/2.jpg",
      "../assets/websites/site2/3.jpg",
      "../assets/websites/site2/4.jpg",
      "../assets/websites/site2/5.jpg",
    ],
    "website-3": [
      "../assets/websites/site3/cover.jpg",
      "../assets/websites/site3/1.jpg",
      "../assets/websites/site3/2.jpg",
      "../assets/websites/site3/3.jpg",
      "../assets/websites/site3/4.jpg",
      "../assets/websites/site3/5.jpg",
    ],

    "pos-1": [
      "../assets/pos/pos1/cover.jpg",
      "../assets/pos/pos1/1.jpg",
      "../assets/pos/pos1/2.jpg",
      "../assets/pos/pos1/3.jpg",
      "../assets/pos/pos1/4.jpg",
      "../assets/pos/pos1/5.jpg",
    ],
    "pos-2": [
      "../assets/pos/pos2/cover.jpg",
      "../assets/pos/pos2/1.jpg",
      "../assets/pos/pos2/2.jpg",
      "../assets/pos/pos2/3.jpg",
      "../assets/pos/pos2/4.jpg",
      "../assets/pos/pos2/5.jpg",
    ],
  };

  /* ========================================
   14) عناصر عرض الصور
   هذا القسم يجهز عناصر نافذة الصور
======================================== */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxThumbs = document.getElementById("lightboxThumbs");
  const lightboxStage = document.querySelector(".lightbox-stage");

  let currentGallery = [];
  let currentIndex = 0;

  let swipeStartX = 0;
  let swipeCurrentX = 0;
  let swipeMoved = false;

  let isSwiping = false;
  let isAnimating = false;

  /* ========================================
   15) تحديث الصورة الرئيسية
   هذا القسم يخلي تغيير الصورة أنعم وأهدأ
======================================== */
  function updateLightboxImage() {
    if (!lightboxImage || !currentGallery.length) return;

    lightboxImage.style.opacity = "0.35";
    lightboxImage.style.transform = "scale(0.985)";

    setTimeout(() => {
      lightboxImage.src = currentGallery[currentIndex];
      lightboxImage.style.opacity = "1";
      lightboxImage.style.transform = "scale(1)";

      const thumbs = lightboxThumbs?.querySelectorAll(".lightbox-thumb") || [];
      thumbs.forEach((thumb, index) => {
        thumb.classList.toggle("active", index === currentIndex);
      });
    }, 140);
  }

  /* ========================================
   16) بناء الصور الصغيرة تحت
======================================== */
  function renderThumbs() {
    if (!lightboxThumbs) return;

    lightboxThumbs.innerHTML = "";

    currentGallery.forEach((src, index) => {
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.className = "lightbox-thumb";
      thumb.alt = `Preview ${index + 1}`;

      if (index === currentIndex) {
        thumb.classList.add("active");
      }

      thumb.addEventListener("click", () => {
        if (isAnimating || currentIndex === index) return;

        currentIndex = index;
        updateLightboxImage();

        isAnimating = true;
        setTimeout(() => {
          isAnimating = false;
        }, 320);
      });

      lightboxThumbs.appendChild(thumb);
    });
  }

  /* ========================================
   17) فتح نافذة الصور
======================================== */
  function openLightbox(galleryKey) {
    const gallery = galleries[galleryKey];
    if (!gallery || !gallery.length || !lightbox) return;

    currentGallery = gallery;
    currentIndex = 0;

    renderThumbs();
    updateLightboxImage();

    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /* ========================================
   18) إغلاق نافذة الصور
======================================== */
  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ========================================
   19) الصورة التالية / السابقة
   هذا القسم يمنع التكرار السريع
======================================== */
  function nextImage() {
    if (!currentGallery.length || isAnimating) return;

    isAnimating = true;
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateLightboxImage();

    setTimeout(() => {
      isAnimating = false;
    }, 320);
  }

  function prevImage() {
    if (!currentGallery.length || isAnimating) return;

    isAnimating = true;
    currentIndex =
      (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateLightboxImage();

    setTimeout(() => {
      isAnimating = false;
    }, 320);
  }

  /* ========================================
   20) ربط الكروت بفتح الصور
======================================== */
  document.querySelectorAll(".work-item").forEach((item) => {
    item.addEventListener("click", () => {
      const galleryKey = item.dataset.gallery;
      if (galleryKey) {
        openLightbox(galleryKey);
      }
    });
  });

  /* ========================================
   21) أزرار نافذة الصور
======================================== */
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", prevImage);
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", nextImage);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  /* ========================================
   22) اختصارات الكيبورد
======================================== */
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  });

  /* ========================================
   23) سحب الصور بالجوال
   هذا القسم يخلي السحب ثابت وما يكرر أكثر من مرة
======================================== */
  if (lightboxStage) {
    lightboxStage.addEventListener(
      "touchstart",
      (e) => {
        if (isAnimating || isSwiping) return;

        swipeStartX = e.touches[0].clientX;
        swipeCurrentX = swipeStartX;
        swipeMoved = false;
      },
      { passive: true },
    );

    lightboxStage.addEventListener(
      "touchmove",
      (e) => {
        if (isAnimating || isSwiping) return;

        swipeCurrentX = e.touches[0].clientX;

        if (Math.abs(swipeCurrentX - swipeStartX) > 18) {
          swipeMoved = true;
        }
      },
      { passive: true },
    );

    lightboxStage.addEventListener("touchend", () => {
      if (isAnimating || isSwiping) return;
      if (!swipeMoved) return;

      const diff = swipeCurrentX - swipeStartX;

      swipeStartX = 0;
      swipeCurrentX = 0;
      swipeMoved = false;

      if (Math.abs(diff) < 75) return;

      isSwiping = true;

      if (diff < 0) {
        nextImage();
      } else {
        prevImage();
      }

      setTimeout(() => {
        isSwiping = false;
      }, 420);
    });
  }
});
