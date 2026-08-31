/**
 * Copy for every page beyond the home page. `lib/site.ts` stays the source of
 * truth for the home page and the shared chrome (nav, footer); this file holds
 * the inner pages so neither grows unreadable.
 *
 * `icon` names throughout resolve through components/ui/Icon.tsx.
 */

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export const contactDetails = {
  phone: "+44 20 3633 3784",
  phoneHref: "tel:+442036333784",
  phoneLabel: "Toll free",
  email: "info@appointdigital.com",
  offices: [
    {
      city: "Croydon, England",
      label: "Headquarters",
      lines: ["Office 31 Southbridge House", "Southbridge Place", "Croydon, England CR0 4HA"],
      flag: "🇬🇧",
    },
    {
      city: "Menlo Park, United States",
      label: "West coast",
      lines: ["255 Constitution Drive", "Menlo Park, CA 94025"],
      flag: "🇺🇸",
    },
    {
      city: "Dublin, Ireland",
      label: "EU office",
      lines: ["Unit #22, Kilcarbery Business Park", "Grange Castle", "Dublin 22 D22 X928"],
      flag: "🇮🇪",
    },
  ],
};

/** The six delivery stages, shared by the about page and every service page. */
export const processSteps = [
  {
    n: "01",
    title: "Research",
    image: "/images/studio/process/research.jpg",
    body: "Once your order is confirmed, our project management team researches the industry and competitors of your brand. That lets them wireframe something that fits your business model and speaks to your audience.",
  },
  {
    n: "02",
    title: "Ideation",
    image: "/images/studio/process/ideation.jpg",
    body: "With research complete, our experts draft the first design ideas. These concepts are blueprints — a first step towards web experiences that connect visitors with your brand.",
  },
  {
    n: "03",
    title: "Design",
    image: "/images/studio/process/design.jpg",
    body: "Head designers turn blueprints into finished layouts. If you cannot supply copy yet, we lay out with placeholder content while our writers draft the real thing.",
  },
  {
    n: "04",
    title: "Revisions",
    image: "/images/studio/process/revisions.jpg",
    body: "You may arrive with different ideas, or disagree with the direction. You get the freedom to shape it to your preference — your feedback is taken seriously and implemented.",
  },
  {
    n: "05",
    title: "Development",
    image: "/images/studio/process/development.jpg",
    body: "Once the layout is approved, our developers build the site with your brand and industry in mind, down to colours that complement your logo rather than fight it.",
  },
  {
    n: "06",
    title: "Finalisation",
    image: "/images/studio/process/finalization.jpg",
    body: "When you are completely satisfied with the design, content, functionality and imagery, we finalise and launch, then hand the project over with a formal close-out.",
  },
];

/** The five promises, shared by the about page and the services index. */
export const keyFeatures = [
  {
    icon: "Sparkles",
    tint: "violet",
    title: "100% original designs",
    body: "Our team creates unique designs from scratch — never a template with your logo dropped on top.",
  },
  {
    icon: "Compass",
    tint: "blue",
    title: "360° design consultancy",
    body: "We are here 24/7 with end-to-end web design guidance, from first sketch to post-launch tuning.",
  },
  {
    icon: "HeartHandshake",
    tint: "rose",
    title: "Complete customer satisfaction",
    body: "Your satisfaction is our first priority, which is exactly why we are willing to guarantee it.",
  },
  {
    icon: "ShieldCheck",
    tint: "emerald",
    title: "100% money back guarantee",
    body: "We take real pride in the work. If you are not satisfied with it, you get your money back.",
  },
  {
    icon: "Award",
    tint: "orange",
    title: "Market-recognised designers",
    body: "Our designers have built an unbeatable reputation across a decade of client work.",
  },
];

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const aboutPage = {
  eyebrow: "ABOUT US",
  title: "Unconventional design &",
  titleGradient: "custom functionality.",
  body: "Your business website — you can do it, but together we can do it all.",
  image: "/images/studio/hero/design-team.jpg",
  intro: {
    eyebrow: "WHO WE ARE",
    title: "We craft intelligent websites that create",
    titleGradient: "experiences like no other.",
    body: "We deliver web design forged in the fire of art and backed by intelligence. That means more than a creative interface — it means beauty and functionality doing the same job at the same time.",
    points: [
      "Since 2010, more than a decade of building businesses online",
      "A customised process rather than a production line",
      "Designs that make your audience want to start a relationship with you",
      "Functionality built to lift visibility, reach and engagement",
    ],
  },
  stats: [
    { value: "5000+", label: "Projects delivered", icon: "Rocket" },
    { value: "2010", label: "Building since", icon: "CalendarDays" },
    { value: "4.8", label: "Average client rating", icon: "Star" },
    { value: "100+", label: "Happy clients", icon: "Users" },
  ],
  valuesHeading: {
    eyebrow: "WHY TEAMS STAY",
    title: "The promises behind",
    titleGradient: "every project",
  },
  processHeading: {
    eyebrow: "HOW WE WORK",
    title: "A simplified process that lets you focus on",
    titleGradient: "what matters.",
    body: "Six clear stages from research to launch, so you always know what comes next.",
  },
  quote: {
    text: "Without ripping my budget and keeping my deadline's urgency in focus, Appoint Digital gave me a stunning website live and running within a week. An effortless job working with a team of experts who know how to work.",
    name: "John Atak",
    role: "Head of Marketing",
  },
};

