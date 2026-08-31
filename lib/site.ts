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
  toggle: ["Monthly", "One-Time"],
  footnote: "Need something custom? We'll build a solution tailored to your business.",
  footnoteCta: { label: "Request Custom Quote", href: "/contact" },
  plans: [
    {
      icon: "PenTool",
      tint: "orange",
      name: "Logo Design",
      price: "$199",
      note: "Starting From",
      features: ["3 Concepts", "Unlimited Revisions", "Brand Files", "Social Media Kit"],
      popular: false,
    },
    {
      icon: "MonitorSmartphone",
      tint: "blue",
      name: "Website Design",
      price: "$999",
      note: "Starting From",
      features: ["Up To 5 Pages", "Responsive Design", "SEO Setup", "Speed Optimisation"],
      popular: false,
    },
    {
      icon: "ShoppingCart",
      tint: "emerald",
      name: "eCommerce Store",
      price: "$1,999",
      note: "Starting From",
      features: ["Up To 20 Products", "Payment Gateway", "Customer Dashboard", "Mobile Optimisation"],
      popular: true,
    },
    {
      icon: "Smartphone",
      tint: "rose",
      name: "Mobile App",
      price: "$4,999",
      note: "Starting From",
      features: ["UI/UX Design", "iOS + Android", "API Integration", "Testing & Deployment"],
      popular: false,
    },
    {
      icon: "Code2",
      tint: "purple",
      name: "Custom Software",
      price: "$5,999",
      note: "Starting From",
      features: ["Custom Features", "Database Architecture", "Security & Backup", "Maintenance & Support"],
      popular: false,
    },
  ],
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
        { label: "Blog", href: "/blog" },
        { label: "Careers", href: "/careers" },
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
  phone: "+44 20 1234 5678",
  copyright: "© 2026 Appoint Digital. All Rights Reserved.",
};
