// ==========================================
// SITE CONFIGURATION
// Pirate Drain Solution LLC — Pensacola, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Pirate Drain Solution LLC",
    companySlug: "pirate-drain-solution",
    tagline: "Pensacola's Drain & Plumbing Experts",
    phone: "(850) 503-7137",
    phoneRaw: "8505037137",
    email: "info@piratedrainsolution.com",
    domain: "piratedrainsolution.com",
    trade: "Plumbing Services",
    tradeType: "Plumbing",
    city: "Pensacola",
    state: "FL",
    address: "802 E Brainerd St, Pensacola, FL 32503",
    fullAddress: "802 E Brainerd St, Pensacola, FL 32503",
    hours: "Open 24 Hours",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "droplet",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#1B1B2F",
    primaryDark: "#111122",
    primaryLight: "#2C2C4A",
    accentColor: "#B71C1C",
    accentDark: "#8E1515",
    accentLight: "#D32F2F",
    gold: "#B71C1C",
    green: "#28A745",
    gradientPrimary: "#1B1B2F",
    gradientAccent: "#B71C1C",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "24/7 Emergency Drain & Plumbing Service",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "5.0" },
      { name: "BBB", rating: "A+" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Pirate Drain Solution LLC | 24/7 Plumber in Pensacola, FL",
      description: "Pensacola's trusted drain and plumbing experts. 24/7 drain cleaning, sewer repair, hydro jetting & more. Licensed & insured. 5.0★ on Google. Call (850) 503-7137",
    },
    about: {
      title: "About Us | Pirate Drain Solution LLC — Pensacola, FL",
      description: "Meet the Pirate Drain Solution team — serving Pensacola and Escambia County with professional drain and plumbing services. 5.0 stars on Google with 16 reviews.",
    },
    services: {
      title: "Plumbing Services | Pirate Drain Solution LLC — Pensacola, FL",
      description: "Complete drain and plumbing services: drain cleaning, sewer repair, hydro jetting, camera inspection, water heaters, and more in Pensacola and Escambia County.",
    },
    contact: {
      title: "Contact | Pirate Drain Solution LLC — Pensacola, FL",
      description: "Need a plumber in Pensacola? Call (850) 503-7137 or request a free estimate online. 24/7 emergency service available.",
    },
    serviceArea: {
      title: "Service Areas | Pirate Drain Solution LLC — Pensacola, FL",
      description: "Plumbing services in Pensacola, Pensacola Beach, Pace, Milton, Gulf Breeze, Navarre, Cantonment, and all of Escambia County.",
    },
    ourWork: {
      title: "Our Work | Pirate Drain Solution LLC — Pensacola, FL",
      description: "See examples of our recent plumbing projects in Pensacola and Escambia County. Drain cleaning, sewer repair, water heaters, and more.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/hero.webp",
    about: "/assets/clients/active/about.webp",
    whyUs: "/assets/clients/active/why-us.webp",
    contact: "/assets/clients/active/contact.webp",
    og: "/assets/clients/active/hero.webp",
    favicon: "/favicon.svg",

    services: {
      "drain-cleaning": "/assets/clients/active/services/drain-cleaning.webp",
      "sewer-line-repair": "/assets/clients/active/services/pipe-repair.webp",
      "camera-inspection": "/assets/clients/active/services/leak-detection.webp",
      "hydro-jetting": "/assets/clients/active/services/drain-cleaning.webp",
      "water-heater-service": "/assets/clients/active/services/water-heater.webp",
      "pipe-repair": "/assets/clients/active/services/pipe-repair.webp",
      "fixture-installation": "/assets/clients/active/services/fixture-install.webp",
      "emergency-plumbing": "/assets/clients/active/services/emergency.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real plumbing projects completed for Escambia County homeowners and businesses",
      items: [
        { src: "/assets/clients/active/projects/01.webp", alt: "Drain cleaning service in Pensacola" },
        { src: "/assets/clients/active/projects/02.webp", alt: "Plumbing repair project" },
        { src: "/assets/clients/active/projects/03.webp", alt: "Sewer line work" },
        { src: "/assets/clients/active/projects/04.webp", alt: "Water heater installation" },
        { src: "/assets/clients/active/projects/05.webp", alt: "Pipe repair service" },
        { src: "/assets/clients/active/projects/06.webp", alt: "Fixture installation" },
      ],
    },
    fallback: "/assets/clients/active/fallback.webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Pensacola's Drain & Plumbing Experts",
    badge: "Licensed & Insured",
    headline: "Pensacola's Plumber",
    headlineAccent: "You Can Count On",
    subhead: "24/7 drain cleaning, sewer repair, and full-service plumbing. Amazing work, fairly priced — that's the Pirate Drain promise.",
    features: [
      "Free Estimates",
      "24/7 Emergency Service",
      "Fair & Honest Pricing"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "5.0 ★ Google Rating",
        "16+ Five-Star Reviews",
        "24/7 Availability",
        "Serving All of Escambia County",
      ],
    },
    guaranteeBadge: {
      enabled: false,
      text: "",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Quote",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Plumbing Quote",
    subtitle: "Tell us what's going on and we'll get back to you fast.",
    formTitle: "Get Your Free Quote",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Quote",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What's the issue? (clogged drain, sewer backup, water heater, leaking pipe, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(850) 503-7137", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "24/7 Emergency Service",
      "Fair Pricing",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "users", text: "Professional Team" },
    { icon: "star", text: "5.0 Star Rated" },
    { icon: "clock", text: "24/7 Service" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Plumbing Services",
    subtitle: "Complete drain and plumbing service for Pensacola and Escambia County homes and businesses",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "drain-cleaning",
        title: "Drain Cleaning",
        shortDesc: "Professional drain clearing for kitchens, bathrooms, and main lines.",
        fullDesc: "Slow drains, recurring clogs, and backed-up lines cleared fast with professional equipment. We find the blockage and remove it — not just push it further down the line.",
        icon: "droplet",
        image: "/assets/clients/active/services/drain-cleaning.webp",
        features: [
          "Kitchen & Bathroom Drains",
          "Main Line Clearing",
          "Floor Drains",
          "Preventive Maintenance",
        ],
      },
      {
        id: "sewer-line-repair",
        title: "Sewer Line Repair",
        shortDesc: "Sewer line diagnosis, repair, and replacement.",
        fullDesc: "Sewer problems are serious. We diagnose the issue with camera inspection, then repair or replace the damaged section — getting your system flowing properly again.",
        icon: "tool",
        image: "/assets/clients/active/services/pipe-repair.webp",
        features: [
          "Sewer Line Diagnosis",
          "Trenchless Repair",
          "Line Replacement",
          "Root Removal",
        ],
      },
      {
        id: "camera-inspection",
        title: "Camera Inspection",
        shortDesc: "Video camera inspection to diagnose drain and sewer problems.",
        fullDesc: "See exactly what's going on inside your pipes. Our camera inspection pinpoints blockages, cracks, root intrusion, and other problems — so we fix the right thing the first time.",
        icon: "shield",
        image: "/assets/clients/active/services/leak-detection.webp",
        features: [
          "HD Video Inspection",
          "Pinpoint Problem Location",
          "Pre-Purchase Inspections",
          "Recorded Footage",
        ],
      },
      {
        id: "hydro-jetting",
        title: "Hydro Jetting",
        shortDesc: "High-pressure water jetting to blast through tough clogs and buildup.",
        fullDesc: "When standard drain cleaning isn't enough, hydro jetting blasts through grease, scale, roots, and debris with high-pressure water — restoring your pipes to near-new condition.",
        icon: "zap",
        image: "/assets/clients/active/services/drain-cleaning.webp",
        features: [
          "Grease & Scale Removal",
          "Root Cutting",
          "Commercial Drains",
          "Preventive Cleaning",
        ],
      },
      {
        id: "water-heater-service",
        title: "Water Heater Service",
        shortDesc: "Water heater repair, replacement, and installation.",
        fullDesc: "No hot water? We diagnose and repair all water heater types. If replacement makes more sense, we'll give you a straight answer and a fair quote — no upselling.",
        icon: "fire",
        image: "/assets/clients/active/services/water-heater.webp",
        features: [
          "Tank & Tankless",
          "Repair & Replacement",
          "Same-Day Service",
          "Energy-Efficient Options",
        ],
      },
      {
        id: "pipe-repair",
        title: "Pipe Repair & Repiping",
        shortDesc: "Fix broken pipes or upgrade old plumbing throughout your home.",
        fullDesc: "From a single broken pipe to a full home repipe, we handle it all. We work with copper, PEX, and PVC — and always leave your home clean when we're done.",
        icon: "wrench",
        image: "/assets/clients/active/services/pipe-repair.webp",
        features: [
          "Copper, PEX & PVC",
          "Whole-Home Repiping",
          "Leak Repair",
          "Clean, Professional Work",
        ],
      },
      {
        id: "fixture-installation",
        title: "Fixture Installation",
        shortDesc: "Faucets, sinks, toilets, and fixture replacements done right.",
        fullDesc: "Whether it's a dripping faucet, a new kitchen sink, or a full bathroom fixture upgrade, we install and repair it all — clean work, fair price, no mess left behind.",
        icon: "settings",
        image: "/assets/clients/active/services/fixture-install.webp",
        features: [
          "Faucet & Sink Install",
          "Toilet Repair & Install",
          "Garbage Disposals",
          "Fixture Upgrades",
        ],
      },
      {
        id: "emergency-plumbing",
        title: "Emergency Plumbing",
        shortDesc: "24/7 emergency response for burst pipes, major leaks, and flooding.",
        fullDesc: "When a pipe bursts or your sewer backs up, you need someone fast. Our team responds around the clock — we'll stop the damage and fix the problem. Call anytime.",
        icon: "zap",
        image: "/assets/clients/active/services/emergency.webp",
        features: [
          "24/7 Availability",
          "Burst Pipe Repair",
          "Sewer Backup Response",
          "Fast Response Time",
        ],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call or Text Us",
        desc: "Tell us what's going on. We'll give you a straight answer and schedule a time that works for you.",
      },
      {
        number: "2",
        title: "We Show Up Ready",
        desc: "Our plumber arrives on time with a fully stocked vehicle, ready to diagnose and fix the problem.",
      },
      {
        number: "3",
        title: "Problem Solved",
        desc: "We fix it right, clean up, and make sure you're happy before we leave. Fair price, no surprises.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Choose Pirate Drain Solution",
    subtitle: "Amazing work and fairly priced — that's what our customers say, and that's what we deliver.",
    image: null,
    items: [
      {
        icon: "users",
        title: "Owner-Operated",
        description: "The owner is on every job. You get direct communication, personal accountability, and quality work — every time.",
      },
      {
        icon: "star",
        title: "Perfect 5.0 Rating",
        description: "16 five-star reviews on Google. Our customers love our work, our pricing, and our professionalism.",
      },
      {
        icon: "clock",
        title: "24/7 Availability",
        description: "Plumbing emergencies don't wait for business hours. Call us anytime for fast, reliable response.",
      },
      {
        icon: "check",
        title: "Fair & Honest Pricing",
        description: "We give you the price before we start. No hidden fees, no upselling — just fair pricing for quality work.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and care we bring to every plumbing job.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "16+", label: "5-Star Reviews" },
    { value: "5.0", label: "Google Rating" },
    { value: "24/7", label: "Service Available" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Pensacola Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: {
      enabled: true,
      rating: 5.0,
      reviewCount: 16,
      url: "",
    },
    items: [
      {
        text: "Owner does amazing work and fairly priced.",
        author: "Google Reviewer",
        location: "Pensacola, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "The price was fair and the job was completed quickly. Very professional from start to finish.",
        author: "Google Reviewer",
        location: "Pensacola, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Called them for a drain emergency and they were out the same day. Fixed the problem fast. Highly recommend!",
        author: "Google Reviewer",
        location: "Pensacola, FL",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Need a Plumber?",
    subtitle: "Call or text us — we're available 24/7.",
    buttonText: "Get a Free Quote",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      {
        question: "Do you offer 24-hour service?",
        answer: "Yes. We offer 24/7 emergency plumbing service for drain backups, burst pipes, sewer problems, and water heater failures. Call us anytime — day or night.",
      },
      {
        question: "How fast can you get here?",
        answer: "For emergencies, we respond as quickly as possible. For scheduled work, we typically offer same-day or next-day appointments.",
      },
      {
        question: "Do you give free estimates?",
        answer: "Yes. We'll diagnose the issue and give you an upfront price before we start any work. No surprises, no hidden fees.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve all of Escambia County including Pensacola, Pensacola Beach, Pace, Milton, Gulf Breeze, Navarre, Cantonment, Perdido Key, and surrounding areas.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes. Pirate Drain Solution LLC is fully licensed and insured in the state of Florida.",
      },
      {
        question: "What is hydro jetting?",
        answer: "Hydro jetting uses high-pressure water to blast through tough clogs, grease buildup, tree roots, and scale inside your pipes. It's the most thorough drain cleaning method available and restores pipes to near-new condition.",
      },
      {
        question: "What forms of payment do you accept?",
        answer: "We accept cash, all major credit cards, and most common payment methods for your convenience.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Pensacola's trusted drain and plumbing experts. 24/7 drain cleaning, sewer repair, water heaters, and more. Serving Pensacola and all of Escambia County.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Pirate Drain Solution LLC",
    subtitle: "Drain and plumbing experts serving Escambia County",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Pirate Drain Solution LLC is a full-service drain and plumbing company based in Pensacola, Florida. We specialize in drain cleaning, sewer repair, hydro jetting, and camera inspection — but we handle all residential and commercial plumbing needs.",
        "As an owner-operated business, you get direct communication and personal accountability on every job. We don't cut corners, we don't upsell, and we always give you a fair price before we start.",
        "With a perfect 5.0-star rating on Google, our reputation speaks for itself. Our customers say it best: amazing work and fairly priced. That's the Pirate Drain Solution standard on every job.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Pirate Drain Solution apart",
      items: [
        {
          icon: "users",
          title: "Owner-Operated",
          description: "The owner is on every job — direct communication, personal accountability, and quality you can trust.",
        },
        {
          icon: "star",
          title: "Quality Work",
          description: "Professional equipment, expert technique, and results that last. We do it right the first time.",
        },
        {
          icon: "check",
          title: "Fair Pricing",
          description: "5.0 stars on Google with 16+ reviews. Our customers trust us for honest pricing and reliable work.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The experts behind Pirate Drain Solution",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Need a plumber? We're a call or text away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110038.06!2d-87.27!3d30.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8890bf45accbaabb%3A0xa7c69a1e3bdd4b04!2sPensacola%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing question? We'd love to hear from you.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Sunday", time: "Open 24 Hours" },
      { days: "Emergency Service", time: "Always Available" },
    ],
    emergencyNote: "24/7 emergency service — call anytime",
    formTitle: "Request a Quote",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "What's the plumbing issue?", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Quote",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Drain and plumbing services throughout Pensacola and Escambia County",
    description: "We provide professional drain and plumbing services throughout Escambia County and surrounding communities. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110038.06!2d-87.27!3d30.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8890bf45accbaabb%3A0xa7c69a1e3bdd4b04!2sPensacola%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Pensacola",
        "Pensacola Beach",
        "Pace",
        "Gulf Breeze",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout Escambia County",
      areas: [
        "Milton",
        "Navarre",
        "Cantonment",
        "Perdido Key",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "pensacola",
      name: "Pensacola",
      slug: "pensacola",
      headline: "Drain & Plumbing Services in Pensacola, FL",
      description: "Pirate Drain Solution serves all of Pensacola with fast, reliable drain and plumbing service. Drain cleaning, sewer repair, water heaters, and 24/7 emergency response.",
      features: [
        "Free estimates",
        "24/7 availability",
        "Licensed & insured",
        "Fair pricing",
      ],
      neighborhoods: [
        "East Hill",
        "North Hill",
        "Downtown Pensacola",
        "Cordova Park",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Pensacola,+FL&output=embed",
    },
    {
      id: "pensacola-beach",
      name: "Pensacola Beach",
      slug: "pensacola-beach",
      headline: "Drain & Plumbing Services in Pensacola Beach, FL",
      description: "Professional drain and plumbing services on Pensacola Beach. Fast response, fair pricing, and quality work.",
      features: [
        "Free estimates",
        "Beach property service",
        "Same-day scheduling",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Pensacola Beach",
        "Casino Beach",
        "Quietwater Beach",
        "Fort Pickens",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Pensacola+Beach,+FL&output=embed",
    },
    {
      id: "pace",
      name: "Pace",
      slug: "pace",
      headline: "Drain & Plumbing Services in Pace, FL",
      description: "Reliable drain and plumbing services in Pace for drain cleaning, sewer repair, and emergency plumbing.",
      features: [
        "Free estimates",
        "Fast response time",
        "Licensed & insured",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Pace",
        "Pea Ridge",
        "Wallace",
        "Floridatown",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Pace,+FL&output=embed",
    },
    {
      id: "milton",
      name: "Milton",
      slug: "milton",
      headline: "Drain & Plumbing Services in Milton, FL",
      description: "Trusted drain and plumbing services in Milton. Drain cleaning, sewer repair, water heaters, and 24/7 emergency service.",
      features: [
        "Free estimates",
        "24/7 availability",
        "Professional equipment",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Milton",
        "East Milton",
        "Bagdad",
        "Avalon Beach",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Milton,+FL&output=embed",
    },
    {
      id: "gulf-breeze",
      name: "Gulf Breeze",
      slug: "gulf-breeze",
      headline: "Drain & Plumbing Services in Gulf Breeze, FL",
      description: "Professional drain and plumbing service in Gulf Breeze. Emergency calls and scheduled appointments available.",
      features: [
        "Free estimates",
        "Same-day service",
        "Clean, professional work",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Gulf Breeze Proper",
        "Tiger Point",
        "Midway",
        "Oriole Beach",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Gulf+Breeze,+FL&output=embed",
    },
    {
      id: "navarre",
      name: "Navarre",
      slug: "navarre",
      headline: "Drain & Plumbing Services in Navarre, FL",
      description: "Pirate Drain Solution serves Navarre with fast, honest plumbing service. Emergency calls and same-day appointments available.",
      features: [
        "Free estimates",
        "Fast scheduling",
        "Licensed & insured",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Navarre",
        "Navarre Beach",
        "Holley",
        "Holley by the Sea",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Navarre,+FL&output=embed",
    },
    {
      id: "cantonment",
      name: "Cantonment",
      slug: "cantonment",
      headline: "Drain & Plumbing Services in Cantonment, FL",
      description: "Local drain and plumbing service in Cantonment for drain cleaning, sewer repair, and emergency response.",
      features: [
        "Free estimates",
        "Fast response time",
        "Professional results",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Cantonment",
        "Gonzalez",
        "Ensley",
        "Bellview",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Cantonment,+FL&output=embed",
    },
    {
      id: "perdido-key",
      name: "Perdido Key",
      slug: "perdido-key",
      headline: "Drain & Plumbing Services in Perdido Key, FL",
      description: "Professional drain and plumbing service on Perdido Key. Residential and vacation property plumbing — fast response, fair prices.",
      features: [
        "Free estimates",
        "Beach property service",
        "Licensed & insured",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Perdido Key",
        "Innerarity Point",
        "Lillian",
        "Elberta",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Perdido+Key,+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Quote",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Quote",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "24/7 Emergency Service",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