// ---------------------------------------------------------------------------
// Our work
// ---------------------------------------------------------------------------

export const workPage = {
  eyebrow: "OUR WORK",
  title: "Work that turns ambitious ideas into",
  titleGradient: "growth.",
  body: "Explore the websites and digital products we have built to perform — several of them live and clickable right now.",
  image: "/images/studio/hero/laptop-analytics.jpg",
  stats: [
    { value: "4885+", label: "Projects delivered" },
    { value: "4.8", label: "Client satisfaction" },
    { value: "2010", label: "Building since" },
    { value: "100+", label: "Happy clients" },
  ],
  liveHeading: {
    eyebrow: "LIVE BUILDS",
    title: "Real builds our clients can",
    titleGradient: "click today.",
    body: "Open any of these in a new tab — they are running in production for the businesses that commissioned them.",
  },
  live: [
    {
      name: "Contractor Task",
      industry: "Construction",
      href: "https://www.contractortask.com/",
      image: "/images/portfolio/construction-01.jpg",
      body: "Full marketing site with a CMS-driven admin panel so teams can manage jobs, content and operations in one place.",
      tags: ["CMS", "Admin panel", "Web app"],
    },
    {
      name: "Social Space Bar",
      industry: "Creative",
      href: "https://socialspacebar.com/",
      image: "/images/portfolio/creative-01.jpg",
      body: "High-energy agency experience with lead capture, service storytelling and conversion-focused CTAs across every major platform.",
      tags: ["Marketing site", "Lead gen", "Responsive"],
    },
    {
      name: "SEF Hospitality",
      industry: "Cleaning",
      href: "https://sefhospitality.com/",
      image: "/images/portfolio/cleaning-01.jpg",
      body: "Book, track and pay for residential and commercial cleaning with verified pros, live job status and secure in-app payments.",
      tags: ["Marketplace", "Booking", "Mobile first"],
    },
    {
      name: "Leasehold Admin Services",
      industry: "Real Estate",
      href: "https://leasehold-admin-services.vercel.app/",
      image: "/images/portfolio/real-estate-01.jpg",
      body: "Admin-focused web product for leasehold services — structured workflows, clear information architecture and a professional B2B surface.",
      tags: ["Admin portal", "B2B", "CMS"],
    },
    {
      name: "Deenova Enterprises",
      industry: "Manufacturing",
      href: "https://deenova-enterprises.vercel.app/",
      image: "/images/portfolio/manufacturing-01.jpg",
      body: "Premium B2B manufacturing site for ladies' footwear and handbags — collections, private-label process and quote-driven enquiry flows.",
      tags: ["B2B", "Private label", "Catalogue"],
    },
  ],
  galleryHeading: {
    eyebrow: "INDUSTRY SHOWCASE",
    title: "Design work across",
    titleGradient: "every sector",
    body: "Concept and production designs from the industries we work in most.",
  },
  // Filters are derived from these industries, so the two can never disagree.
  gallery: [
    { name: "Auto Mobile design", industry: "Auto Mobile", image: "/images/portfolio/automobiles-01.jpg" },
    { name: "Beauty design", industry: "Beauty", image: "/images/portfolio/beauty-01.jpg" },
    { name: "Cleaning design", industry: "Cleaning", image: "/images/portfolio/cleaning-01.jpg" },
    { name: "Construction design", industry: "Construction", image: "/images/portfolio/construction-01.jpg" },
    { name: "Consultancy design", industry: "Consultancy", image: "/images/portfolio/consultancy-01.jpg" },
    { name: "Creative design", industry: "Creative", image: "/images/portfolio/creative-01.jpg" },
    { name: "Education design", industry: "Education", image: "/images/portfolio/education-01.jpg" },
    { name: "Entertainment design", industry: "Entertainment", image: "/images/portfolio/entertainment-01.jpg" },
    { name: "Fashion design", industry: "Fashion", image: "/images/portfolio/fashion-01.jpg" },
    { name: "Finance design", industry: "Finance", image: "/images/portfolio/finance-01.jpg" },
    { name: "Food & dine-in design", industry: "Food", image: "/images/portfolio/food-01.jpg" },
    { name: "Health design", industry: "Health", image: "/images/portfolio/health-01.jpg" },
    { name: "Manufacturing design", industry: "Manufacturing", image: "/images/portfolio/manufacturing-01.jpg" },
    { name: "Non-profit design", industry: "Non profit", image: "/images/portfolio/non-profit-01.jpg" },
    { name: "Pet care design", industry: "Pet Care", image: "/images/portfolio/pet-care-01.jpg" },
    { name: "Real estate design", industry: "Real Estate", image: "/images/portfolio/real-estate-01.jpg" },
    { name: "Technology design", industry: "Technology", image: "/images/portfolio/technology-01.jpg" },
    { name: "Travel design", industry: "Travel", image: "/images/portfolio/travel-01.jpg" },
  ],
};

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

