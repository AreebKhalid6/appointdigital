/**
 * Single source of truth for every piece of copy in the marketing site.
 * Transcribed from the Appoint Digital home-page design.
 */

export const nav = [
  // `icon` names resolve through components/ui/Icon.tsx; the mobile menu draws
  // one per row instead of the plain text list the desktop dropdown uses.
  { label: "Home", href: "/", icon: "House" },
  {
    label: "Services",
    href: "/services",
    icon: "LayoutGrid",
    children: [
      { label: "Logo Design & Branding", href: "/services/branding", icon: "PenTool" },
      { label: "Website Design", href: "/services/website-design", icon: "MonitorSmartphone" },
      { label: "eCommerce Development", href: "/services/ecommerce", icon: "ShoppingBag" },
      { label: "Mobile App Development", href: "/services/mobile-apps", icon: "Smartphone" },
      { label: "Custom Software", href: "/services/software", icon: "Braces" },
      { label: "Digital Marketing", href: "/services/marketing", icon: "TrendingUp" },
    ],
  },
  {
    label: "Packages",
    href: "/packages",
    icon: "Package",
    children: [
      { label: "Logo Design Packages", href: "/packages/logo", icon: "Palette" },
      { label: "Website Packages", href: "/packages/website", icon: "LayoutTemplate" },
      { label: "eCommerce Packages", href: "/packages/ecommerce", icon: "ShoppingCart" },
      { label: "Mobile App Packages", href: "/packages/mobile", icon: "TabletSmartphone" },
      { label: "Software Packages", href: "/packages/software", icon: "Boxes" },
      { label: "Marketing Packages", href: "/packages/marketing", icon: "Megaphone" },
    ],
  },
  { label: "Our Work", href: "/our-work", icon: "FolderOpen" },
  { label: "Reviews", href: "/reviews", icon: "Star" },
  { label: "About Us", href: "/about", icon: "Users" },
  { label: "Blog", href: "/blog", icon: "Newspaper" },
  { label: "Contact", href: "/contact", icon: "MessageSquare" },
] as const;

export const hero = {
  badge: "Digital Solutions That Drive Real Growth",
  titleLines: ["We Transform Ideas", "Digital Experiences", "That Drive Growth"],
  // index of the line that gets the gradient treatment
  gradientLine: 1,
  body: "We design, develop and deliver high-performing websites, eCommerce platforms and digital marketing campaigns that help ambitious brands grow faster and convert better.",
  primaryCta: { label: "Start Your Project", href: "/contact" },
  secondaryCta: { label: "Explore Our Work", href: "/our-work" },
  // `icon` points at the brand SVGs in public/images/icons/ (sources live in
  // image/hero iconns/ as ad-*.svg).
  stats: [
    { value: "100+", label: "Projects Delivered", icon: "/images/icons/projects.svg" },
    { value: "98%", label: "Client Satisfaction", icon: "/images/icons/clients.svg" },
    { value: "5.0", label: "Rated on Google", icon: "/images/icons/rating.svg" },
    { value: "24/7", label: "Support Available", icon: "/images/icons/support.svg" },
  ],
  // Pills that float around the 3D artwork
  // Order matters: entries 0/1 and 2/3 become the mirrored left/right pairs
  // flanking the artwork, so each pair holds two labels of similar length. Pair
  // a long label with a short one and the gap between them stops being centred
  // on the artwork, which makes the centred pill below read as off-centre.
  orbits: [
    { label: "Web Development", icon: "Globe" },
    { label: "eCommerce Stores", icon: "ShoppingCart" },
    { label: "Mobile Apps", icon: "Smartphone" },
    { label: "UI/UX Design", icon: "Palette" },
    { label: "Custom Software", icon: "Code2" },
  ],
};

