export type Locale = "en" | "ar";

export type Translation = {
  meta: {
    siteName: string;
    tagline: string;
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    contactTitle: string;
    contactDescription: string;
    faqTitle: string;
    faqDescription: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    faq: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  common: {
    learnMore: string;
    getStarted: string;
    contactUs: string;
    viewServices: string;
    sendMessage: string;
    companyName: string;
    rights: string;
  };
  home: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    benefitsTitle: string;
    benefitsSubtitle: string;
    benefits: { title: string; description: string }[];
    featuredTitle: string;
    featuredSubtitle: string;
    featured: { title: string; description: string }[];
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    testimonials: { quote: string; name: string; role: string }[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyParagraphs: string[];
    valuesTitle: string;
    valuesSubtitle: string;
    values: { title: string; description: string }[];
    statsTitle: string;
    stats: { value: string; label: string }[];
    teamTitle: string;
    teamSubtitle: string;
    team: { name: string; role: string; bio: string }[];
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; points: string[] }[];
    processTitle: string;
    processSubtitle: string;
    process: { step: string; title: string; description: string }[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    detailsTitle: string;
    addressLabel: string;
    address: string;
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    hoursLabel: string;
    hours: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
    errors: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageRequired: string;
      messageShort: string;
    };
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: { question: string; answer: string }[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    contactInfo: string;
  };
};

export const translations: Record<Locale, Translation> = {
  en: {
    meta: {
      siteName: "SDB Solutions",
      tagline: "Building digital experiences that grow businesses",
      homeTitle: "SDB Solutions | Modern Business Growth Partner",
      homeDescription:
        "A modern business website showcasing services, expertise, and contact options.",
      aboutTitle: "About Us | SDB Solutions",
      aboutDescription:
        "Learn about our mission, values, and the team behind SDB Solutions.",
      servicesTitle: "Services | SDB Solutions",
      servicesDescription:
        "Explore our consulting, design, and digital product services.",
      contactTitle: "Contact | SDB Solutions",
      contactDescription: "Get in touch with SDB Solutions for your next project.",
      faqTitle: "FAQ | SDB Solutions",
      faqDescription: "Answers to common questions about working with SDB Solutions.",
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      contact: "Contact",
      faq: "FAQ",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    common: {
      learnMore: "Learn more",
      getStarted: "Get started",
      contactUs: "Contact us",
      viewServices: "View services",
      sendMessage: "Send message",
      companyName: "SDB Solutions",
      rights: "All rights reserved.",
    },
    home: {
      badge: "Trusted business partner",
      heroTitle: "Grow faster with clear strategy and modern delivery",
      heroSubtitle:
        "We help companies design, build, and scale digital products with a practical approach, measurable outcomes, and bilingual customer experiences.",
      primaryCta: "Start a project",
      secondaryCta: "Explore services",
      benefitsTitle: "Why teams choose us",
      benefitsSubtitle:
        "Simple process, senior attention, and results you can measure.",
      benefits: [
        {
          title: "Strategy first",
          description:
            "We clarify goals, audience, and priorities before any design or development starts.",
        },
        {
          title: "Fast delivery",
          description:
            "Lean workflows help you launch polished pages, campaigns, and product updates quickly.",
        },
        {
          title: "Bilingual ready",
          description:
            "English and Arabic experiences are designed together so every visitor feels at home.",
        },
        {
          title: "Business focused",
          description:
            "Every recommendation is tied to conversion, clarity, and long-term growth.",
        },
      ],
      featuredTitle: "Featured services",
      featuredSubtitle: "Practical support across strategy, design, and launch.",
      featured: [
        {
          title: "Brand & web design",
          description:
            "Clean visual systems and websites that communicate trust and convert visitors.",
        },
        {
          title: "Product consulting",
          description:
            "Roadmaps, UX reviews, and delivery planning for digital products and portals.",
        },
        {
          title: "Go-to-market support",
          description:
            "Landing pages, messaging, and campaign assets tailored to your market.",
        },
      ],
      testimonialsTitle: "What clients say",
      testimonialsSubtitle: "Teams trust us to deliver clarity and momentum.",
      testimonials: [
        {
          quote:
            "SDB helped us relaunch our site with a clearer message and a smoother bilingual experience.",
          name: "Sara Alami",
          role: "Marketing Director",
        },
        {
          quote:
            "They turned a vague brief into a focused plan and shipped faster than expected.",
          name: "Omar Haddad",
          role: "Operations Lead",
        },
        {
          quote:
            "Professional, collaborative, and always thinking about the business outcome.",
          name: "Lina Farouk",
          role: "Founder",
        },
      ],
      ctaTitle: "Ready to improve your digital presence?",
      ctaSubtitle:
        "Tell us about your goals and we will recommend the next best step.",
    },
    about: {
      badge: "About the company",
      title: "We build practical digital experiences for growing businesses",
      subtitle:
        "SDB Solutions combines strategy, design, and delivery so your brand looks sharp and works hard.",
      storyTitle: "Our story",
      storyParagraphs: [
        "SDB Solutions started with a simple idea: businesses need partners who make digital work clearer, faster, and more useful.",
        "Today we help teams launch websites, refine products, and communicate with customers in both English and Arabic.",
        "We stay close to the work, keep recommendations practical, and measure success by outcomes that matter.",
      ],
      valuesTitle: "Our values",
      valuesSubtitle: "The principles that guide every engagement.",
      values: [
        {
          title: "Clarity",
          description:
            "We simplify complex ideas into clear decisions, clean interfaces, and actionable plans.",
        },
        {
          title: "Craft",
          description:
            "Details matter. We care about typography, accessibility, responsiveness, and polish.",
        },
        {
          title: "Partnership",
          description:
            "We collaborate openly, communicate early, and treat your goals as our priorities.",
        },
        {
          title: "Impact",
          description:
            "Beautiful work is not enough. We focus on conversion, trust, and long-term value.",
        },
      ],
      statsTitle: "By the numbers",
      stats: [
        { value: "120+", label: "Projects delivered" },
        { value: "40+", label: "Business partners" },
        { value: "8", label: "Years of experience" },
        { value: "2", label: "Languages supported" },
      ],
      teamTitle: "Meet the team",
      teamSubtitle: "A compact team of strategists, designers, and builders.",
      team: [
        {
          name: "Nour Saleh",
          role: "Managing Partner",
          bio: "Leads client strategy and keeps every engagement focused on business outcomes.",
        },
        {
          name: "Yousef Rahman",
          role: "Product Designer",
          bio: "Designs clear interfaces and bilingual experiences that feel natural in both directions.",
        },
        {
          name: "Maya Kareem",
          role: "Delivery Lead",
          bio: "Coordinates timelines, quality checks, and launch readiness across every project.",
        },
      ],
    },
    services: {
      badge: "What we offer",
      title: "Services designed for modern business growth",
      subtitle:
        "From first concept to public launch, we help you communicate clearly and deliver confidently.",
      items: [
        {
          title: "Website design & build",
          description:
            "Responsive marketing websites with strong structure, clear calls to action, and bilingual support.",
          points: [
            "Information architecture",
            "Visual design system",
            "Responsive implementation",
          ],
        },
        {
          title: "Digital product consulting",
          description:
            "Expert guidance for portals, dashboards, and product experiences that need clarity and focus.",
          points: [
            "UX audits",
            "Roadmapping",
            "Stakeholder workshops",
          ],
        },
        {
          title: "Brand messaging",
          description:
            "Positioning, messaging frameworks, and content that help customers understand your value quickly.",
          points: [
            "Value proposition",
            "Page copy support",
            "Campaign messaging",
          ],
        },
        {
          title: "Launch & optimization",
          description:
            "Pre-launch reviews, conversion improvements, and iterative updates after go-live.",
          points: [
            "Launch checklists",
            "Conversion reviews",
            "Content updates",
          ],
        },
      ],
      processTitle: "How we work",
      processSubtitle: "A clear path from discovery to delivery.",
      process: [
        {
          step: "01",
          title: "Discover",
          description:
            "We learn your goals, audience, constraints, and success metrics.",
        },
        {
          step: "02",
          title: "Design",
          description:
            "We shape structure, visuals, and content into a clear experience.",
        },
        {
          step: "03",
          title: "Build",
          description:
            "We implement responsive pages and validate quality across devices.",
        },
        {
          step: "04",
          title: "Launch",
          description:
            "We refine details, support go-live, and recommend next improvements.",
        },
      ],
      ctaTitle: "Need a service package for your next launch?",
      ctaSubtitle: "Share your timeline and we will suggest the right approach.",
    },
    contact: {
      badge: "Let's talk",
      title: "Contact our team",
      subtitle:
        "Tell us about your project. This form validates locally and does not send data to a server.",
      detailsTitle: "Contact details",
      addressLabel: "Office",
      address: "King Fahd Road, Riyadh, Saudi Arabia",
      emailLabel: "Email",
      email: "hello@sdbsolutions.com",
      phoneLabel: "Phone",
      phone: "+966 11 000 0000",
      hoursLabel: "Hours",
      hours: "Sunday – Thursday, 9:00 AM – 6:00 PM",
      formTitle: "Send a message",
      formSubtitle: "We will review your note and respond during business hours.",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailFieldLabel: "Email address",
      emailPlaceholder: "you@company.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "How can we help?",
      messageLabel: "Message",
      messagePlaceholder: "Share a short summary of your goals...",
      submit: "Send message",
      successTitle: "Message ready",
      successMessage:
        "Thanks! Your details were validated locally. No data was stored or sent.",
      sendAnother: "Send another message",
      errors: {
        nameRequired: "Please enter your name.",
        emailRequired: "Please enter your email.",
        emailInvalid: "Please enter a valid email address.",
        subjectRequired: "Please enter a subject.",
        messageRequired: "Please enter a message.",
        messageShort: "Message should be at least 20 characters.",
      },
    },
    faq: {
      badge: "Help center",
      title: "Frequently asked questions",
      subtitle:
        "Quick answers about our process, timelines, and bilingual delivery.",
      items: [
        {
          question: "Is this website connected to a backend?",
          answer:
            "No. All content is static. Forms validate in the browser and do not store or transmit data.",
        },
        {
          question: "Do you support English and Arabic?",
          answer:
            "Yes. Use the language switcher in the header to toggle between English and Arabic, including RTL layout.",
        },
        {
          question: "How long does a typical website project take?",
          answer:
            "Many marketing website projects take 2–6 weeks depending on scope, content readiness, and review cycles.",
        },
        {
          question: "Can you help with content and messaging?",
          answer:
            "Yes. We can help shape page structure, messaging, and bilingual content guidelines.",
        },
        {
          question: "Do you work with startups and established companies?",
          answer:
            "We partner with both. The process stays practical whether you need a first launch or a redesign.",
        },
        {
          question: "What do you need to start?",
          answer:
            "A short brief with goals, audience, timeline, and any existing brand assets is enough to begin.",
        },
      ],
      ctaTitle: "Still have a question?",
      ctaSubtitle: "Reach out and we will help you find the right next step.",
    },
    footer: {
      description:
        "SDB Solutions helps businesses launch clear, modern, bilingual digital experiences.",
      quickLinks: "Quick links",
      contactInfo: "Contact",
    },
  },
  ar: {
    meta: {
      siteName: "حلول إس دي بي",
      tagline: "نبني تجارب رقمية تساعد الأعمال على النمو",
      homeTitle: "حلول إس دي بي | شريك نمو الأعمال الحديثة",
      homeDescription:
        "موقع أعمال حديث يعرض الخدمات والخبرات وخيارات التواصل.",
      aboutTitle: "من نحن | حلول إس دي بي",
      aboutDescription:
        "تعرّف على رسالتنا وقيمنا والفريق وراء حلول إس دي بي.",
      servicesTitle: "الخدمات | حلول إس دي بي",
      servicesDescription:
        "استكشف خدمات الاستشارات والتصميم والمنتجات الرقمية لدينا.",
      contactTitle: "تواصل معنا | حلول إس دي بي",
      contactDescription: "تواصل مع حلول إس دي بي لمشروعك القادم.",
      faqTitle: "الأسئلة الشائعة | حلول إس دي بي",
      faqDescription: "إجابات على الأسئلة الشائعة حول العمل مع حلول إس دي بي.",
    },
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      contact: "تواصل",
      faq: "الأسئلة",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      language: "اللغة",
    },
    common: {
      learnMore: "اعرف المزيد",
      getStarted: "ابدأ الآن",
      contactUs: "تواصل معنا",
      viewServices: "عرض الخدمات",
      sendMessage: "إرسال الرسالة",
      companyName: "حلول إس دي بي",
      rights: "جميع الحقوق محفوظة.",
    },
    home: {
      badge: "شريك أعمال موثوق",
      heroTitle: "انمُ أسرع باستراتيجية واضحة وتنفيذ حديث",
      heroSubtitle:
        "نساعد الشركات على تصميم وبناء وتطوير المنتجات الرقمية بأسلوب عملي ونتائج قابلة للقياس وتجارب ثنائية اللغة.",
      primaryCta: "ابدأ مشروعًا",
      secondaryCta: "استكشف الخدمات",
      benefitsTitle: "لماذا تختارنا الفرق",
      benefitsSubtitle: "عملية بسيطة واهتمام احترافي ونتائج يمكنك قياسها.",
      benefits: [
        {
          title: "الاستراتيجية أولًا",
          description:
            "نوضح الأهداف والجمهور والأولويات قبل البدء بأي تصميم أو تطوير.",
        },
        {
          title: "تسليم سريع",
          description:
            "سير عمل مرن يساعدك على إطلاق صفحات وحملات وتحديثات منتجات بجودة عالية بسرعة.",
        },
        {
          title: "جاهزية ثنائية اللغة",
          description:
            "نصمم تجارب الإنجليزية والعربية معًا حتى يشعر كل زائر بالراحة.",
        },
        {
          title: "تركيز على الأعمال",
          description:
            "كل توصية مرتبطة بالتحويل والوضوح والنمو طويل الأمد.",
        },
      ],
      featuredTitle: "خدمات مميزة",
      featuredSubtitle: "دعم عملي عبر الاستراتيجية والتصميم والإطلاق.",
      featured: [
        {
          title: "هوية وتصميم مواقع",
          description:
            "أنظمة بصرية ومواقع نظيفة تعزز الثقة وتحوّل الزوار إلى عملاء.",
        },
        {
          title: "استشارات المنتجات",
          description:
            "خرائط طريق ومراجعات تجربة مستخدم وتخطيط تسليم للمنتجات والبوابات الرقمية.",
        },
        {
          title: "دعم الدخول إلى السوق",
          description:
            "صفحات هبوط ورسائل وأصول حملات مصممة لسوقك.",
        },
      ],
      testimonialsTitle: "ماذا يقول عملاؤنا",
      testimonialsSubtitle: "تثق بنا الفرق لتقديم الوضوح والزخم.",
      testimonials: [
        {
          quote:
            "ساعدتنا إس دي بي على إعادة إطلاق موقعنا برسالة أوضح وتجربة ثنائية اللغة أكثر سلاسة.",
          name: "سارة العلمي",
          role: "مديرة التسويق",
        },
        {
          quote:
            "حوّلوا موجزًا غير واضح إلى خطة مركزة وسلموا أسرع مما توقعنا.",
          name: "عمر حداد",
          role: "قائد العمليات",
        },
        {
          quote:
            "احترافيون ومتعاونون ويفكرون دائمًا في نتيجة العمل.",
          name: "لينا فاروق",
          role: "مؤسِّسة",
        },
      ],
      ctaTitle: "هل أنت مستعد لتحسين حضورك الرقمي؟",
      ctaSubtitle: "أخبرنا عن أهدافك وسنقترح أفضل خطوة تالية.",
    },
    about: {
      badge: "عن الشركة",
      title: "نبني تجارب رقمية عملية للأعمال النامية",
      subtitle:
        "تجمع حلول إس دي بي بين الاستراتيجية والتصميم والتنفيذ ليبدو علامتك حادًا ويعمل بكفاءة.",
      storyTitle: "قصتنا",
      storyParagraphs: [
        "بدأت حلول إس دي بي بفكرة بسيطة: تحتاج الأعمال إلى شركاء يجعلون العمل الرقمي أوضح وأسرع وأكثر فائدة.",
        "اليوم نساعد الفرق على إطلاق المواقع وتحسين المنتجات والتواصل مع العملاء باللغتين الإنجليزية والعربية.",
        "نبقى قريبين من العمل ونقدّم توصيات عملية ونقيس النجاح بالنتائج المهمة.",
      ],
      valuesTitle: "قيمنا",
      valuesSubtitle: "المبادئ التي توجه كل تعاون.",
      values: [
        {
          title: "الوضوح",
          description:
            "نبسّط الأفكار المعقدة إلى قرارات واضحة وواجهات نظيفة وخطط قابلة للتنفيذ.",
        },
        {
          title: "الإتقان",
          description:
            "التفاصيل مهمة. نهتم بالطباعة وإمكانية الوصول والاستجابة والجودة.",
        },
        {
          title: "الشراكة",
          description:
            "نتعاون بشفافية ونتواصل مبكرًا ونعتبر أهدافك أولوياتنا.",
        },
        {
          title: "الأثر",
          description:
            "الجمال وحده لا يكفي. نركز على التحويل والثقة والقيمة طويلة الأمد.",
        },
      ],
      statsTitle: "بالأرقام",
      stats: [
        { value: "+120", label: "مشروعًا منجزًا" },
        { value: "+40", label: "شريك أعمال" },
        { value: "8", label: "سنوات خبرة" },
        { value: "2", label: "لغتان مدعومتان" },
      ],
      teamTitle: "تعرّف على الفريق",
      teamSubtitle: "فريق مدمج من الاستراتيجيين والمصممين والمنفذين.",
      team: [
        {
          name: "نور صالح",
          role: "الشريك الإداري",
          bio: "يقود استراتيجية العملاء ويبقي كل تعاون مركزًا على نتائج الأعمال.",
        },
        {
          name: "يوسف رحمن",
          role: "مصمم منتجات",
          bio: "يصمم واجهات واضحة وتجارب ثنائية اللغة تبدو طبيعية في الاتجاهين.",
        },
        {
          name: "مايا كريم",
          role: "قائدة التسليم",
          bio: "تنسق الجداول الزمنية وفحص الجودة وجاهزية الإطلاق في كل مشروع.",
        },
      ],
    },
    services: {
      badge: "ما نقدمه",
      title: "خدمات مصممة لنمو الأعمال الحديثة",
      subtitle:
        "من الفكرة الأولى إلى الإطلاق العام، نساعدك على التواصل بوضوح والتسليم بثقة.",
      items: [
        {
          title: "تصميم وبناء المواقع",
          description:
            "مواقع تسويقية متجاوبة بهيكل قوي ودعوات واضحة للعمل ودعم ثنائي اللغة.",
          points: [
            "هيكلة المعلومات",
            "نظام تصميم بصري",
            "تنفيذ متجاوب",
          ],
        },
        {
          title: "استشارات المنتجات الرقمية",
          description:
            "إرشاد متخصص للبوابات ولوحات التحكم وتجارب المنتجات التي تحتاج وضوحًا وتركيزًا.",
          points: [
            "مراجعات تجربة المستخدم",
            "خرائط الطريق",
            "ورش عمل أصحاب المصلحة",
          ],
        },
        {
          title: "رسائل العلامة التجارية",
          description:
            "تموضع وأطر رسائل ومحتوى يساعد العملاء على فهم قيمتك بسرعة.",
          points: [
            "عرض القيمة",
            "دعم نصوص الصفحات",
            "رسائل الحملات",
          ],
        },
        {
          title: "الإطلاق والتحسين",
          description:
            "مراجعات ما قبل الإطلاق وتحسينات التحويل وتحديثات متكررة بعد الإطلاق.",
          points: [
            "قوائم تحقق الإطلاق",
            "مراجعات التحويل",
            "تحديثات المحتوى",
          ],
        },
      ],
      processTitle: "كيف نعمل",
      processSubtitle: "مسار واضح من الاكتشاف إلى التسليم.",
      process: [
        {
          step: "01",
          title: "اكتشف",
          description: "نتعرّف على أهدافك وجمهورك والقيود ومقاييس النجاح.",
        },
        {
          step: "02",
          title: "صمّم",
          description: "نشكل الهيكل والمرئيات والمحتوى في تجربة واضحة.",
        },
        {
          step: "03",
          title: "ابنِ",
          description: "ننفذ صفحات متجاوبة ونتحقق من الجودة عبر الأجهزة.",
        },
        {
          step: "04",
          title: "أطلق",
          description: "ننقّح التفاصيل وندعم الإطلاق ونقترح التحسينات التالية.",
        },
      ],
      ctaTitle: "هل تحتاج حزمة خدمات لإطلاقك القادم؟",
      ctaSubtitle: "شاركنا جدولك وسنقترح النهج المناسب.",
    },
    contact: {
      badge: "لنتحدث",
      title: "تواصل مع فريقنا",
      subtitle:
        "أخبرنا عن مشروعك. يتحقق هذا النموذج محليًا ولا يرسل بيانات إلى خادم.",
      detailsTitle: "بيانات التواصل",
      addressLabel: "المكتب",
      address: "طريق الملك فهد، الرياض، المملكة العربية السعودية",
      emailLabel: "البريد الإلكتروني",
      email: "hello@sdbsolutions.com",
      phoneLabel: "الهاتف",
      phone: "+966 11 000 0000",
      hoursLabel: "ساعات العمل",
      hours: "الأحد – الخميس، 9:00 ص – 6:00 م",
      formTitle: "أرسل رسالة",
      formSubtitle: "سنراجع ملاحظتك ونرد خلال ساعات العمل.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك",
      emailFieldLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@company.com",
      subjectLabel: "الموضوع",
      subjectPlaceholder: "كيف يمكننا المساعدة؟",
      messageLabel: "الرسالة",
      messagePlaceholder: "شارك ملخصًا قصيرًا لأهدافك...",
      submit: "إرسال الرسالة",
      successTitle: "الرسالة جاهزة",
      successMessage:
        "شكرًا لك! تم التحقق من بياناتك محليًا. لم يتم تخزين أو إرسال أي بيانات.",
      sendAnother: "إرسال رسالة أخرى",
      errors: {
        nameRequired: "يرجى إدخال اسمك.",
        emailRequired: "يرجى إدخال بريدك الإلكتروني.",
        emailInvalid: "يرجى إدخال بريد إلكتروني صالح.",
        subjectRequired: "يرجى إدخال الموضوع.",
        messageRequired: "يرجى إدخال الرسالة.",
        messageShort: "يجب أن تحتوي الرسالة على 20 حرفًا على الأقل.",
      },
    },
    faq: {
      badge: "مركز المساعدة",
      title: "الأسئلة الشائعة",
      subtitle: "إجابات سريعة حول عمليتنا والجداول الزمنية والتسليم ثنائي اللغة.",
      items: [
        {
          question: "هل يتصل هذا الموقع بخادم خلفي؟",
          answer:
            "لا. كل المحتوى ثابت. تتحقق النماذج في المتصفح ولا تخزن أو ترسل بيانات.",
        },
        {
          question: "هل تدعمون الإنجليزية والعربية؟",
          answer:
            "نعم. استخدم مبدل اللغة في الرأس للتبديل بين الإنجليزية والعربية، بما في ذلك تخطيط RTL.",
        },
        {
          question: "كم يستغرق مشروع موقع نموذجي؟",
          answer:
            "تستغرق العديد من مشاريع المواقع التسويقية من 2 إلى 6 أسابيع حسب النطاق وجاهزية المحتوى ودورات المراجعة.",
        },
        {
          question: "هل يمكنكم المساعدة في المحتوى والرسائل؟",
          answer:
            "نعم. يمكننا المساعدة في تشكيل هيكل الصفحات والرسائل وإرشادات المحتوى ثنائي اللغة.",
        },
        {
          question: "هل تعملون مع الشركات الناشئة والشركات القائمة؟",
          answer:
            "نتعاون مع كليهما. تبقى العملية عملية سواء احتجت إطلاقًا أولًا أو إعادة تصميم.",
        },
        {
          question: "ماذا تحتاجون للبدء؟",
          answer:
            "موجز قصير بالأهداف والجمهور والجدول الزمني وأي أصول علامة تجارية موجودة يكفي للبدء.",
        },
      ],
      ctaTitle: "لا يزال لديك سؤال؟",
      ctaSubtitle: "تواصل معنا وسنساعدك على إيجاد الخطوة التالية المناسبة.",
    },
    footer: {
      description:
        "تساعد حلول إس دي بي الأعمال على إطلاق تجارب رقمية واضحة وحديثة وثنائية اللغة.",
      quickLinks: "روابط سريعة",
      contactInfo: "التواصل",
    },
  },
};
