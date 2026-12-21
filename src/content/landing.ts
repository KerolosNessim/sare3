// ============================================================================
//  EDIT THE LANDING PAGE TEXT AND NUMBERS HERE.
//
//  Every string and figure the landing page shows lives in this one file.
//  Change 230 here and it changes on the page, in both languages.
//
//  Anything marked [placeholder] below is standing in for a real value and is
//  meant to be replaced: client names, years, project titles, the testimonial,
//  the blog cards, the phone / email / address in the footer.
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
      // [placeholder] the three headline lines are the design's three-line headline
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
      label: "شركاء بنفتخر بيهم",
      // [placeholder] client wordmarks
      logos: ["شعار العميل", "شعار العميل", "شعار العميل"],
    },
    value: {
      title: "بنقدّم أفضل خدمة بفكرة مش من الصندوق",
      body: "فريق مطوّرين full stack في مصر والعالم العربي: ويب، موبايل، AI، أتمتة، و RAG. بنحوّل الشغل اللي بياخد وقت لحل ديجيتال بيخلص لوحده.",
      // [placeholder] 920+ is the design's figure, edit it
      stat: { value: "920+", label: "مشروع اتسلّم", avatars: 4, more: "+١٢" },
      panel: { label: "إزاي بنشتغل", cta: "شوف الفيديو" },
    },
    work: {
      eyebrow: "أعمالنا",
      title: "شغل بنفتخر بيه",
      // [placeholder] counts follow the design
      filters: [
        { key: "all", label: "كل الأعمال", count: 20 },
        { key: "ui", label: "تصميم UI-UX", count: 10 },
        { key: "marketing", label: "تسويق رقمي", count: 5 },
        { key: "branding", label: "براندنج", count: 5 },
      ],
      thumb: { label: "شوف التفاصيل" },
      // [placeholder] client, year and project title
      items: [
        { group: "ui", client: "اسم العميل", year: "٢٠٢٥", title: "عنوان المشروع" },
        { group: "marketing", client: "اسم العميل", year: "٢٠٢٤", title: "عنوان المشروع" },
        { group: "branding", client: "اسم العميل", year: "٢٠٢٤", title: "عنوان المشروع" },
        { group: "ui", client: "اسم العميل", year: "٢٠٢٣", title: "عنوان المشروع" },
      ],
    },
    testimonial: {
      // [placeholder] the quote, the name and the role
      quote:
        "نص الشهادة هنا: كلام العميل عن الشغل اللي اتسلّم والنتيجة اللي وصلها.",
      name: "اسم العميل",
      role: "المسمى الوظيفي · اسم الشركة",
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
      // [placeholder] article titles and excerpts
      items: [
        { read: "٥ دقايق قراءة", title: "عنوان المقال", body: "وصف قصير للمقال في سطرين." },
        { read: "٥ دقايق قراءة", title: "عنوان المقال", body: "وصف قصير للمقال في سطرين." },
        { read: "٥ دقايق قراءة", title: "عنوان المقال", body: "وصف قصير للمقال في سطرين." },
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
      // [placeholder] contact details
      contact: { title: "تواصل", phone: "0100 000 0000", email: "hello@example.com", address: "العنوان هنا، القاهرة" },
      // [placeholder] social labels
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
      logos: ["Client logo", "Client logo", "Client logo"],
    },
    value: {
      title: "Provide the best service with out of the box ideas",
      body: "A full stack team working across Egypt and the Arab world: web, mobile, AI, automation and RAG. We turn time-consuming work into digital solutions that run on their own.",
      stat: { value: "920+", label: "Projects delivered", avatars: 4, more: "+12" },
      panel: { label: "How we work", cta: "Watch the video" },
    },
    work: {
      eyebrow: "Our work",
      title: "Work we are proud of",
      filters: [
        { key: "all", label: "All work", count: 20 },
        { key: "ui", label: "UI-UX design", count: 10 },
        { key: "marketing", label: "Digital marketing", count: 5 },
        { key: "branding", label: "Branding", count: 5 },
      ],
      thumb: { label: "See details" },
      items: [
        { group: "ui", client: "Client name", year: "2025", title: "Project title" },
        { group: "marketing", client: "Client name", year: "2024", title: "Project title" },
        { group: "branding", client: "Client name", year: "2024", title: "Project title" },
        { group: "ui", client: "Client name", year: "2023", title: "Project title" },
      ],
    },
    testimonial: {
      quote:
        "Testimonial text goes here: what the client said about the work and the result.",
      name: "Client name",
      role: "Role · Company name",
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
        { read: "5 min read", title: "Article title", body: "A short description of the article in two lines." },
        { read: "5 min read", title: "Article title", body: "A short description of the article in two lines." },
        { read: "5 min read", title: "Article title", body: "A short description of the article in two lines." },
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
      contact: { title: "Contact", phone: "0100 000 0000", email: "hello@example.com", address: "Address here, Cairo" },
      socials: ["Facebook", "WhatsApp", "Instagram", "LinkedIn"],
      rights: "© 2026 Sari3",
    },
  },
};

export type LandingContent = (typeof landing)["ar"];
