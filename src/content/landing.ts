// ============================================================================
//  EDIT THE LANDING PAGE TEXT AND NUMBERS HERE.
//
//  Every string, figure and image the landing page shows lives in this one file.
//  Change 230 here and it changes on the page, in both languages.
//
//  The client names, projects, articles, testimonial and contact details below
//  are demo data written to look real. Replace them with the real thing before
//  the site goes public. Images are in public/images and are free to use
//  (see public/images/CREDITS.md).
// ============================================================================

export const landing = {
  ar: {
    meta: {
      title: "سريع | حلول ديجيتال بتخلّص شغلك المتكرر",
      description:
        "فريق مطوّرين full stack: ويب، موبايل، شات بوت ذكي، وأتمتة. بنوفّر وقتك بباقات بسعر ثابت.",
    },
    nav: {
      links: [
        { href: "#services", label: "الخدمات" },
        { href: "#work", label: "أعمالنا" },
        { href: "#how", label: "إزاي بنشتغل" },
        { href: "#faq", label: "الأسئلة" },
      ],
      start: "ابدأ الآن",
      contact: "تواصل",
      menu: "القائمة",
      switchLabel: "English",
    },
    theme: { label: "الوضع", toLight: "الوضع الفاتح", toDark: "الوضع الغامق" },
    hero: {
      titleLines: ["شغلك المتكرر؟", "إحنا نخلّصه", "وإنت بتكبر"],
      subtitle:
        "بنحوّل أي شغل بياخد وقت لحل ديجيتال بيخلص لوحده، عشان وقتك يروح للي يكبّر شغلك.",
      primary: "احجز مكالمة مجانية",
      secondary: "شوف أعمالنا",
      circleCta: "شوف أعمالنا",
      stat: { value: "230+", label: "مشروع اتسلّم", progress: 78 },
      chart: {
        label: "زيادة الترافيك والمبيعات",
        bars: [38, 62, 48, 84, 56, 72],
      },
    },
    trust: {
      label: "شركات بتثق فينا",
      logos: [
        { slug: "nile", name: "نايل ريتيل" },
        { slug: "sahara", name: "صحارى لوجستيكس" },
        { slug: "bawaba", name: "بوابة باي" },
        { slug: "zaytoun", name: "زيتون فودز" },
        { slug: "madar", name: "مدار كلينكس" },
      ],
    },
    value: {
      title: "بنقدّم أفضل خدمة بفكرة مش من الصندوق",
      body: "فريق مطوّرين full stack في مصر والعالم العربي: ويب، موبايل، AI، أتمتة، و RAG. بنحوّل الشغل اللي بياخد وقت لحل ديجيتال بيخلص لوحده.",
      stat: {
        value: "920+",
        label: "مشروع اتسلّم",
        avatars: [
          "/images/avatar-1.jpg",
          "/images/avatar-2.jpg",
          "/images/avatar-3.jpg",
          "/images/avatar-4.jpg",
        ],
        avatarsAlt: "عضو من الفريق",
        more: "+١٢",
      },
      panel: { label: "إزاي بنشتغل", cta: "شوف الفيديو" },
    },
    work: {
      eyebrow: "أعمالنا",
      title: "شغل بنفتخر بيه",
      filters: [
        { key: "all", label: "كل الأعمال", count: 6 },
        { key: "ui", label: "تصميم UI-UX", count: 2 },
        { key: "marketing", label: "تسويق رقمي", count: 2 },
        { key: "branding", label: "براندنج", count: 2 },
      ],
      thumb: { label: "شوف التفاصيل" },
      items: [
        {
          group: "ui",
          client: "نايل ريتيل",
          year: "٢٠٢٥",
          title: "لوحة تحكم لتتبع الطلبات",
          desc: "لوحة واحدة بتجمع الطلبات من تلات قنوات، وقلّلت وقت المتابعة اليومي من ساعتين لعشرين دقيقة.",
          tags: ["Next.js", "تصميم داشبورد"],
          image: "/images/work-nile-dashboard.jpg",
          alt: "شاشتين بيعرضوا لوحة تحكم فيها أرقام ومبيعات",
        },
        {
          group: "ui",
          client: "مدار كلينكس",
          year: "٢٠٢٥",
          title: "موقع حجز مواعيد للعيادات",
          desc: "حجز أونلاين مع تأكيد تلقائي على واتساب، والاستقبال بقى بيستقبل ٤٠٪ مكالمات أقل.",
          tags: ["Next.js", "WhatsApp API"],
          image: "/images/work-madar-booking.jpg",
          alt: "لابتوب على ترابيزة بيعرض صفحة موقع حجز",
        },
        {
          group: "marketing",
          client: "زيتون فودز",
          year: "٢٠٢٤",
          title: "حملة إطلاق منتج على السوشيال",
          desc: "٢٤ محتوى في ٦ أسابيع، والحملة وصلت لـ ١٨٠ ألف حساب في مصر والسعودية.",
          tags: ["سوشيال ميديا", "محتوى"],
          image: "/images/work-zaytoun-campaign.jpg",
          alt: "إيدين بيمسكوا موبايل بيعرض صور منتج",
        },
        {
          group: "marketing",
          client: "صحارى لوجستيكس",
          year: "٢٠٢٤",
          title: "تقرير أداء ومتابعة الحملات",
          desc: "تقرير شهري واحد بيوضّح كل قناة لوحدها، ووفّر على الفريق ٣ ساعات تجميع أرقام كل شهر.",
          tags: ["تحليلات", "تقارير"],
          image: "/images/work-sahara-analytics.jpg",
          alt: "لابتوب وتابلت بيعرضوا رسوم بيانية وتقارير",
        },
        {
          group: "branding",
          client: "بوابة باي",
          year: "٢٠٢٤",
          title: "هوية بصرية كاملة",
          desc: "لوجو ونظام ألوان وخطوط ودليل استخدام، واتطبقت على التطبيق والموقع والمطبوعات.",
          tags: ["هوية", "دليل استخدام"],
          image: "/images/work-bawaba-brand.jpg",
          alt: "نوتة فيها رسم مبدئي لواجهة وموبايل على مكتب",
        },
        {
          group: "branding",
          client: "منت ستوديو",
          year: "٢٠٢٣",
          title: "نظام تصميم لموقع محتوى",
          desc: "مكتبة مكوّنات موحّدة خلّت نشر صفحة جديدة ياخد دقايق بدل يوم كامل.",
          tags: ["Design system", "Web"],
          image: "/images/work-mint-system.jpg",
          alt: "أوراق ويرفريم مرسومة بالقلم على ترابيزة",
        },
      ],
    },
    testimonial: {
      quote:
        "كنا بنقضي يوم كامل كل أسبوع في تجميع الطلبات من تلات أنظمة. سريع عملوا لوحة واحدة، والأسبوع اللي فات خلّصنا الشغل ده في نص ساعة.",
      name: "منى عبد الرحمن",
      role: "المؤسِّسة · نايل ريتيل",
      avatar: "/images/avatar-mona.jpg",
      avatarAlt: "صورة منى عبد الرحمن",
      counter: "٠١ / ٠٥",
    },
    faq: {
      title: "الأسئلة",
      body: "أكتر حاجات بتتسأل قبل ما نبدأ. لو سؤالك مش هنا، احجز مكالمة وإحنا نجاوبك.",
      primary: "احجز مكالمة مجانية",
      secondary: "شوف أعمالنا",
      items: [
        {
          q: "بتعملوا إيه بالظبط؟",
          a: "خمسة أنواع شغل: ويب، موبايل، شات بوت ذكي بـ RAG، أتمتة، وأدوات لصنّاع المحتوى.",
        },
        { q: "بتشتغلوا مع مين؟", a: "شركات صغيرة وصنّاع محتوى، في مصر والعالم العربي." },
        {
          q: "السعر إزاي؟",
          a: "باقات بسعر ثابت، أو عرض مخصّص حسب طلبك. بنحدد السعر بعد ما نفهم الشغل.",
        },
        { q: "إزاي بنشتغل؟", a: "تلات خطوات: فهم، بناء، تسليم. وبتعرف إنت فين في كل خطوة." },
      ],
    },
    blog: {
      title: "من المدونة",
      body: "أفكار وملاحظات من الشغل.",
      more: "شوف المزيد",
      items: [
        {
          read: "٧ دقايق قراءة",
          date: "١٨ نوفمبر ٢٠٢٥",
          title: "شات بوت بـ RAG: إمتى يستاهل وإمتى لأ",
          body: "إمتى البوت بيرد على عملائك أحسن من الفورم، وإمتى بيبقى مصروف على الفاضي. بالأرقام.",
          image: "/images/blog-rag-chatbot.jpg",
          alt: "وجه مكوّن من خطوط بيانات ملوّنة",
        },
        {
          read: "٤ دقايق قراءة",
          date: "٢ نوفمبر ٢٠٢٥",
          title: "من الفكرة للتسليم في تلات خطوات",
          body: "إزاي بنقسّم أي مشروع لمراحل قصيرة، وإيه اللي بيوصلك في آخر كل مرحلة.",
          image: "/images/blog-process.jpg",
          alt: "إيدين متجمّعة فوق ترابيزة عليها نوتة ولابتوب",
        },
        {
          read: "٦ دقايق قراءة",
          date: "١٤ أكتوبر ٢٠٢٥",
          title: "قبل التسليم: إزاي بنختبر الصفحة",
          body: "قائمة الاختبار اللي بنمشي عليها قبل أي إطلاق، وأكتر ٥ أخطاء بنلاقيها كل مرة.",
          image: "/images/blog-testing.jpg",
          alt: "شاشة فيها كود مكتوب بلون فاتح",
        },
      ],
    },
    cta: { title: "جاهز تشتغل معانا؟", primary: "ابدأ الآن" },
    footer: {
      tagline:
        "فريق مطوّرين full stack بيحوّل الشغل اللي بياخد وقت لحلول ديجيتال بتخلص لوحدها.",
      columns: [
        {
          title: "الموقع",
          links: [
            { href: "#services", label: "الخدمات" },
            { href: "#work", label: "أعمالنا" },
            { href: "#faq", label: "الأسئلة" },
            { href: "#contact", label: "تواصل" },
          ],
        },
        {
          title: "الترخيص",
          links: [
            { href: "#", label: "سياسة الخصوصية" },
            { href: "#", label: "حقوق النشر" },
            { href: "#", label: "الإيميل" },
          ],
        },
      ],
      contact: {
        title: "تواصل",
        phone: "0100 123 4567",
        email: "hello@sari3.com",
        address: "٧ شارع البطل أحمد عبد العزيز، المهندسين، الجيزة",
      },
      socials: ["فيسبوك", "واتساب", "إنستجرام", "لينكدإن"],
      rights: "© ٢٠٢٦ سريع",
    },
  },
  en: {
    meta: {
      title: "Sari3 | Digital solutions that finish your repetitive work",
      description:
        "A full stack team: web, mobile, smart chatbots and automation. We give you your time back, with fixed-price packages.",
    },
    nav: {
      links: [
        { href: "#services", label: "Services" },
        { href: "#work", label: "Our work" },
        { href: "#how", label: "How we work" },
        { href: "#faq", label: "FAQ" },
      ],
      start: "Get started",
      contact: "Contact",
      menu: "Menu",
      switchLabel: "العربية",
    },
    theme: { label: "Theme", toLight: "Light mode", toDark: "Dark mode" },
    hero: {
      titleLines: ["Repetitive work?", "We finish it", "while you grow"],
      subtitle:
        "We turn time-consuming tasks into digital solutions that run on their own, so your time goes to growing your business.",
      primary: "Book a free call",
      secondary: "See our work",
      circleCta: "See our work",
      stat: { value: "230+", label: "Projects delivered", progress: 78 },
      chart: { label: "Drive more traffic and product sales", bars: [38, 62, 48, 84, 56, 72] },
    },
    trust: {
      label: "Trusted by teams we are proud of",
      logos: [
        { slug: "nile", name: "Nile Retail" },
        { slug: "sahara", name: "Sahara Logistics" },
        { slug: "bawaba", name: "Bawaba Pay" },
        { slug: "zaytoun", name: "Zaytoun Foods" },
        { slug: "madar", name: "Madar Clinics" },
      ],
    },
    value: {
      title: "Provide the best service with out of the box ideas",
      body: "A full stack team working across Egypt and the Arab world: web, mobile, AI, automation and RAG. We turn time-consuming work into digital solutions that run on their own.",
      stat: {
        value: "920+",
        label: "Projects delivered",
        avatars: [
          "/images/avatar-1.jpg",
          "/images/avatar-2.jpg",
          "/images/avatar-3.jpg",
          "/images/avatar-4.jpg",
        ],
        avatarsAlt: "Team member",
        more: "+12",
      },
      panel: { label: "How we work", cta: "Watch the video" },
    },
    work: {
      eyebrow: "Our work",
      title: "Work we are proud of",
      filters: [
        { key: "all", label: "All work", count: 6 },
        { key: "ui", label: "UI-UX design", count: 2 },
        { key: "marketing", label: "Digital marketing", count: 2 },
        { key: "branding", label: "Branding", count: 2 },
      ],
      thumb: { label: "See details" },
      items: [
        {
          group: "ui",
          client: "Nile Retail",
          year: "2025",
          title: "Order tracking dashboard",
          desc: "One dashboard pulling orders from three channels, cutting daily follow-up from two hours to twenty minutes.",
          tags: ["Next.js", "Dashboard UI"],
          image: "/images/work-nile-dashboard.jpg",
          alt: "Two monitors showing a sales and orders dashboard",
        },
        {
          group: "ui",
          client: "Madar Clinics",
          year: "2025",
          title: "Clinic booking website",
          desc: "Online booking with automatic WhatsApp confirmation, so reception now takes 40% fewer calls.",
          tags: ["Next.js", "WhatsApp API"],
          image: "/images/work-madar-booking.jpg",
          alt: "Laptop on a desk showing a booking page",
        },
        {
          group: "marketing",
          client: "Zaytoun Foods",
          year: "2024",
          title: "Social launch campaign",
          desc: "24 posts in 6 weeks, reaching 180,000 accounts across Egypt and Saudi Arabia.",
          tags: ["Social", "Content"],
          image: "/images/work-zaytoun-campaign.jpg",
          alt: "Hands holding a phone showing product photos",
        },
        {
          group: "marketing",
          client: "Sahara Logistics",
          year: "2024",
          title: "Campaign performance reporting",
          desc: "One monthly report covering every channel separately, saving the team 3 hours of number-crunching each month.",
          tags: ["Analytics", "Reporting"],
          image: "/images/work-sahara-analytics.jpg",
          alt: "Laptop and tablet showing charts and reports",
        },
        {
          group: "branding",
          client: "Bawaba Pay",
          year: "2024",
          title: "Full visual identity",
          desc: "Logo, colour and type system plus a usage guide, rolled out across the app, the site and print.",
          tags: ["Identity", "Brand guide"],
          image: "/images/work-bawaba-brand.jpg",
          alt: "Notebook with a sketched interface next to a phone",
        },
        {
          group: "branding",
          client: "Mint Studio",
          year: "2023",
          title: "Design system for a content site",
          desc: "A shared component library that took publishing a new page from a full day down to minutes.",
          tags: ["Design system", "Web"],
          image: "/images/work-mint-system.jpg",
          alt: "Hand-drawn wireframes on paper across a table",
        },
      ],
    },
    testimonial: {
      quote:
        "We used to lose a full day every week collecting orders from three systems. Sari3 built one dashboard, and last week we finished that work in half an hour.",
      name: "Mona Abdelrahman",
      role: "Founder · Nile Retail",
      avatar: "/images/avatar-mona.jpg",
      avatarAlt: "Portrait of Mona Abdelrahman",
      counter: "01 / 05",
    },
    faq: {
      title: "Questions",
      body: "The things people ask before we start. If yours is not here, book a call and we will answer it.",
      primary: "Book a free call",
      secondary: "See our work",
      items: [
        {
          q: "What exactly do you do?",
          a: "Five kinds of work: web, mobile, smart chatbots with RAG, automation, and tools for content creators.",
        },
        { q: "Who do you work with?", a: "Small companies and content creators, in Egypt and the Arab world." },
        {
          q: "How does pricing work?",
          a: "Fixed-price packages, or a custom quote for your case. We price after we understand the work.",
        },
        { q: "How do you work?", a: "Three steps: understand, build, deliver. You know where you are at each step." },
      ],
    },
    blog: {
      title: "From the blog",
      body: "Ideas and notes from the work.",
      more: "See more",
      items: [
        {
          read: "7 min read",
          date: "18 November 2025",
          title: "A RAG chatbot: when it pays off and when it does not",
          body: "When a bot answers your customers better than a form, and when it is money down the drain. With numbers.",
          image: "/images/blog-rag-chatbot.jpg",
          alt: "A face made of coloured data lines",
        },
        {
          read: "4 min read",
          date: "2 November 2025",
          title: "From idea to delivery in three steps",
          body: "How we split any project into short stages, and what lands in your hands at the end of each one.",
          image: "/images/blog-process.jpg",
          alt: "Hands stacked over a table with a notebook and laptop",
        },
        {
          read: "6 min read",
          date: "14 October 2025",
          title: "Before launch: how we test a page",
          body: "The checklist we run before any release, and the five mistakes we still find every time.",
          image: "/images/blog-testing.jpg",
          alt: "A screen showing highlighted code",
        },
      ],
    },
    cta: { title: "Ready to work with us?", primary: "Get started" },
    footer: {
      tagline:
        "A full stack team turning time-consuming work into digital solutions that run on their own.",
      columns: [
        {
          title: "Navigation",
          links: [
            { href: "#services", label: "Services" },
            { href: "#work", label: "Our work" },
            { href: "#faq", label: "FAQ" },
            { href: "#contact", label: "Contact" },
          ],
        },
        {
          title: "Licence",
          links: [
            { href: "#", label: "Privacy policy" },
            { href: "#", label: "Copyright" },
            { href: "#", label: "Email" },
          ],
        },
      ],
      contact: {
        title: "Contact",
        phone: "0100 123 4567",
        email: "hello@sari3.com",
        address: "7 El Batal Ahmed Abdel Aziz St, Mohandessin, Giza",
      },
      socials: ["Facebook", "WhatsApp", "Instagram", "LinkedIn"],
      rights: "© 2026 Sari3",
    },
  },
};

export type LandingContent = (typeof landing)["ar"];