export const reviewsPage = {
  eyebrow: "REVIEWS",
  title: "Look what our customers",
  titleGradient: "say about us",
  body: "Trusted feedback from UK businesses who built websites, stores, apps and animation with Appoint Digital.",
  image: "/images/studio/hero/digital-meeting.jpg",
  summary: {
    verdict: "Excellent",
    score: "4.8",
    outOf: "5",
    count: "12 verified reviews",
  },
  breakdown: [
    { stars: 5, percent: 83 },
    { stars: 4, percent: 17 },
    { stars: 3, percent: 0 },
    { stars: 2, percent: 0 },
    { stars: 1, percent: 0 },
  ],
  items: [
    {
      name: "Mia Green",
      city: "Manchester, UK",
      date: "3 February 2026",
      stars: 5,
      title: "Smooth ecommerce launch",
      body: "I launched my ecommerce website three months ago with Appoint Digital and it has been smooth sailing ever since. The team is helpful whenever I need guidance or updates. Highly user friendly store.",
    },
    {
      name: "John Atak",
      city: "London, UK",
      date: "12 January 2026",
      stars: 5,
      title: "Stunning website in a week",
      body: "Without ripping my budget and keeping my deadline in focus, Appoint Digital provided a stunning website live and running within just a week. Effortless to work with and excellent customer care.",
    },
    {
      name: "Simone Steiner",
      city: "Birmingham, UK",
      date: "28 November 2025",
      stars: 5,
      title: "They listen and deliver",
      body: "From beginning to end my experience was incredible. The team is patient with questions, listens carefully, and gives you what you want. Technical expertise is astounding.",
    },
    {
      name: "Bobby Downsey",
      city: "Leeds, UK",
      date: "19 October 2025",
      stars: 5,
      title: "Urgent deadline respected",
      body: "I needed my website on an urgent basis and they respected the deadline without compromising quality. Detailed service pages and CTAs came out exactly as I needed.",
    },
    {
      name: "Thomas Fletcher",
      city: "Bristol, UK",
      date: "8 September 2025",
      stars: 4,
      title: "Pocket friendly and trustworthy",
      body: "Got my website made just over a month ago and have not faced any issues. Everything is well organised on the site. I recommend them for a trustworthy, affordable option.",
    },
    {
      name: "Latricia B. Robinson",
      city: "Nottingham, UK",
      date: "22 August 2025",
      stars: 5,
      title: "Logo revamp done right",
      body: "I had a logo that was not functional for print and web. Appoint Digital revamped it, improved the design, and gave me files I can actually use across my brand.",
    },
    {
      name: "Sarah Chen",
      city: "Cambridge, UK",
      date: "14 July 2025",
      stars: 5,
      title: "Explainer video boosted enquiries",
      body: "The explainer video made our offer instantly clear. Enquiries picked up within the first week of launch. Script, voiceover and animation were all handled in one place.",
    },
    {
      name: "Philip T. Gamez",
      city: "Glasgow, UK",
      date: "2 June 2025",
      stars: 5,
      title: "Branding campaign to another level",
      body: "Appoint Digital optimised my branding strategy through animation and web design. From logo to website to campaign assets, they took my brand to another level. Incredible customer service.",
    },
    {
      name: "Joseph V. Weigel",
      city: "Edinburgh, UK",
      date: "18 May 2025",
      stars: 5,
      title: "Creative video team",
      body: "I love the creative approach to every video animation project. Artistic, fast and professional workmanship. A fabulous team that understands the brief from day one.",
    },
    {
      name: "Chantel L. Joseph",
      city: "Cardiff, UK",
      date: "30 April 2025",
      stars: 5,
      title: "Mobile app delivered on scope",
      body: "Our mobile app project stayed on scope and on brand throughout. Clear milestones, responsive communication, and a polished result on both iOS and Android.",
    },
    {
      name: "James Okonkwo",
      city: "Liverpool, UK",
      date: "11 March 2025",
      stars: 5,
      title: "Professional from first call",
      body: "This was my first project with the studio and their work surpassed expectations. They brought my ideas to life in a video and website combo. Efficient and superb at what they do.",
    },
    {
      name: "Emily Hart",
      city: "Sheffield, UK",
      date: "6 February 2025",
      stars: 4,
      title: "Great value for small business",
      body: "As a small business owner I needed clarity on pricing and delivery. Packages were straightforward, revisions were handled quickly, and the final site looks premium on mobile.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export const contactPage = {
  eyebrow: "CONTACT",
  title: "Get in touch",
  titleGradient: "with us",
  body: "Tell us about the project. A strategist — not a call centre — replies within one business hour.",
  image: "/images/studio/hero/agency-workspace.jpg",
  form: {
    title: "Drop us a line",
    body: "We'll use this to respond about your website, ecommerce or app enquiry.",
    helpOptions: [
      "A new website",
      "An ecommerce store",
      "A mobile app",
      "Logo & branding",
      "Video animation",
      "Custom software",
      "Digital marketing",
      "Something else",
    ],
    regions: ["United Kingdom", "Ireland", "United States", "Europe", "Rest of world"],
    contactMethods: ["Email", "Phone", "WhatsApp"],
    consent: "Sign me up for updates about web design, ecommerce and studio news.",
    submit: "Send enquiry",
    sent: {
      title: "Enquiry sent.",
      body: "Thanks — a strategist will be in touch within 1 business hour.",
    },
  },
  channels: [
    {
      icon: "Phone",
      tint: "violet",
      label: "Call us",
      value: contactDetails.phone,
      href: contactDetails.phoneHref,
      note: "Toll free, Mon–Fri 9am–6pm",
    },
    {
      icon: "Mail",
      tint: "blue",
      label: "Email us",
      value: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
      note: "Replies within 1 business hour",
    },
    {
      icon: "MessageCircle",
      tint: "emerald",
      label: "Live chat",
      value: "Chat with the team",
      href: "#chat",
      note: "Online now",
    },
  ],
  officesHeading: {
    eyebrow: "WHERE WE ARE",
    title: "Three offices,",
    titleGradient: "one team",
  },
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export const servicesPage = {
  eyebrow: "SERVICES",
  title: "Web solutions for",
  titleGradient: "every brief.",
  body: "Anything and everything — from ecommerce stores to business websites, portals to web applications. When you work with us you get a diverse team of specialists, not a single generalist.",
  image: "/images/studio/hero/web-coding.jpg",
  industriesHeading: {
    eyebrow: "INDUSTRIES WE COVER",
    title: "Sector experience that saves you",
    titleGradient: "explaining the basics",
  },
  industries: [
    "Auto Mobile",
    "Beauty",
    "Cleaning",
    "Construction",
    "Consultancy",
    "Creative",
    "Education",
    "Entertainment",
    "Fashion",
    "Finance",
    "Food & Dine-in",
    "Health",
    "Interior Design",
    "Manufacturing",
    "Non profit",
    "Pet Care",
    "Real Estate",
    "Technology",
    "Travel",
  ],
};

type ServicePage = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  titleGradient: string;
  body: string;
  image: string;
  icon: string;
  tint: string;
  overview: {
    title: string;
    titleGradient: string;
    body: string;
    points: string[];
    image: string;
  };
  deliverables: { icon: string; tint: string; title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

/**
 * One entry per service. The route is `/services/[slug]`, and the nav in
 * `lib/site.ts` links these same slugs — add a service in both places or the
 * link 404s.
 */
export const servicePages: ServicePage[] = [
  {
    slug: "branding",
    name: "Logo Design & Branding",
    eyebrow: "LOGO DESIGN & BRANDING",
    title: "A brand people recognise",
    titleGradient: "before they read the name.",
    body: "Original marks, a full identity system and every asset your team needs to apply it — print, web and social.",
    image: "/images/portfolio/creative-01.jpg",
    icon: "PenTool",
    tint: "violet",
    overview: {
      title: "Identity built to work",
      titleGradient: "everywhere it lands.",
      body: "A logo that only looks right on the designer's screen is not finished. We design marks that survive a favicon, an embroidered polo shirt and a billboard, then hand you the files to prove it.",
      points: [
        "Three original concepts, never stock or templated",
        "Unlimited revisions until the mark is right",
        "Full file set: AI, EPS, SVG, PDF, PNG and JPG",
        "Colour, mono and reversed lock-ups for every background",
        "Brand guidelines covering type, colour and spacing",
        "100% ownership rights transferred to you",
      ],
      image: "/images/portfolio/beauty-01.jpg",
    },
    deliverables: [
      { icon: "PenTool", tint: "violet", title: "Logo design", body: "Original concepts drawn for your sector, refined until you would put it on a building." },
      { icon: "Palette", tint: "pink", title: "Visual identity", body: "Colour palette, typography and graphic language that hold together across every touchpoint." },
      { icon: "BookOpen", tint: "blue", title: "Brand guidelines", body: "A document your team and future suppliers can follow without asking us first." },
      { icon: "CreditCard", tint: "emerald", title: "Stationery", body: "Business cards, letterheads and email signatures, print-ready with bleed." },
      { icon: "Share2", tint: "orange", title: "Social kit", body: "Profile marks, cover art and post templates sized for every major platform." },
      { icon: "Package", tint: "purple", title: "Marketing assets", body: "Brochures, banners and pitch decks built on the identity rather than bolted onto it." },
    ],
    faqs: [
      { q: "How many logo concepts do I get?", a: "Three original directions as standard, each a genuinely different idea rather than three colourways of the same drawing. You pick one and we refine it with unlimited revisions." },
      { q: "Do I own the logo outright?", a: "Yes. On final payment we transfer 100% ownership rights along with the working source files, so you are never locked into us for future changes." },
      { q: "What file formats will I receive?", a: "Vector originals (AI, EPS, SVG, PDF) plus raster exports (PNG with transparency, JPG) in colour, mono and reversed versions." },
      { q: "How long does branding take?", a: "First concepts within 3–5 business days, and most identities complete within two to three weeks depending on how many rounds of feedback you need." },
    ],
  },
  {
    slug: "website-design",
    name: "Website Design & Development",
    eyebrow: "WEBSITE DESIGN & DEVELOPMENT",
    title: "A website that earns its place in",
    titleGradient: "your marketing budget.",
    body: "Custom design, fast builds and a CMS your team can actually run — with no contract keeping you here.",
    image: "/images/portfolio/consultancy-01.jpg",
    icon: "MonitorSmartphone",
    tint: "blue",
    overview: {
      title: "Designed around what your visitors",
      titleGradient: "came to do.",
      body: "Every layout starts from your audience's task, not from a template's hero slot. We research your sector and competitors, wireframe against your business model, then design and build the thing that converts.",
      points: [
        "Custom design — no themes with your logo dropped on top",
        "Responsive from 320px to ultrawide, tested on real devices",
        "Secure admin tools so your team can update it without us",
        "Speed optimisation: image pipeline, caching and lean scripts",
        "Complete W3C-certified, accessible markup",
        "Contact and enquiry forms wired to your inbox or CRM",
      ],
      image: "/images/portfolio/technology-01.jpg",
    },
    deliverables: [
      { icon: "LayoutTemplate", tint: "blue", title: "Custom design", body: "Layouts drawn for your content and your sector, signed off before a line of code." },
      { icon: "Smartphone", tint: "violet", title: "Responsive build", body: "One codebase that holds up on a phone in a corridor and a 27-inch monitor." },
      { icon: "Settings", tint: "emerald", title: "CMS & admin panel", body: "Edit pages, posts and products yourself, with roles for the people who should not." },
      { icon: "Gauge", tint: "orange", title: "Speed optimisation", body: "Core Web Vitals treated as a requirement rather than a nice-to-have." },
      { icon: "Search", tint: "purple", title: "SEO foundations", body: "Clean structure, metadata, sitemaps and schema so search engines can read it." },
      { icon: "LifeBuoy", tint: "rose", title: "Support & handover", body: "Training, documentation and a dedicated account manager after launch." },
    ],
    faqs: [
      { q: "How long will you take to design and develop a website?", a: "A brochure site typically runs two to four weeks end to end. Larger builds with custom functionality run four to eight. You get a stage-by-stage timeline before we start." },
      { q: "Can I see my website while it is in progress?", a: "Yes. You get a staging link from the first layout onward, so you are reviewing real pages rather than flat mockups." },
      { q: "Can I make changes after launch without extra cost?", a: "Design revisions during the project are unlimited. After launch your CMS covers content changes for free; new features are quoted separately." },
      { q: "Can you update my old website instead of rebuilding it?", a: "Often, yes. We audit the existing site first and tell you honestly whether a refresh or a rebuild gives you better value." },
    ],
  },
  {
    slug: "ecommerce",
    name: "eCommerce Development",
    eyebrow: "ECOMMERCE DEVELOPMENT",
    title: "An all-in-one",
    titleGradient: "ecommerce solution.",
    body: "Everything you need to make an online store succeed — complete control for you, an effortless run for your customers.",
    image: "/images/portfolio/fashion-01.jpg",
    icon: "ShoppingCart",
    tint: "emerald",
    overview: {
      title: "Complete control at the back,",
      titleGradient: "effortless at the front.",
      body: "Ecommerce is a competitive market. To succeed you need a store that gives you total control while making it easy for your audience to engage — stock, payments and orders in one place, and a checkout that does not lose the sale.",
      points: [
        "Inventory management with low-stock alerts",
        "Payment gateways: Stripe, PayPal, Klarna and more",
        "Order management, fulfilment and returns flows",
        "Customer registration, accounts and order history",
        "Discount coupons, sales and campaign pricing",
        "Product reports so you know what actually sells",
      ],
      image: "/images/portfolio/food-01.jpg",
    },
    deliverables: [
      { icon: "Boxes", tint: "emerald", title: "Products & categories", body: "Variants, bundles and category trees that stay tidy past a thousand SKUs." },
      { icon: "CreditCard", tint: "blue", title: "Merchant integration", body: "Payment gateways configured, tested and live with the right currencies and taxes." },
      { icon: "Truck", tint: "orange", title: "Order management", body: "Fulfilment, shipping rates and returns handled from one admin screen." },
      { icon: "Ticket", tint: "pink", title: "Discount coupons", body: "Codes, automatic offers and campaign pricing you can schedule in advance." },
      { icon: "UserCheck", tint: "violet", title: "Customer accounts", body: "Registration, saved addresses, wishlists and full order history." },
      { icon: "BarChart3", tint: "purple", title: "Product reports", body: "Sales, stock and customer reporting so decisions rest on numbers." },
    ],
    faqs: [
      { q: "Which platform will you build my store on?", a: "Shopify, WooCommerce or a fully custom build, chosen against your catalogue size, margins and how much you want to self-manage. We recommend, you decide." },
      { q: "Can you migrate my existing store?", a: "Yes — products, customers, orders and URLs. We map redirects carefully so the SEO equity you have built does not evaporate on launch day." },
      { q: "How are payments handled?", a: "We integrate the gateways you want and test them end to end with live transactions before launch. Card data never touches your server." },
      { q: "Can I run sales and discount campaigns myself?", a: "Yes. Coupons, automatic discounts and scheduled campaign pricing are all managed from the admin panel without needing a developer." },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    eyebrow: "MOBILE APP DEVELOPMENT",
    title: "iOS and Android apps that ship",
    titleGradient: "on scope and on brand.",
    body: "From first wireframe to a listing on both stores, with clear milestones and communication you do not have to chase.",
    image: "/images/portfolio/health-01.jpg",
    icon: "Smartphone",
    tint: "rose",
    overview: {
      title: "One build, both stores,",
      titleGradient: "no compromises.",
      body: "We design and develop mobile apps that feel native on each platform while sharing a single codebase — so features land on iOS and Android together instead of one lagging a release behind.",
      points: [
        "UI/UX design mapped to real user journeys",
        "iOS and Android from one maintainable codebase",
        "API and third-party integrations, including payments",
        "Push notifications and in-app messaging",
        "Full QA on real devices before submission",
        "App Store and Play Store submission handled for you",
      ],
      image: "/images/portfolio/travel-01.jpg",
    },
    deliverables: [
      { icon: "Palette", tint: "rose", title: "UI/UX design", body: "Prototypes you can tap through and react to before development starts." },
      { icon: "Apple", tint: "violet", title: "iOS application", body: "Built and tested against current iPhone and iPad targets." },
      { icon: "Smartphone", tint: "emerald", title: "Android application", body: "Tested across the screen sizes and OS versions your audience actually uses." },
      { icon: "Plug", tint: "blue", title: "API integration", body: "Connected to your existing systems, or a new backend we build alongside." },
      { icon: "Bell", tint: "orange", title: "Push notifications", body: "Segmented messaging that brings people back without wearing out its welcome." },
      { icon: "Wrench", tint: "purple", title: "Maintenance", body: "OS updates, store compliance and iteration after launch." },
    ],
    faqs: [
      { q: "Do you build for both iOS and Android?", a: "Yes, and normally from a single codebase so both platforms stay in step. Where a feature genuinely needs native code, we write native code for it." },
      { q: "Will you handle the App Store submission?", a: "We prepare the listings, screenshots and metadata and submit on your behalf, then handle any review feedback until the app is live." },
      { q: "How long does an app take?", a: "A focused MVP typically runs eight to twelve weeks. Larger products are staged into releases so you have something real in market sooner." },
      { q: "What happens after launch?", a: "You get a maintenance arrangement covering OS updates, store policy changes and bug fixes, plus a roadmap for the next release." },
    ],
  },
  {
    slug: "software",
    name: "Custom Software",
    eyebrow: "CUSTOM SOFTWARE",
    title: "Software shaped around your business,",
    titleGradient: "not the other way round.",
    body: "Portals, dashboards and internal tools that replace the spreadsheet everyone is quietly terrified of.",
    image: "/images/portfolio/finance-01.jpg",
    icon: "Code2",
    tint: "purple",
    overview: {
      title: "The system you keep",
      titleGradient: "working around.",
      body: "Off-the-shelf tools force your process into someone else's model. We build the portal, dashboard or platform that matches how your business actually runs — B2B portals, B2C portals, admin panels and web applications.",
      points: [
        "B2B and B2C portals with role-based access",
        "Admin panels and internal operations dashboards",
        "Workflow automation for the manual steps that cost hours",
        "Database architecture designed to still make sense in year three",
        "Security, backups and audit trails as standard",
        "Integrations with the tools your team already lives in",
      ],
      image: "/images/portfolio/manufacturing-01.jpg",
    },
    deliverables: [
      { icon: "Layers", tint: "purple", title: "SaaS platforms", body: "Multi-tenant products with billing, onboarding and account management." },
      { icon: "Users", tint: "blue", title: "CRM systems", body: "Pipelines, contacts and reporting shaped around how your team actually sells." },
      { icon: "Workflow", tint: "emerald", title: "Automation", body: "The repetitive steps between your systems, handled without a human in the loop." },
      { icon: "Database", tint: "orange", title: "Database architecture", body: "Data modelled properly at the start, so reporting is possible later." },
      { icon: "ShieldCheck", tint: "rose", title: "Security & backup", body: "Role-based access, encryption at rest and a restore path you have tested." },
      { icon: "Plug", tint: "violet", title: "Integrations", body: "Accounting, payments, email and whatever else the business already depends on." },
    ],
    faqs: [
      { q: "How do you scope a custom build?", a: "A paid discovery phase: we map your current process, agree the smallest useful first release and give you a fixed quote for it before any build work starts." },
      { q: "Who owns the code?", a: "You do. The repository is yours, documented and handed over, so another team could pick it up without us." },
      { q: "Can it integrate with our existing systems?", a: "Usually yes. If a system exposes an API we connect to it directly; where one does not, we look at scheduled imports or a middleware layer." },
      { q: "What about ongoing support?", a: "You get a dedicated account manager and a support arrangement sized to the product, covering fixes, hosting and a roadmap for future releases." },
    ],
  },
  {
    slug: "marketing",
    name: "Digital Marketing",
    eyebrow: "DIGITAL MARKETING",
    title: "Traffic that converts,",
    titleGradient: "not traffic that flatters.",
    body: "SEO, paid campaigns and content aimed at enquiries and revenue rather than a vanity chart.",
    image: "/images/portfolio/entertainment-01.jpg",
    icon: "Megaphone",
    tint: "pink",
    overview: {
      title: "Reporting that answers",
      titleGradient: "the only real question.",
      body: "Impressions are easy to buy. We run search, paid and social with one measure that matters — how many qualified enquiries reached your inbox, and what each one cost.",
      points: [
        "Technical and on-page SEO with measurable ranking targets",
        "Google Ads and Meta campaigns managed against cost per lead",
        "Content and landing pages written to convert, not to fill space",
        "Conversion tracking wired up properly from day one",
        "Social media management and community response",
        "Monthly reporting in plain English, no jargon padding",
      ],
      image: "/images/portfolio/education-01.jpg",
    },
    deliverables: [
      { icon: "Search", tint: "pink", title: "SEO optimisation", body: "Technical fixes, content structure and authority building with tracked positions." },
      { icon: "MousePointerClick", tint: "blue", title: "PPC advertising", body: "Search and shopping campaigns managed to a cost-per-lead target you set." },
      { icon: "Share2", tint: "violet", title: "Social media", body: "Planning, publishing and community management across the platforms worth your time." },
      { icon: "PenLine", tint: "emerald", title: "Content marketing", body: "Articles and landing pages written for the searches your buyers actually run." },
      { icon: "Mail", tint: "orange", title: "Email automation", body: "Sequences that follow up leads while your sales team sleeps." },
      { icon: "BarChart3", tint: "purple", title: "Analytics & reporting", body: "One monthly report showing spend, leads and cost per acquisition." },
    ],
    faqs: [
      { q: "How quickly will I see SEO results?", a: "Technical wins can move within weeks. Competitive rankings realistically take three to six months, and we will tell you upfront if your targets are unrealistic for the budget." },
      { q: "Do I need a minimum ad spend?", a: "We work with most budgets, but below roughly £500 a month paid search rarely gathers enough data to optimise against. We will say so rather than take the fee." },
      { q: "Who writes the content?", a: "Our writers do, with your review before anything publishes. If you have in-house writers we brief them instead and handle the technical side." },
      { q: "What does reporting look like?", a: "A monthly report covering traffic, rankings, spend, leads and cost per lead, plus a short call to talk through what we are changing next month." },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}

// ---------------------------------------------------------------------------
// Shared closing band
// ---------------------------------------------------------------------------

export const urgentBanner = {
  title: "Need an urgent project?",
  titleGradient: "We're waiting for your call.",
  body: "Whatever you need — an entirely new website or an old one revamped — our team is one call away from answering every question you have.",
  callLabel: "Call us toll free",
  callbackLabel: "Request a callback",
  callbackHref: "/contact",
};