export const quoteForm = {
  titleTop: "Let's Build Something",
  titleGradient: "Amazing Together",
  subtitle:
    "Tell us about your project and we'll get back to you within 1 business hour.",
  services: [
    "Logo Design & Branding",
    "Website Design & Development",
    "eCommerce Development",
    "Mobile App Development",
    "Custom Software",
    "Digital Marketing",
  ],
  budgets: [
    "Under $1,000",
    "$1,000 – $5,000",
    "$5,000 – $10,000",
    "$10,000 – $25,000",
    "$25,000+",
  ],
  submit: "Get My Free Quote",
  assurances: ["No Obligation", "100% Confidential"],
};

/**
 * The timed "Schedule a meeting" invite. It appears once per browsing session,
 * a minute in, so it lands on visitors who are actually reading rather than on
 * anyone who bounced off the hero.
 */
export const meetingPopup = {
  delayMs: 60_000,
  eyebrow: "Free 30-minute consultation",
  title: "Schedule a meeting",
  subtitle:
    "Pick a service and share your details. We will book a call that fits your diary.",
  // `icon` names resolve through components/ui/Icon.tsx.
  services: [
    { label: "Logo Design", icon: "PenTool" },
    { label: "Website Design", icon: "MonitorSmartphone" },
    { label: "Branding", icon: "Palette" },
    { label: "Animation", icon: "Clapperboard" },
    { label: "Mobile Apps", icon: "Smartphone" },
  ],
  fields: {
    service: "What can we help with?",
    name: { label: "Full name", placeholder: "Your full name" },
    email: { label: "Email", placeholder: "you@example.com" },
    phone: { label: "Phone number", placeholder: "+44 \u2026" },
    message: {
      label: "Message",
      placeholder: "Tell us when you prefer to meet and what you need",
    },
  },
  submit: "Schedule meeting",
  // Left-hand brand panel.
  aside: {
    title: "A real strategist, not a sales script.",
    body: "Thirty minutes on your goals, your timeline and what the work would actually cost.",
    points: ["No obligation", "Same-day reply", "UK, USA & Ireland"],
  },
  sent: {
    title: "Meeting requested.",
    body: "We will email you a couple of times that work within 1 business hour.",
  },
};

export const trustBar = {
  title: "Trusted by Growing Brands Worldwide",
  logos: [
    "The Park Hotels",
    "GLOBEX",
    "NETCAMP",
    "Goldline",
    "ticktalk",
    "airbino",
  ],
};

export const services = {
  eyebrow: "WHAT WE DO",
  title: "End-to-End",
  titleGradient: "Digital Solutions",
  body: "From powerful websites to intelligent marketing, we deliver end-to-end digital solutions that drive results and accelerate your business growth.",
  cta: { label: "View All Services", href: "/services" },
  items: [
    {
      icon: "PenTool",
      tint: "violet",
      title: "Brand Identity & Logo Design",
      href: "/services/branding",
      points: ["Logo Design", "Brand Guidelines", "Visual Identity", "Marketing Assets"],
    },
    {
      icon: "MonitorSmartphone",
      tint: "blue",
      title: "Website Design & Development",
      href: "/services/website-design",
      points: ["Corporate Websites", "Landing Pages", "WordPress", "Custom Development"],
    },
    {
      icon: "ShoppingCart",
      tint: "emerald",
      title: "eCommerce Development",
      href: "/services/ecommerce",
      points: ["Shopify Stores", "WooCommerce", "Custom eCommerce", "Payment Integration"],
    },
    {
      icon: "Smartphone",
      tint: "rose",
      title: "Mobile Application Development",
      href: "/services/mobile-apps",
      points: ["iOS Applications", "Android Applications", "UI/UX Design", "App Maintenance"],
    },
    {
      icon: "Code2",
      tint: "purple",
      title: "Custom Software Development",
      href: "/services/software",
      points: ["SaaS Platforms", "CRM Systems", "Automation", "Business Solutions"],
    },
    {
      icon: "Megaphone",
      tint: "pink",
      title: "Digital Marketing Growth",
      href: "/services/marketing",
      points: ["SEO Optimization", "PPC Advertising", "Social Media", "Lead Generation"],
    },
  ],
};

