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
      { label: "SEO", href: "/services/seo", icon: "Search" },
      { label: "PPC Management", href: "/services/ppc", icon: "MousePointerClick" },
      { label: "Social Media Marketing", href: "/services/smm", icon: "Share2" },
    ],
  },
  // No `children`: everything the dropdown listed is a section of /pricing
  // itself, so the panel only ever asked for a second click to reach the page
  // the label already goes to. Both menus draw a plain link when a nav item
  // has no children, so removing them is all this takes.
  {
    label: "Pricing",
    href: "/pricing",
    icon: "Package",
    children: [
      { label: "All packages", href: "/pricing", icon: "Package" },
      { label: "Website Design", href: "/services/website-design/pricing", icon: "MonitorSmartphone" },
      { label: "eCommerce Development", href: "/services/ecommerce/pricing", icon: "ShoppingBag" },
      { label: "Logo & Branding", href: "/services/branding/pricing", icon: "PenTool" },
      { label: "Mobile Apps", href: "/services/mobile-apps/pricing", icon: "Smartphone" },
      { label: "Custom Software", href: "/services/software/pricing", icon: "Braces" },
      { label: "SEO", href: "/services/seo/pricing", icon: "Search" },
      { label: "PPC Management", href: "/services/ppc/pricing", icon: "MousePointerClick" },
      { label: "Social Media Marketing", href: "/services/smm/pricing", icon: "Share2" },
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
  primaryCta: { label: "Talk to our experts", href: "/contact" },
  /*
   * No href: this one drops the visitor straight into the quote form in the
   * third hero column and puts the cursor in the first field. On a phone that
   * form is three screens below the button, so "get started" would otherwise
   * ask them to go and find it.
   */
  secondaryCta: { label: "Let\u2019s get started", target: "#quote" },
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
    "SEO",
    "PPC Management",
    "Social Media Marketing",
  ],
  budgets: [
    "Under £1,000",
    "£1,000 – £5,000",
    "£5,000 – £10,000",
    "£10,000 – £25,000",
    "£25,000+",
  ],
  submit: "Get my free quote",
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
      body: "Creating memorable brands that connect and leave a lasting impact.",
      image: "/images/brand-hero.png",
      points: ["Logo Design", "Brand Guidelines", "Visual Identity", "Marketing Assets"],
    },
    {
      icon: "MonitorSmartphone",
      tint: "blue",
      title: "Website Design & Development",
      href: "/services/website-design",
      body: "Beautiful, responsive websites built for performance and conversions.",
      image: "/images/web-hero.png",
      points: ["Corporate Websites", "Landing Pages", "WordPress", "Custom Development"],
    },
    {
      icon: "ShoppingCart",
      tint: "emerald",
      title: "eCommerce Development",
      href: "/services/ecommerce",
      body: "Powerful online stores designed to sell more and scale seamlessly.",
      image: "/images/ecom-hero.png",
      points: ["Shopify Stores", "WooCommerce", "Custom eCommerce", "Payment Integration"],
    },
    {
      icon: "Smartphone",
      tint: "rose",
      title: "Mobile Application Development",
      href: "/services/mobile-apps",
      body: "Custom mobile apps that deliver seamless experiences.",
      image: "/images/mobile-hero.png",
      points: ["iOS Applications", "Android Applications", "UI/UX Design", "App Maintenance"],
    },
    {
      icon: "Code2",
      tint: "purple",
      title: "Custom Software Development",
      href: "/services/software",
      body: "Tailored software solutions to automate processes and drive efficiency.",
      image: "/images/software-hero.png",
      points: ["SaaS Platforms", "CRM Systems", "Automation", "Business Solutions"],
    },
    {
      icon: "Megaphone",
      tint: "pink",
      title: "Search Engine Optimisation",
      href: "/services/seo",
      body: "Data-driven marketing strategies that grow your brand online.",
      image: "/images/marketing-hero.png",
      points: ["SEO Optimization", "PPC Advertising", "Social Media", "Lead Generation"],
    },
    {
      icon: "MousePointerClick",
      tint: "blue",
      title: "PPC Management",
      href: "/services/ppc",
      body: "Paid campaigns managed against what a customer actually costs you.",
      image: "/images/marketing-hero.png",
      points: ["Google Ads", "Shopping & Feeds", "Paid Social", "Landing Pages"],
    },
    {
      icon: "Share2",
      tint: "pink",
      title: "Social Media Marketing",
      href: "/services/smm",
      body: "Content, community and paid social run as one team.",
      image: "/images/marketing-hero.png",
      points: ["Content Creation", "Community Management", "Paid Social", "Influencers"],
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
  footnoteCta: { label: "Request a custom quote", href: "/contact" },
  // Repeated under every card rather than stored per plan — the terms are the
  // same for all three, and duplicating them in the data invites drift.
  rushNote: "*Rush delivery = £500",
  chat: { label: "Live chat", href: "https://wa.me/442036333784" },
  phone: "+44 20 3633 3784",
  orderCta: "Order now",
  detailsCta: { label: "View details", href: "/pricing" },
  plans: [
    {
      icon: "PenTool",
      tint: "orange",
      name: "Beginner",
      tagline: "Hassle free design",
      price: "£175",
      was: "£875",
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
      price: "£299",
      was: "£1495",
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
      price: "£449",
      was: "£2245",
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
      tagline: "Smart design solution",
      price: "£599",
      was: "£2995",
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
      tagline: "Business design solutions",
      price: "£799",
      was: "£3995",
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
      tagline: "Ideal design solutions",
      price: "£899",
      was: "£4495",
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
      tagline: "Perfect design solution",
      price: "£1099",
      was: "£5495",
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
      tagline: "Complete design solution",
      price: "£1599",
      was: "£7995",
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

/**
 * Home-page blog section headings. The posts themselves live in lib/blog.ts —
 * the article routes need their bodies, and a second copy of the cards here
 * would let the home page drift away from the blog it links to.
 */
export const blog = {
  eyebrow: "INSIGHTS & NEWS",
  title: "Latest From Our",
  titleGradient: "Blog",
  subtitle: "Ideas, tips and trends from our team.",
  cta: { label: "View All Articles", href: "/blog" },
};

export const ctaBanner = {
  title: "Ready To Build Something Exceptional?",
  body: "Share your idea with us and we'll turn it into a digital product that grows your business.",
  submit: "Request consultation",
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
        { label: "SEO", href: "/services/seo" },
        { label: "PPC Management", href: "/services/ppc" },
        { label: "Social Media Marketing", href: "/services/smm" },
      ],
    },
    {
      title: "Pricing",
      links: [
        { label: "All Packages", href: "/pricing" },
        { label: "Website Packages", href: "/pricing#promotional-websites" },
        { label: "eCommerce Packages", href: "/pricing#ecommerce-websites" },
        { label: "Add-ons", href: "/pricing#add-ons" },
        { label: "Website Design pricing", href: "/services/website-design/pricing" },
        { label: "SEO pricing", href: "/services/seo/pricing" },
        { label: "PPC pricing", href: "/services/ppc/pricing" },
        { label: "Social media pricing", href: "/services/smm/pricing" },
        { label: "Book a consultation", href: "/contact#book" },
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

/**
 * Ecommerce store packages. Kept beside the website packages rather than
 * folded into them: /pricing lists the two families as separate sections, and
 * the home page only ever shows the website side.
 */
export const ecommercePricing = {
  eyebrow: "ECOMMERCE PACKAGES",
  title: "Online stores built to",
  titleGradient: "sell",
  body: "Inventory, payments and order management out of the box — every store ships mobile-first with a CMS your team can actually run.",
  plans: [
    {
      icon: "ShoppingBag",
      tint: "blue",
      name: "Budget",
      tagline: "Hassle free store",
      price: "£699",
      was: "£3495",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "Customised store design",
        "Up to 50 products",
        "Content management system (CMS)",
        "Mini shopping cart integration",
        "Payment module integration",
        "Easy product search",
        "Dedicated designer & developer",
        "Unlimited revisions",
        "100% satisfaction guarantee",
        "100% unique design guarantee",
        "100% money back guarantee",
      ],
    },
    {
      icon: "Store",
      tint: "violet",
      name: "Best Seller",
      tagline: "Hassle free store",
      price: "£1099",
      was: "£5495",
      discount: "80% off!",
      badge: "Most chosen",
      popular: true,
      features: [
        "Customised store design",
        "Up to 250 products",
        "Content management system (CMS)",
        "Full shopping cart integration",
        "Payment module integration",
        "Easy product search",
        "Product reviews",
        "5 promotional banners",
        "Security protocol",
        "Dedicated designer & developer",
        "Unlimited revisions",
      ],
    },
    {
      icon: "Gem",
      tint: "purple",
      name: "The Ultimate",
      tagline: "Smart store solution",
      price: "£2999",
      was: "£14995",
      discount: "80% off!",
      badge: null,
      popular: false,
      features: [
        "Customised store design",
        "Unlimited products & categories",
        "Unlimited logo design concepts",
        "Product detail page design",
        "Unique banner slider",
        "Featured products showcase",
        "Full shopping cart integration",
        "Product rating & reviews",
        "Mobile responsive",
        "Payment gateway integration",
        "Multi-currency support",
        "Customer log-in area",
        "Social media plugins",
        "100% ownership rights",
      ],
    },
  ],
};

/**
 * One card shape for both package families, so `PackageGrid` and `OrderModal`
 * render either without a second copy of the markup. Derived from the data
 * rather than hand-written, so adding a field to a plan can't leave the type
 * behind.
 */
export type Plan =
  | (typeof pricing.plans)[number]
  | (typeof ecommercePricing.plans)[number];

/** Copy for /pricing — the two package families plus what sits around them. */
export const pricingPage = {
  eyebrow: "PACKAGES & PRICING",
  title: "Affordable designs for brands of",
  titleGradient: "every size.",
  body: "Promotional websites and ecommerce stores with clear scope, fixed prices and 80% off — no toggles, no small print, no surprises at the end.",
  terms: [
    { icon: "Wallet", title: "50% upfront", body: "Balance due on completion, never before." },
    { icon: "HeartHandshake", title: "Satisfaction guarantee", body: "Love it, or we will make it right." },
    { icon: "CalendarCheck", title: "On-time delivery", body: "Clear timelines, no guesswork." },
  ],
  website: {
    eyebrow: "PROMOTIONAL WEBSITES",
    title: "Pick a package that's easy on your",
    titleGradient: "wallet",
    body: "Eight website packages, from a single landing page to an unlimited custom build. Every one includes a dedicated account manager and a money back guarantee.",
  },
  addOns: {
    eyebrow: "ADD-ONS",
    title: "Bolt anything on when you",
    titleGradient: "need it",
    body: "Add these to any package above, at any point — before you start or long after launch.",
    items: [
      { icon: "Search", tint: "violet", name: "SEO boost", price: "From £499", body: "On-page foundations, titles and structure so people can find you." },
      { icon: "PenLine", tint: "blue", name: "Copywriting", price: "From £299", body: "Clear page copy and CTAs that match your offer and your voice." },
      { icon: "Wrench", tint: "emerald", name: "Maintenance", price: "From £99/mo", body: "Updates, backups and a steady hand on the site after launch." },
      { icon: "Palette", tint: "orange", name: "Logo design", price: "From £399", body: "A mark and the basics that sit cleanly on your new site." },
    ],
  },
};

/**
 * The booking calendar embedded on /thank-you and the contact page.
 *
 * Swap `url` for your own Calendly event link — everything else on the page
 * reads from here, so the one edit covers every embed on the site.
 */
export const calendly = {
  url: "https://calendly.com/appointdigital/30min",
  eyebrow: "BOOK A TIME",
  title: "Skip the wait —",
  titleGradient: "pick a slot now.",
  body: "Choose a 30-minute consultation that suits you and it lands in both diaries straight away. No forms, no phone tag.",
  fallback: "Trouble loading the calendar? Open it in a new tab.",
};

/** The "Request a call back" dialog opened from the floating rail. */
export const callbackForm = {
  eyebrow: "Free call back",
  title: "Request a call back",
  subtitle: "Leave a number and a time that suits — a strategist calls you, usually within the hour.",
  times: ["As soon as possible", "Morning (9am – 12pm)", "Afternoon (12pm – 5pm)", "Evening (5pm – 8pm)"],
  fields: {
    name: { label: "Full name", placeholder: "Your full name" },
    phone: { label: "Phone number", placeholder: "+44 …" },
    time: { label: "Best time to call" },
    message: { label: "What is it about?", placeholder: "A new website, a store, a quote — a line is plenty" },
  },
  submit: "Call me back",
  aside: {
    title: "A real strategist, not a call centre.",
    body: "Tell us when you are free and we will ring you then — no queue, no script, no hard sell.",
    points: ["No obligation", "Same-day call back", "UK, USA & Ireland"],
  },
};

/** Copy for /thank-you, keyed by the `from` the submitting form passes. */
export const thankYou = {
  eyebrow: "THANK YOU",
  fallback: {
    title: "Thanks — your request is in.",
    body: "A strategist will read it and get back to you within 1 business hour.",
  },
  variants: {
    quote: {
      title: "Thanks — your quote request is in.",
      body: "We are pricing it up now and will come back to you within 1 business hour.",
    },
    contact: {
      title: "Thanks — your message is in.",
      body: "A strategist, not a call centre, will reply within 1 business hour.",
    },
    order: {
      title: "Order received. Nice choice.",
      body: "We will confirm your package, the timeline and what happens next within 1 business hour.",
    },
    meeting: {
      title: "Meeting requested.",
      body: "We will email you a couple of times that work — or save yourself the wait and pick one below.",
    },
    callback: {
      title: "Call back booked.",
      body: "We will ring the number you gave us at the time you asked for.",
    },
    newsletter: {
      title: "You're on the list.",
      body: "Web design, ecommerce and studio news — in your inbox, and never more than we would want to receive ourselves.",
    },
  },
  next: [
    { icon: "MailCheck", title: "Check your inbox", body: "A confirmation is on its way. If it is not there in ten minutes, check spam." },
    { icon: "UserRoundCheck", title: "We read it properly", body: "A strategist reviews your brief — no auto-responder, no ticket queue." },
    { icon: "PhoneCall", title: "We come back to you", body: "Within 1 business hour, with questions, a price or a time to talk." },
  ],
  cta: { label: "Back to the home page", href: "/" },
};