export const work = {
  eyebrow: "OUR WORK",
  title: "Digital Experiences We Have Created",
  filters: ["All", "Website", "eCommerce", "Mobile App", "Branding", "Software"],
  cta: { label: "View All Projects", href: "/our-work" },
  // `image` points at the 4:3 project artwork in public/images/work/.
  items: [
    { title: "Fintech Platform", category: "Web Application", filter: "Website", image: "/images/work/fintech-platform.jpg" },
    { title: "Restaurant Website", category: "Web Development", filter: "Website", image: "/images/work/restaurant-website.jpg" },
    { title: "Fashion eCommerce", category: "eCommerce Development", filter: "eCommerce", image: "/images/work/fashion-ecommerce.jpg" },
    { title: "Healthcare Portal", category: "Web Development", filter: "Website", image: "/images/work/healthcare-portal.jpg" },
    { title: "SaaS Dashboard", category: "Software Development", filter: "Software", image: "/images/work/saas-dashboard.jpg" },
    { title: "Mobile Application", category: "Mobile Development", filter: "Mobile App", image: "/images/work/mobile-app.jpg" },
  ],
};

export const why = {
  eyebrow: "WHY CHOOSE APPOINT DIGITAL",
  titleTop: "We Don't Just Build Websites.",
  titleBottomBefore: "We Build ",
  titleBottomGradient: "Growth",
  titleBottomAfter: " Engines.",
  body: "Our goal is simple — to drive more qualified traffic, get more leads, and convert more customers.",
  cta: { label: "More About Us", href: "/about" },
  pillars: [
    { icon: "Target", title: "Strategy First", body: "Every project starts with a deep discovery phase and a data-driven strategy." },
    { icon: "TrendingUp", title: "Conversion Focused", body: "We design with one goal — turning visitors into customers." },
    { icon: "Rocket", title: "Future Ready", body: "Modern technology built to scale with your business." },
    { icon: "MessagesSquare", title: "Transparent Process", body: "Clear communication and updates at every step of the project." },
  ],
  metrics: [
    { value: "100+", label: "Projects Completed" },
    { value: "50+", label: "Happy Clients" },
    { value: "282,000+", label: "Organic Sessions Delivered" },
    { value: "6.7x", label: "Average Return on Ad Spend" },
  ],
};

export const pricing = {
  eyebrow: "PACKAGES & PRICING",
  title: "Simple, Transparent & Flexible",
  titleGradient: "Pricing",
  footnote: "Need something custom? We'll build a solution tailored to your business.",
  footnoteCta: { label: "Request Custom Quote", href: "/contact" },
  // Repeated under every card rather than stored per plan — the terms are the
  // same for all three, and duplicating them in the data invites drift.
  rushNote: "*Rush delivery = $500",
  chat: { label: "Live chat", href: "#chat" },
  phone: "+44 20 3633 3784",
  orderCta: "Order now",
  detailsCta: { label: "View details", href: "/packages/website" },
  plans: [
    {
      icon: "PenTool",
      tint: "orange",
      name: "Beginner",
      tagline: "Hassle free design",
      price: "$175",
      was: "$875",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "1 page website design",
        "Unlimited revision",
        "3 stock photos",
        "1 banner design",
        "Contact / query form",
        "Complete W3C certified HTML",
        "Complete deployment",
        "Dedicated project manager",
        "100% ownership rights",
        "100% satisfaction guarantee",
        "100% money back guarantee",
      ],
    },
    {
      icon: "MonitorSmartphone",
      tint: "blue",
      name: "Budget",
      tagline: "Hassle free design",
      price: "$299",
      was: "$1495",
      discount: "80% off!",
      badge: "Most chosen",
      popular: true,
      features: [
        "3 page custom WordPress website",
        "1 design concept",
        "3 stock images",
        "Content integration",
        "Cross browser compatible",
        "Secure admin tools for easy updates",
        "Website optimisation for speed",
        "Contact form integration",
        "No contract: cancel anytime",
        "Dedicated account manager",
        "24/7 chat support",
        "Turn around 5 business days",
      ],
    },
    {
      icon: "LayoutTemplate",
      tint: "violet",
      name: "Best Seller",
      tagline: "Hassle free design",
      price: "$449",
      was: "$2245",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "5 page custom WordPress website",
        "1 design concept",
        "5 stock images",
        "Content integration",
        "Cross browser compatible",
        "Secure admin tools for easy updates",
        "Website optimisation for speed",
        "Contact form integration",
        "No contract: cancel anytime",
        "Dedicated account manager",
        "24/7 chat support",
        "Turn around 5 business days",
      ],
    },
    {
      icon: "Layers",
      tint: "purple",
      name: "The Ultimate",
      tagline: "Hassle free design",
      price: "$599",
      was: "$2995",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "6 pages custom WordPress website",
        "1 design concept",
        "7 stock images",
        "Mobile responsive website",
        "Content integration",
        "Cross browser compatible",
        "Secure admin tools for easy updates",
        "Website optimisation for speed",
        "Contact form integration",
        "No contract: cancel anytime",
        "Dedicated account manager",
        "24/7 chat support",
        "Turn around 5 business days",
      ],
    },
    {
      icon: "Rocket",
      tint: "rose",
      name: "Startup",
      tagline: "Hassle free design",
      price: "$799",
      was: "$3995",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "8 pages custom WordPress website",
        "1 design concept",
        "5 stock images",
        "WordPress CMS backend",
        "Mobile responsive website",
        "Content integration",
        "Cross browser compatible",
        "Dedicated account manager",
        "24/7 chat support",
        "Turn around 5 business days",
      ],
    },
    {
      icon: "Building2",
      tint: "blue",
      name: "Business Plus",
      tagline: "Hassle free design",
      price: "$899",
      was: "$4495",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "10 pages custom WordPress website",
        "1 design concept",
        "8 stock images",
        "WordPress CMS backend",
        "SEO friendly website",
        "Content integration",
        "Mobile responsive website",
        "Dedicated account manager",
        "24/7 chat support",
        "Turn around 7 business days",
      ],
    },
    {
      icon: "Briefcase",
      tint: "emerald",
      name: "Enterprise",
      tagline: "Hassle free design",
      price: "$1099",
      was: "$5495",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "12 pages custom WordPress website",
        "1 design concept",
        "8 stock images",
        "WordPress CMS backend",
        "SEO friendly website",
        "Google Analytics integration",
        "Email automation integration",
        "Domain & hosting",
        "FREE CMS integration",
        "Turn around 7 business days",
      ],
    },
    {
      icon: "Crown",
      tint: "orange",
      name: "Enterprise Plus",
      tagline: "Hassle free design",
      price: "$1599",
      was: "$7995",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "Unlimited custom WordPress website",
        "2 design concepts",
        "12 stock images",
        "WordPress CMS backend",
        "SEO friendly website",
        "Google Analytics integration",
        "Email automation integration",
        "Domain & hosting",
        "Dedicated account manager",
        "Turn around 7 business days",
      ],
    },
  ],
};

/**
 * The order modal behind each package's "Order now". Everything about the
 * chosen plan is read off that plan, so the summary and the prefilled details
 * can never describe a different package than the one that was clicked.
 */
export const orderForm = {
  eyebrow: "Selected package",
  fields: {
    name: { label: "Full name", placeholder: "Your full name" },
    email: { label: "Email", placeholder: "you@example.com" },
    phone: { label: "Phone number", placeholder: "+44 \u2026" },
    details: { label: "Package details" },
  },
  submit: "Let\u2019s get started",
  aside: {
    title: "You\u2019re one step from getting started.",
    body: "Send your details and we\u2019ll confirm the package, the timeline and what happens next.",
    points: ["No obligation", "Same-day reply", "100% money back guarantee"],
  },
  sent: {
    title: "Order received.",
    body: "We will confirm your package and next steps within 1 business hour.",
  },
};

export const testimonials = {
  eyebrow: "CLIENTS LOVE US",
  title: "What Our Clients",
  titleGradient: "Say",
  rating: "4.9",
  reviewCount: "120+ Reviews on Google",
  items: [
    {
      quote:
        "Appoint Digital transformed our online presence completely. Their team is professional, responsive and truly understands business needs.",
      name: "Jessica Lee",
      role: "Founder, TechHive",
    },
    {
      quote:
        "Their attention to detail and development quality is outstanding. We've seen a huge increase in leads within the first month.",
      name: "Michael Thompson",
      role: "CEO, MedCare",
    },
    {
      quote:
        "From start to finish, the experience was amazing. Highly recommend Appoint Digital for any business.",
      name: "Sarah Martinez",
      role: "Marketing Director, Shopify",
    },
  ],
};

export const blog = {
  eyebrow: "INSIGHTS & NEWS",
  title: "Latest From Our",
  titleGradient: "Blog",
  subtitle: "Ideas, tips and trends from our team.",
  cta: { label: "View All Articles", href: "/blog" },
  posts: [
    {
      day: "06",
      month: "May",
      title: "10 Website Design Trends That Will Dominate 2026",
      tag: "Design",
      readTime: "5 min read",
      slug: "website-design-trends-2026",
      cover: "/images/blog/website-design-trends-2026.jpg",
    },
    {
      day: "09",
      month: "May",
      title: "How AI Is Changing The Future Of eCommerce",
      tag: "Development",
      readTime: "6 min read",
      slug: "ai-future-of-ecommerce",
      cover: "/images/blog/ai-future-of-ecommerce.jpg",
    },
    {
      day: "03",
      month: "May",
      title: "Why Businesses Need Custom Software To Scale Faster",
      tag: "Technology",
      readTime: "4 min read",
      slug: "custom-software-to-scale",
      cover: "/images/blog/custom-software-to-scale.jpg",
    },
    {
      day: "30",
      month: "May",
      title: "SEO Strategies That Actually Generate Customers",
      tag: "Marketing",
      readTime: "7 min read",
      slug: "seo-strategies-that-convert",
      cover: "/images/blog/seo-strategies-that-convert.jpg",
    },
  ],
};

export const ctaBanner = {
  title: "Ready To Build Something Exceptional?",
  body: "Share your idea with us and we'll turn it into a digital product that grows your business.",
  submit: "Request Consultation",
  assurances: ["Free Consultation", "No Obligations", "Quick Response", "100% Confidential"],
};

export const footer = {
  blurb:
    "We design, develop and deliver digital solutions that help businesses grow faster, go further and achieve more.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Logo Design & Branding", href: "/services/branding" },
        { label: "Website Design", href: "/services/website-design" },
        { label: "eCommerce Development", href: "/services/ecommerce" },
        { label: "Mobile App Development", href: "/services/mobile-apps" },
        { label: "Custom Software Development", href: "/services/software" },
        { label: "Digital Marketing", href: "/services/marketing" },
      ],
    },
    {
      title: "Packages",
      links: [
        { label: "Logo Design Packages", href: "/packages/logo" },
        { label: "Website Packages", href: "/packages/website" },
        { label: "eCommerce Packages", href: "/packages/ecommerce" },
        { label: "Mobile App Packages", href: "/packages/mobile" },
        { label: "Software Packages", href: "/packages/software" },
        { label: "Marketing Packages", href: "/packages/marketing" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Work", href: "/our-work" },
        { label: "Reviews", href: "/reviews" },
        { label: "Services", href: "/services" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "/help" },
        { label: "FAQs", href: "/faqs" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Sitemap", href: "/sitemap" },
      ],
    },
  ],
  newsletter: {
    title: "Stay Updated",
    body: "Get the latest updates and insights delivered to your inbox.",
    placeholder: "Enter your email",
  },
  socials: [
    { label: "Facebook", icon: "Facebook", href: "#" },
    { label: "LinkedIn", icon: "Linkedin", href: "#" },
    { label: "X", icon: "Twitter", href: "#" },
    { label: "Instagram", icon: "Instagram", href: "#" },
    { label: "YouTube", icon: "Youtube", href: "#" },
  ],
  regions: ["UK", "USA", "Ireland"],
  phone: "+44 20 3633 3784",
  email: "info@appointdigital.com",
  copyright: "© 2026 Appoint Digital. All Rights Reserved.",
};
