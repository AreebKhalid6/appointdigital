/**
 * Copy for every page beyond the home page. `lib/site.ts` stays the source of
 * truth for the home page and the shared chrome (nav, footer); this file holds
 * the inner pages so neither grows unreadable.
 *
 * `icon` names throughout resolve through components/ui/Icon.tsx.
 */

import { ecommercePricing, pricing } from "./site";

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export const contactDetails = {
  phone: "+44 20 3633 3784",
  phoneHref: "tel:+442036333784",
  phoneLabel: "Toll free",
  email: "info@appointdigital.com",
  // The floating rail and the mobile call button read these, so the number
  // only has to be corrected in one place.
  whatsappHref: "https://wa.me/442036333784",
  // There is no chat widget on the site, so this used to be a dead "#chat"
  // anchor that swallowed the click. WhatsApp is the live chat channel that
  // actually exists.
  liveChatHref: "https://wa.me/442036333784",
  // Each office carries its own numbers: the switchboard differs by country,
  // and a visitor in California should not be asked to dial London.
  offices: [
    {
      city: "Dublin, Ireland",
      label: "Headquarters",
      lines: [
        "Office 12 A, Plato Business Park",
        "Damastown Road, Damastown Industrial Park",
        "Dublin 15, Ireland",
        "D15 PA4C",
      ],
      flag: "\u{1F1EE}\u{1F1EA}",
      phones: [
        { label: "Landline", value: "+353 (1) 264-8504", href: "tel:+35312648504" },
        { label: "Cell & WhatsApp", value: "+353 (87) 211-0291", href: "tel:+353872110291" },
      ],
    },
    {
      city: "Croydon, England",
      label: "UK office",
      lines: [
        "Office 31 Southbridge House",
        "Southbridge Place",
        "Croydon, England",
        "CR0 4HA",
      ],
      flag: "\u{1F1EC}\u{1F1E7}",
      phones: [{ label: "Phone", value: "+44 20 3633 3784", href: "tel:+442036333784" }],
    },
    {
      city: "Menlo Park, United States",
      label: "US office",
      lines: [
        "255 Constitution Drive",
        "Menlo Park, CA, United States",
        "94025",
      ],
      flag: "\u{1F1FA}\u{1F1F8}",
      phones: [
        { label: "Phone", value: "+1 (620) 383-9514", href: "tel:+16203839514" },
        { label: "Phone", value: "+1 (650) 447-2271", href: "tel:+16504472271" },
      ],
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
      image: "/images/portfolio/contractortask-hero.webp",
      body: "Full marketing site with a CMS-driven admin panel so teams can manage jobs, content and operations in one place.",
      tags: ["CMS", "Admin panel", "Web app"],
    },
    {
      name: "Social Space Bar",
      industry: "Creative",
      href: "https://socialspacebar.com/",
      image: "/images/portfolio/socialspacebar-hero.webp",
      body: "High-energy agency experience with lead capture, service storytelling and conversion-focused CTAs across every major platform.",
      tags: ["Marketing site", "Lead gen", "Responsive"],
    },
    {
      name: "SEF Hospitality",
      industry: "Cleaning",
      href: "https://sefhospitality.com/",
      image: "/images/portfolio/sefhospitality-hero.webp",
      body: "Book, track and pay for residential and commercial cleaning with verified pros, live job status and secure in-app payments.",
      tags: ["Marketplace", "Booking", "Mobile first"],
    },
    {
      name: "Leasehold Admin Services",
      industry: "Real Estate",
      href: "https://leasehold-admin-services.vercel.app/",
      image: "/images/portfolio/leaseholdadmin-hero.webp",
      body: "Admin-focused web product for leasehold services — structured workflows, clear information architecture and a professional B2B surface.",
      tags: ["Admin portal", "B2B", "CMS"],
    },
    {
      name: "Deenova Enterprises",
      industry: "Manufacturing",
      href: "https://deenova-enterprises.vercel.app/",
      image: "/images/portfolio/deenova-hero.webp",
      body: "Premium B2B manufacturing site for ladies' footwear and handbags — collections, private-label process and quote-driven enquiry flows.",
      tags: ["B2B", "Private label", "Catalogue"],
    },
    {
      name: "Erodio",
      industry: "Health & Wellness",
      href: "https://erodio.app/",
      image: "/images/portfolio/erodio-hero.webp",
      body: "A private audio platform with a bold editorial landing page, clear product positioning and focused conversion paths.",
      tags: ["Product site", "Membership", "Responsive"],
    },
    {
      name: "C4 Plus Drainage",
      industry: "Construction",
      href: "https://c4plusdrainage.co.uk/",
      image: "/images/portfolio/c4plusdrainage-hero.webp",
      body: "Coming-soon experience for a specialist drainage company, built around a clear service promise and strong first impression.",
      tags: ["Coming soon", "Services", "Lead gen"],
    },
    {
      name: "Impact Aminos",
      industry: "Health & Wellness",
      href: "https://impactaminos.us/",
      image: "/images/portfolio/impactaminos-hero.webp",
      body: "Research-compound storefront with product-led messaging, trust signals and a focused path from discovery to purchase.",
      tags: ["Ecommerce", "Product", "Responsive"],
    },
    {
      name: "24DOC",
      industry: "Healthcare",
      href: "https://24doc.ie/",
      image: "/images/portfolio/24doc-hero.webp",
      body: "Medical clinic website designed to make services, locations and online booking easy to find on every device.",
      tags: ["Healthcare", "Booking", "Mobile first"],
    },
    {
      name: "Walk-In GP Clinics",
      industry: "Healthcare",
      href: "https://walkingp.ie/",
      image: "/images/portfolio/walkingp-hero.webp",
      body: "Multi-location healthcare experience with appointment-led navigation and clear access to clinic information.",
      tags: ["Healthcare", "Locations", "Booking"],
    },
    {
      name: "The Memory Booth",
      industry: "Entertainment",
      href: "https://thememorybooth.us/",
      image: "/images/portfolio/thememorybooth-hero.webp",
      body: "Event-experience site built to showcase immersive photo booth offerings and turn interest into a booking enquiry.",
      tags: ["Events", "Gallery", "Lead gen"],
    },
    {
      name: "Tip Top Designs",
      industry: "Creative",
      href: "https://tiptopdesigns.net/",
      image: "/images/portfolio/tiptopdesigns-hero.webp",
      body: "Creative studio website using a confident visual opening to introduce services and guide visitors into the work.",
      tags: ["Creative", "Portfolio", "Responsive"],
    },
    {
      name: "Flexitelco",
      industry: "Consultancy",
      href: "https://flexitelco.com/",
      image: "/images/portfolio/flexitelco-hero.webp",
      body: "Professional management-solutions site that turns a broad offering into a clear, credible business proposition.",
      tags: ["B2B", "Services", "Lead gen"],
    },
    {
      name: "Renee L. Brown",
      industry: "Consultancy",
      href: "https://reneelbrown.com/",
      image: "/images/portfolio/reneelbrown-hero.webp",
      body: "Personal brand website with an outcome-focused hero and a polished path toward expertise, services and contact.",
      tags: ["Personal brand", "Consultancy", "Responsive"],
    },
    {
      name: "Beyond Innovative Labs",
      industry: "Health & Wellness",
      href: "https://beyondinnovativelabs.com/",
      image: "/images/portfolio/beyondinnovativelabs-hero.webp",
      body: "Research-compounds website balancing scientific credibility, product discovery and a direct ecommerce journey.",
      tags: ["Ecommerce", "Research", "Product"],
    },
    {
      name: "Reborn Resilient",
      industry: "Health & Wellness",
      href: "https://rebornresilient.com/",
      image: "/images/portfolio/rebornresilient-hero.webp",
      body: "Wellness brand experience centred on a strong message, approachable storytelling and an invitation to take action.",
      tags: ["Wellness", "Brand site", "Responsive"],
    },
    {
      name: "Shiki-Omaha",
      industry: "Food & Hospitality",
      href: "https://shikiomaha.com/",
      image: "/images/portfolio/shikiomaha-hero.webp",
      body: "Restaurant website that brings the dining experience forward while making menus, location and reservations accessible.",
      tags: ["Restaurant", "Menu", "Bookings"],
    },
    {
      name: "Foxy Sushi",
      industry: "Food & Hospitality",
      href: "https://foxysushi.com/",
      image: "/images/portfolio/foxysushi-hero.webp",
      body: "High-impact restaurant presence combining appetite-led imagery with practical information for local diners.",
      tags: ["Restaurant", "Local business", "Responsive"],
    },
    {
      name: "Titanium Prime",
      industry: "Health & Wellness",
      href: "https://titaniumprime.vercel.app/",
      image: "/images/portfolio/titaniumprime-hero.webp",
      body: "Premium product experience with a distinctive visual identity and a crisp route from brand story to product detail.",
      tags: ["Product site", "Branding", "Responsive"],
    },
    {
      name: "Eco Professionals",
      industry: "Cleaning",
      href: "https://ecoprofessionals.co.uk/",
      image: "/images/portfolio/ecoprofessionals-hero.webp",
      body: "Cleaning-services website built around a clear promise, accessible service information and enquiry-focused calls to action.",
      tags: ["Services", "Local business", "Lead gen"],
    },
    {
      name: "Hire VA",
      industry: "Consultancy",
      href: "https://hire-va.com/",
      image: "/images/portfolio/hire-va-hero.webp",
      body: "Virtual assistant service platform with a direct value proposition and a clear route for businesses ready to delegate.",
      tags: ["B2B", "Services", "Lead gen"],
    },
    {
      name: "Resume Writers Pro",
      industry: "Education & Careers",
      href: "https://resumewriterspro.com/",
      image: "/images/portfolio/resumewriterspro-hero.webp",
      body: "Career-services website designed to turn expertise and proof into a straightforward path toward a writing enquiry.",
      tags: ["Services", "Lead gen", "Responsive"],
    },
    {
      name: "iPolymer Elemental",
      industry: "Manufacturing",
      href: "https://ipolymerelemental.com/",
      image: "/images/portfolio/ipolymerelemental-hero.webp",
      body: "Specialist materials website presenting technical capability with a clean, authoritative first impression.",
      tags: ["B2B", "Manufacturing", "Responsive"],
    },
    {
      name: "FixedNow Group",
      industry: "Property Services",
      href: "https://fixednowgroup.com/",
      image: "/images/portfolio/fixednowgroup-hero.webp",
      body: "Property-care services site with practical navigation, clear service framing and a strong local conversion path.",
      tags: ["Property", "Services", "Lead gen"],
    },
    {
      name: "ITRIS Software License",
      industry: "Technology",
      href: "https://itrissoftwarelicense.com/",
      image: "/images/portfolio/itrissoftwarelicense-hero.webp",
      body: "Software platform site that leads with product clarity and helps technical buyers understand the value quickly.",
      tags: ["SaaS", "B2B", "Product"],
    },
    {
      name: "Al Ahly Soccer Academy SoCal",
      industry: "Sports & Coaching",
      href: "https://www.alahlysocceracademysocal.com/",
      image: "/images/portfolio/alahlysocceracademy-hero.webp",
      body: "Youth academy website that leads with the club's identity and sends parents straight into programmes and registration.",
      tags: ["Sports", "Registration", "Responsive"],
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
  industriesHeading: {
    eyebrow: "INDUSTRIES WE SERVE",
    title: "Built for the sectors we",
    titleGradient: "know well",
    body: "A decade in these markets means we start with the patterns that already convert there, rather than discovering them on your budget.",
  },
  industries: [
    { icon: "ShoppingCart", tint: "violet", label: "Ecommerce", body: "Storefronts, checkouts and catalogues built to shift stock." },
    { icon: "Stethoscope", tint: "blue", label: "Healthcare", body: "Clinic sites and patient portals that clear compliance." },
    { icon: "Cloud", tint: "purple", label: "SaaS", body: "Marketing sites and dashboards for subscription products." },
    { icon: "Building2", tint: "emerald", label: "Real estate", body: "Listings, lettings and admin portals for property teams." },
    { icon: "UtensilsCrossed", tint: "orange", label: "Hospitality", body: "Bookings, menus and events that fill the diary." },
    { icon: "GraduationCap", tint: "rose", label: "Education", body: "Course catalogues, enrolment and student portals." },
    { icon: "HeartHandshake", tint: "pink", label: "Non-profit", body: "Donation flows and campaign sites that raise more." },
    { icon: "Landmark", tint: "blue", label: "Fintech", body: "Trust-first products where security is the design brief." },
  ],
  processHeading: {
    eyebrow: "HOW A PROJECT RUNS",
    title: "From first brief to",
    titleGradient: "launch",
    body: "Five stages, each with something you can see and sign off. You always know what is happening and what comes next.",
  },
  process: [
    { n: "01", title: "Discover", body: "We learn the brand, the audience and the competitors so the brief is clear before a pixel moves." },
    { n: "02", title: "Strategy", body: "Sitemap, content plan and conversion goals are settled first, so the design has a job to do." },
    { n: "03", title: "Design", body: "Layouts, type and imagery crafted to feel premium at every screen size, phone included." },
    { n: "04", title: "Develop", body: "A clean build with forms, CMS and integrations, tested across browsers and real devices." },
    { n: "05", title: "Launch & support", body: "Go live with a full handover, then stay close for updates, training and the first weeks of traffic." },
  ],
  quotesHeading: {
    eyebrow: "CLIENT VOICES",
    title: "What the people who commissioned this work",
    titleGradient: "say",
    body: "Verified feedback from the businesses behind the projects above.",
  },
};

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

export const reviewsPage = {
  eyebrow: "REVIEWS",
  title: "Look what our customers",
  titleGradient: "say about us",
  body: "Verified feedback from US businesses who built websites, stores, apps and campaigns with Appoint Digital.",
  summary: {
    verdict: "Excellent",
    score: "4.8",
    outOf: "5",
    count: "13 verified reviews",
  },
  // Percentages are the real split of `items` below — ten fives and three
  // fours. Keep them in step if a review is added or removed, or the bars
  // start describing a page that isn't there.
  breakdown: [
    { stars: 5, percent: 77 },
    { stars: 4, percent: 23 },
    { stars: 3, percent: 0 },
    { stars: 2, percent: 0 },
    { stars: 1, percent: 0 },
  ],
  items: [
    {
      name: "Dana Whitfield",
      city: "Austin, TX",
      date: "August 18, 2026",
      stars: 5,
      title: "Live two weeks early",
      body: "We had a trade show deadline and everyone we spoke to said it was tight. Appoint Digital had the site live two weeks before it, and the booth traffic actually had somewhere to land. Zero drama the whole way through.",
    },
    {
      name: "Marcus Ellery",
      city: "Denver, CO",
      date: "July 29, 2026",
      stars: 5,
      title: "Our store finally makes sense",
      body: "Our old store had products buried four clicks deep. They rebuilt the whole catalogue structure and checkout, and our cart abandonment dropped by roughly a third in the first two months. Worth every dollar.",
    },
    {
      name: "Priya Raman",
      city: "Seattle, WA",
      date: "July 6, 2026",
      stars: 4,
      title: "Great build, I'd budget more time",
      body: "The design work was genuinely excellent and the developers caught things our last agency never did. I'd only say give yourself more time on content than you think you need — that was on us, not them, but it stretched the timeline.",
    },
    {
      name: "Trevor Nolan",
      city: "Nashville, TN",
      date: "June 15, 2026",
      stars: 5,
      title: "They got the brand immediately",
      body: "Logo, color system, the whole identity. I came in with a vague idea and three bad references and they turned it into something I'm proud to put on a truck. The brand guide alone has saved us a dozen arguments.",
    },
    {
      name: "Alicia Moreno",
      city: "Miami, FL",
      date: "May 22, 2026",
      stars: 5,
      title: "Bilingual store, no headaches",
      body: "We needed English and Spanish running side by side with the same inventory, which two other shops told us would be a nightmare. It wasn't. Everything syncs, and my team updates it themselves without calling anyone.",
    },
    {
      name: "Grant Feldman",
      city: "Chicago, IL",
      date: "April 30, 2026",
      stars: 4,
      title: "Strong work across a time difference",
      body: "Quality of the build was high and the project manager was sharp. The time zone means you occasionally wait overnight for an answer, but they set expectations about that up front and always came back when they said they would.",
    },
    {
      name: "Simone Okafor",
      city: "Atlanta, GA",
      date: "April 2, 2026",
      stars: 5,
      title: "App shipped on scope",
      body: "iOS and Android, booking and payments, delivered on the milestones we agreed in month one. No surprise change orders, which is not what I've come to expect from app projects. The QA before launch was thorough.",
    },
    {
      name: "Ryan Kessler",
      city: "Boston, MA",
      date: "March 11, 2026",
      stars: 5,
      title: "Traffic up, and it converts",
      body: "They rebuilt the site with the SEO baked in rather than bolted on afterward. Six months later organic sessions have roughly doubled and — more importantly — the leads coming through are the right kind.",
    },
    {
      name: "Hannah Voss",
      city: "Portland, OR",
      date: "February 19, 2026",
      stars: 5,
      title: "A redesign that respected our brand",
      body: "I was nervous about handing a fifteen-year-old brand to someone new. They kept everything that was working, fixed the parts that were dated, and the long-time customers barely noticed a change other than that it's faster.",
    },
    {
      name: "Diego Salinas",
      city: "San Diego, CA",
      date: "January 27, 2026",
      stars: 4,
      title: "Honest team, solid result",
      body: "There was a delay when our product photos came back unusable and we had to reshoot. They flagged it early rather than quietly building around it, which I appreciated. Final site looks sharp and loads fast on phones.",
    },
    {
      name: "Kelsey Brandt",
      city: "Minneapolis, MN",
      date: "December 9, 2025",
      stars: 5,
      title: "Donations up in the first quarter",
      body: "We're a small nonprofit and I was worried we'd be the least interesting client on their list. Never felt that way once. The new donation flow lifted recurring gifts noticeably in our first quarter on it.",
    },
    {
      name: "Anthony Ricci",
      city: "Phoenix, AZ",
      date: "November 4, 2025",
      stars: 5,
      title: "Replaced three spreadsheets",
      body: "They built us a scheduling and dispatch tool that replaced three spreadsheets and a group text. My crew leads picked it up in an afternoon. That is the highest praise I know how to give a piece of software.",
    },
    {
      name: "Nadia Petrov",
      city: "New York, NY",
      date: "September 30, 2025",
      stars: 5,
      title: "Site and explainer video together",
      body: "Having the website and the explainer video handled by one team meant they actually matched — same voice, same look. We stopped losing people on the homepage within about a week of it going up.",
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
      "SEO",
      "PPC management",
      "Social media marketing",
      "Something else",
    ],
    regions: ["United Kingdom", "Ireland", "United States", "Europe", "Rest of world"],
    contactMethods: ["Email", "Phone", "WhatsApp"],
    consent: "Sign me up for updates about web design, ecommerce and studio news.",
    submit: "Send enquiry",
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
      href: contactDetails.whatsappHref,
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
    slug: "seo",
    name: "Search Engine Optimisation",
    eyebrow: "SEO",
    title: "Traffic that converts,",
    titleGradient: "not traffic that flatters.",
    body: "SEO, paid campaigns and content aimed at enquiries and revenue rather than a vanity chart.",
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

// ---------------------------------------------------------------------------
// Services page
//
// Transcribed from image/services.png. The page is its own dark composition
// rather than the shared light PageHero/card treatment, so its copy lives here
// instead of being derived from `servicePages` — those drive the six detail
// pages, which carry the longer sales copy.
// ---------------------------------------------------------------------------

export const servicesShowcase = {
  hero: {
    eyebrow: "OUR SERVICES",
    titleLine1: "Digital Solutions",
    titleLead: "That",
    titleGradient: "Drive Real Results",
    body: "We offer a full suite of digital services to help your brand stand out, scale up, and stay ahead.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
  },

  whatWeDo: {
    title: "What We",
    accent: "Do",
    body: "From strategy to execution, we provide end-to-end digital services to grow your business online.",
  },

  // `slug` routes each card at the matching detail page; `accent` keys the
  // colour map in components/ui/Icon.tsx.
  cards: [
    {
      slug: "branding",
      icon: "Pencil",
      accent: "violet",
      name: "Brand Identity & Logo Design",
      body: "Creating memorable brands that connect and leave a lasting impact.",
      points: ["Logo Design", "Brand Guidelines", "Visual Identity", "Marketing Assets"],
    },
    {
      slug: "website-design",
      icon: "SquareCode",
      accent: "blue",
      name: "Website Design & Development",
      body: "Beautiful, responsive websites built for performance and conversions.",
      points: ["Corporate Websites", "Landing Pages", "WordPress Development", "Custom Development"],
    },
    {
      slug: "ecommerce",
      icon: "ShoppingCart",
      accent: "emerald",
      name: "eCommerce Development",
      body: "Powerful online stores designed to sell more and scale seamlessly.",
      points: ["Shopify Stores", "WooCommerce", "Custom eCommerce", "Payment Integration"],
    },
    {
      slug: "mobile-apps",
      icon: "Smartphone",
      accent: "orange",
      name: "Mobile Application Development",
      body: "Custom mobile apps that deliver seamless experiences.",
      points: ["iOS Applications", "Android Applications", "UI/UX Design", "App Maintenance"],
    },
    {
      slug: "software",
      icon: "Code2",
      accent: "purple",
      name: "Custom Software Development",
      body: "Tailored software solutions to automate processes and drive efficiency.",
      points: ["SaaS Platforms", "CRM Systems", "Automation", "Business Solutions"],
    },
    {
      slug: "seo",
      icon: "Megaphone",
      accent: "magenta",
      name: "Search Engine Optimisation",
      body: "Data-driven marketing strategies that grow your brand online.",
      points: ["SEO Optimization", "PPC Advertising", "Social Media Marketing", "Lead Generation"],
    },
    {
      slug: "ppc",
      icon: "MousePointerClick",
      accent: "blue",
      name: "PPC Management",
      body: "Paid campaigns judged on one number — what a customer costs you.",
      points: ["Google Ads", "Shopping & Feeds", "Paid Social", "Landing Pages"],
    },
    {
      slug: "smm",
      icon: "Share2",
      accent: "magenta",
      name: "Social Media Marketing",
      body: "Content, community and paid social run as one team.",
      points: ["Content Creation", "Community Management", "Paid Social", "Influencers"],
    },
  ],

  howWeWork: {
    title: "How We",
    accent: "Work",
    body: "A simple, transparent process that turns ideas into powerful digital solutions.",
  },

  steps: [
    { n: "01", icon: "MessageSquareText", accent: "violet", title: "Discover", body: "We understand your business, goals, and challenges." },
    { n: "02", icon: "FileText", accent: "blue", title: "Plan", body: "We strategize and create a custom roadmap." },
    { n: "03", icon: "PenTool", accent: "emerald", title: "Design", body: "We design engaging, user-centric experiences." },
    { n: "04", icon: "Code2", accent: "orange", title: "Develop", body: "We build with clean code and latest technologies." },
    { n: "05", icon: "Rocket", accent: "purple", title: "Launch & Grow", body: "We launch, optimize, and scale your success." },
  ],

  stats: [
    { icon: "Rocket", value: "250+", label: "Projects Completed" },
    { icon: "Users", value: "150+", label: "Happy Clients" },
    { icon: "Award", value: "5+", label: "Years of Experience" },
    { icon: "Smile", value: "99%", label: "Client Satisfaction" },
  ],

  cta: {
    lead: "Have a",
    accent: "Project",
    trail: "in Mind?",
    body: "Let's discuss your idea and create something extraordinary together.",
    button: { label: "Get Free Consultation", href: "/contact" },
  },
};

// ---------------------------------------------------------------------------
// Client quotes
//
// One pool, because these are the words real clients gave us — the service
// pages pick from it rather than each carrying invented testimonials of its
// own. Pages that were designed with their own quotes (digital marketing)
// keep those instead.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Package boilerplate
//
// The terms are identical on every service's cards, so they live once here and
// each service spreads them beside its own three plans.
// ---------------------------------------------------------------------------

export const packageTerms = {
  rushNote: "*Rush delivery = £500",
  chat: { label: "Live chat", href: contactDetails.whatsappHref },
  phone: "+44 20 3633 3784",
  orderCta: "Order now",
  footnote: "Need a custom quote?",
  footnoteCta: { label: "Talk to the team", href: "/contact" },
};

export const clientReviews = [
  {
    quote:
      "Without ripping my budget and keeping my deadline's urgency in focus, Appoint Digital provided me with a stunning website live and running within just a week. It was an effortless task working with this team of experts who know how to work. Highly recommended services with excellent customer care staff.",
    name: "John Atak",
    role: "Head of Marketing",
  },
  {
    quote:
      "I just launched my website 3 months ago which was designed and developed by Appoint Digital and it has been a smooth sailing ever since. The team is ever helpful and supportive whenever I hit them up for any guidance or updates. Plus, my website is also highly user friendly. No regrets at all!",
    name: "Mia Green",
    role: "Deputy Sales Manager",
  },
  {
    quote:
      "Right from the beginning to the very end, my experience with Appoint Digital was incredible. Their team is highly helpful and patient with my gazillion questions. They really listen to you and give you what YOU WANT. The technical expertise they have is astounding. I was thoroughly pleased with my final website.",
    name: "Simone Steiner",
    role: "Business Director",
  },
  {
    quote:
      "Extremely pleased with my decision to work with Appoint Digital. I needed my website on an urgent basis and they respected my deadline without compromising on quality. Their team is extremely experienced. I needed very detailed pages with my services and call to action being flawless and they exceeded my expectations.",
    name: "Bobby Downsey",
    role: "Business Owner",
  },
  {
    quote:
      "I got my website made by Appoint Digital a little over a month ago and have not faced any issue so far. The work seems to be fool proof and everything is exceptionally well organised on the website. I would recommend them to everyone who wants a pocket friendly option with a trustworthy team.",
    name: "Thomas Fletcher",
    role: "Sales Manager",
  },
  {
    quote:
      "I had a logo designed by another professional. The logo was generally my design but wasn't functional. Appoint Digital took the logo and revamped it making it much better in design and gave me the tools to use it how I need.",
    name: "Latricia B. Robinson",
    role: "Product Manager",
  },
];

// ---------------------------------------------------------------------------
// Website design & development
//
// Transcribed from image/web develpme t.png. Like the services page this is
// its own dark composition rather than the shared light service-detail
// template, so its copy lives here.
// ---------------------------------------------------------------------------

export const webDesignPage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Website Design &",
    titleGradient: "Development",
    body: "We design and develop stunning, high-performing websites that are responsive, user-friendly, and built to convert.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: ["Modern Designs", "Mobile Responsive", "SEO Friendly", "Lightning Fast"],
  },

  offer: {
    title: "What",
    accent: "We Offer",
    body: "End-to-end website solutions tailored to your business goals.",
    cards: [
      {
        icon: "PenTool",
        accent: "violet",
        title: "Custom Website Design",
        body: "Unique, modern, and user-centric designs that reflect your brand and engage your audience.",
      },
      {
        icon: "SquareCode",
        accent: "blue",
        title: "Website Development",
        body: "Clean, scalable, and secure code that ensures high performance and flexibility.",
      },
      {
        icon: "MonitorSmartphone",
        accent: "emerald",
        title: "Responsive Design",
        body: "Pixel-perfect websites that work seamlessly on all devices and screen sizes.",
      },
      {
        icon: "Gauge",
        accent: "orange",
        title: "Performance Optimization",
        body: "Lightning-fast websites optimized for speed, SEO and user experience.",
      },
      {
        icon: "Search",
        accent: "purple",
        title: "SEO Friendly Structure",
        body: "Built with SEO best practices to help your website rank higher and get noticed.",
      },
      {
        icon: "ShieldCheck",
        accent: "violet",
        title: "Maintenance & Support",
        body: "Ongoing support and maintenance to keep your website secure and up-to-date.",
      },
    ],
  },

  process: {
    heading: {
      title: "Our",
      accent: "Process",
      body: "A simple and transparent process to bring your vision to life.",
    },
    steps: [
      { n: "01", icon: "MessageSquareText", accent: "violet", title: "Discover", body: "We understand your business, goals, and requirements." },
      { n: "02", icon: "FileText", accent: "blue", title: "Plan", body: "We strategize and create a custom roadmap." },
      { n: "03", icon: "PenTool", accent: "emerald", title: "Design", body: "We design wireframes and stunning visuals." },
      { n: "04", icon: "Code2", accent: "orange", title: "Develop", body: "We build with clean code and modern technologies." },
      { n: "05", icon: "Rocket", accent: "purple", title: "Launch", body: "We test, deploy, and launch your website." },
    ],
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "We combine creativity, technology, and strategy to deliver websites that drive real business results.",
    points: [
      "10+ Years of Experience",
      "100% Client Satisfaction",
      "On-Time Delivery",
      "Transparent Communication",
      "Money-Back Guarantee",
    ],
    stats: [
      { value: "250+", label: "Websites Delivered" },
      { value: "150+", label: "Happy Clients" },
      { value: "99%", label: "Client Satisfaction" },
      { value: "5+", label: "Years of Experience" },
    ],
  },

  tech: {
    title: "Technologies",
    accent: "We Use",
    body: "We use the latest technologies to build powerful and future-ready websites.",
    // `logo` keys resolve through components/ui/TechLogos.tsx; `tint` is the
    // brand colour the pill borrows on hover. Grouped front-end → back-end →
    // data → CMS and commerce → tooling, so the rail reads as a stack rather
    // than a pile of badges.
    items: [
      { logo: "html5", label: "HTML5", tint: "#e34f26" },
      { logo: "css3", label: "CSS3", tint: "#2965f1" },
      { logo: "javascript", label: "JavaScript", tint: "#f7df1e" },
      { logo: "typescript", label: "TypeScript", tint: "#3178c6" },
      { logo: "react", label: "React", tint: "#61dafb" },
      { logo: "nextjs", label: "Next.js", tint: "#ffffff" },
      { logo: "vue", label: "Vue.js", tint: "#41b883" },
      { logo: "tailwind", label: "Tailwind CSS", tint: "#38bdf8" },
      { logo: "nodejs", label: "Node.js", tint: "#5fa04e" },
      { logo: "express", label: "Express", tint: "#94a3b8" },
      { logo: "php", label: "PHP", tint: "#8892bf" },
      { logo: "laravel", label: "Laravel", tint: "#ff2d20" },
      { logo: "mongodb", label: "MongoDB", tint: "#4faa41" },
      { logo: "mysql", label: "MySQL", tint: "#00758f" },
      { logo: "postgres", label: "PostgreSQL", tint: "#336791" },
      { logo: "graphql", label: "GraphQL", tint: "#e10098" },
      { logo: "wordpress", label: "WordPress", tint: "#21759b" },
      { logo: "shopify", label: "Shopify", tint: "#95bf47" },
      { logo: "woocommerce", label: "WooCommerce", tint: "#7f54b3" },
      { logo: "figma", label: "Figma", tint: "#a259ff" },
    ],
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your business",
    body: "Same packages, clear scope. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing#promotional-websites" },
    plans: [
      {
        icon: "LayoutTemplate",
        tint: "blue",
        name: "Budget",
        tagline: "Hassle free website",
        price: "£699",
        was: "£875",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Customized design",
          "Up to 5 pages",
          "Content management system (CMS)",
          "Mobile responsive layout",
          "Contact form integration",
          "Basic SEO setup",
          "Dedicated designer & developer",
          "Unlimited revisions",
          "100% satisfaction guarantee",
          "100% unique design guarantee",
          "100% money back guarantee",
        ],
      },
      {
        icon: "MonitorSmartphone",
        tint: "violet",
        name: "Best Seller",
        tagline: "Complete business website",
        price: "£1099",
        was: "£1375",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "Customized design",
          "Up to 15 pages",
          "Content management system (CMS)",
          "Blog & news module",
          "Contact & enquiry forms",
          "Advanced on-page SEO",
          "Speed & Core Web Vitals tuning",
          "5 promotional banners",
          "Security protocol",
          "Dedicated designer & developer",
          "Unlimited revisions",
        ],
      },
      {
        icon: "Rocket",
        tint: "purple",
        name: "The Ultimate",
        tagline: "Smart website solution",
        price: "£2999",
        was: "£3749",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Customized design",
          "Unlimited pages",
          "Unlimited design concepts",
          "Dedicated designer & developer",
          "Unlimited revisions",
          "Custom landing page design",
          "Unique banner slider",
          "Featured services showcase",
          "Blog & news module",
          "Advanced contact & booking forms",
          "Mobile responsive",
          "Third-party API integration",
          "Multi language support",
          "Customer log-in area",
          "Social media plugins",
          "Complete W3C certified markup",
          "Speed & Core Web Vitals tuning",
          "100% ownership rights",
        ],
      },
    ],
  },

  reviews: {
    title: "What our website",
    accent: "clients say",
    body: "Six of the people whose sites we designed, built and launched.",
    items: clientReviews,
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before a build starts.",
    viewAll: { label: "View all FAQs", href: "/contact" },
    items: [
      {
        q: "How long does a website build take?",
        a: "Most sites launch in about 2 to 6 weeks depending on page count, content readiness and integrations. Brochure sites sit at the shorter end; builds with custom functionality need longer. You get a stage-by-stage timeline before we start.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Often, yes. We audit what you have first — structure, content, traffic and speed — then tell you honestly whether a redesign on the current platform or a rebuild gives you better value.",
      },
      {
        q: "Will my website be mobile friendly?",
        a: "Every build is responsive from 320px to ultrawide and tested on real devices, not just a browser resize. Mobile is usually the majority of your traffic, so it is designed first rather than adapted afterwards.",
      },
      {
        q: "Which platforms do you build on?",
        a: "WordPress for content-led sites your team will run day to day, and Next.js or React where the site needs custom functionality or maximum speed. We recommend the platform after we understand the brief, not before.",
      },
      {
        q: "Do packages include hosting and a domain?",
        a: "Hosting and domains are billed separately so you own them outright and are never locked to us. We will set both up for you, recommend a host that suits the build, and hand over every credential.",
      },
      {
        q: "What happens after launch?",
        a: "You get training on the CMS, documentation and a dedicated account manager. Content changes are yours to make for free through the CMS; new features are quoted separately, and optional care plans cover updates, backups and monitoring.",
      },
    ],
  },

  cta: {
    lead: "Ready to Build Your",
    accent: "Dream Website?",
    trail: "",
    body: "Let's turn your ideas into a powerful digital experience.",
    button: { label: "Get Free Consultation", href: "/contact" },
  },
};

// ---------------------------------------------------------------------------
// eCommerce development
//
// Transcribed from image/epage.png. Its three renders (image/e1–e3.png) ship
// as public/images/ecom-hero, ecom-store and ecom-cta.
// ---------------------------------------------------------------------------

export const ecommercePage = {
  hero: {
    eyebrow: "ECOMMERCE DEVELOPMENT",
    titleLine1: "Build Your",
    titleGradient: "Online Store",
    titleLine3: "for Greater Growth.",
    body: "We create high-performance eCommerce websites and apps that are secure, scalable, and designed to deliver seamless shopping experiences and higher conversions.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: [
      { icon: "ShieldCheck", label: "Secure", sub: "Transactions" },
      { icon: "TrendingUp", label: "High", sub: "Conversions" },
      { icon: "Expand", label: "Scalable", sub: "for Growth" },
      { icon: "Headset", label: "24/7", sub: "Support" },
    ],
  },

  offer: {
    title: "What",
    accent: "We Offer",
    body: "End-to-end eCommerce solutions to help you sell, scale and succeed online.",
    cards: [
      {
        icon: "ShoppingCart",
        accent: "violet",
        title: "Custom Ecommerce Websites",
        body: "Tailored online stores that match your brand and business goals.",
      },
      {
        icon: "Smartphone",
        accent: "blue",
        title: "Mobile Commerce Apps",
        body: "Feature-rich shopping apps for iOS & Android platforms.",
      },
      {
        icon: "Store",
        accent: "emerald",
        title: "Shopify Development",
        body: "Powerful Shopify stores with custom themes and integrations.",
      },
      {
        icon: "ShoppingBag",
        accent: "purple",
        title: "WooCommerce Development",
        body: "Flexible and scalable WordPress eCommerce solutions.",
      },
      {
        icon: "CreditCard",
        accent: "orange",
        title: "Payment Gateway Integration",
        body: "Secure and seamless payment solutions for global reach.",
      },
      {
        icon: "ChartNoAxesCombined",
        accent: "magenta",
        title: "Ongoing Support & Maintenance",
        body: "Keep your store updated, secure and performing at its best.",
      },
    ],
  },

  process: {
    heading: {
      title: "Our",
      accent: "Process",
      body: "A simple and transparent process to turn your eCommerce idea into a successful business.",
    },
    steps: [
      { n: "01", icon: "Lightbulb", accent: "violet", title: "Discover", body: "We understand your goals, target audience and business needs." },
      { n: "02", icon: "PenTool", accent: "violet", title: "Plan & Design", body: "We create a strategy, wireframes and stunning UI/UX designs." },
      { n: "03", icon: "Code2", accent: "violet", title: "Develop", body: "We build your store with clean code and robust features." },
      { n: "04", icon: "ClipboardCheck", accent: "violet", title: "Test", body: "We ensure everything works perfectly across all devices." },
      { n: "05", icon: "Rocket", accent: "violet", title: "Launch & Grow", body: "We deploy your store and help you scale with ongoing support." },
    ],
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "We combine technology, creativity and eCommerce expertise to build online stores that sell.",
    points: [
      "User-Centric & Conversion-Focused Design",
      "Secure & Scalable Architecture",
      "Expert Team with eCommerce Experience",
      "On-Time Delivery & Ongoing Support",
    ],
    stats: [
      { value: "120+", label: "Ecommerce Projects" },
      { value: "99%", label: "Client Satisfaction" },
      { value: "5+", label: "Years of Experience" },
    ],
  },

  tech: {
    title: "Technologies",
    accent: "We Use",
    body: "We work with the best tools and platforms to build powerful and scalable eCommerce solutions.",
    items: [
      { logo: "shopify", label: "Shopify", tint: "#95bf47" },
      { logo: "woocommerce", label: "WooCommerce", tint: "#7f54b3" },
      { logo: "wordpress", label: "WordPress", tint: "#21759b" },
      { logo: "react", label: "React", tint: "#61dafb" },
      { logo: "nextjs", label: "Next.js", tint: "#ffffff" },
      { logo: "nodejs", label: "Node.js", tint: "#5fa04e" },
      { logo: "mongodb", label: "MongoDB", tint: "#4faa41" },
    ],
  },

  reviews: {
    title: "What our store",
    accent: "owners say",
    body: "A few of the businesses now selling through what we built.",
    items: clientReviews.slice(2, 5),
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your store",
    body: "Same packages, clear scope. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "ShoppingCart",
        tint: "blue",
        name: "Budget",
        tagline: "Hassle free store",
        price: "£699",
        was: "£875",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Customized design",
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
        was: "£1375",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "Customized design",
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
        icon: "Crown",
        tint: "purple",
        name: "The Ultimate",
        tagline: "Smart store solution",
        price: "£2999",
        was: "£3749",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Customized design",
          "Unlimited products",
          "Unlimited categories",
          "Unlimited logo design concepts",
          "Dedicated designer & developer",
          "Unlimited revisions",
          "Ecommerce store design",
          "Product detail page design",
          "Unique banner slider",
          "Featured products showcase",
          "Full shopping cart integration",
          "Product rating & reviews",
          "Mobile responsive",
          "Payment gateway integration",
          "Multi currency support",
          "Customer log-in area",
          "Social media plugins",
          "100% ownership rights",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things store owners ask before a build starts.",
    viewAll: { label: "View all FAQs", href: "/contact" },
    items: [
      {
        q: "How long does an ecommerce build take?",
        a: "Most first stores launch in about 3 to 6 weeks depending on catalogue size, content readiness and integrations. Larger catalogues and custom checkout flows need more time, and you get a stage-by-stage timeline before we start.",
      },
      {
        q: "Can you migrate my existing store?",
        a: "Yes. We move products, customers, orders and URLs across, and set up redirects so the rankings you already have follow you rather than starting again.",
      },
      {
        q: "Will my store be mobile friendly?",
        a: "Every build is responsive and tested on real devices. Most stores take the majority of their traffic — and an increasing share of their checkout — on a phone, so mobile is designed first.",
      },
      {
        q: "Which platforms do you build on?",
        a: "Shopify where you want to run it yourself with minimal overhead, WooCommerce where you already live in WordPress, and a custom build where the catalogue or checkout does something off the shelf cannot.",
      },
      {
        q: "Do packages include payment gateways?",
        a: "Payment module integration is included. Gateway accounts (Stripe, PayPal, Klarna and the rest) are opened in your name so the money lands with you directly and you own the relationship.",
      },
      {
        q: "What happens after launch?",
        a: "You get training on the admin, documentation and a dedicated account manager. Adding products and content is yours to do for free; new features are quoted separately, and care plans cover updates, backups and monitoring.",
      },
    ],
  },

  cta: {
    eyebrow: "READY TO LAUNCH YOUR ONLINE STORE?",
    title: "Let's Build Your eCommerce",
    titleLine2: "Store Together.",
    body: "Get a custom, high-performing eCommerce solution that turns visitors into loyal customers.",
    button: { label: "Get Started Today", href: "/contact" },
    assurances: [
      { icon: "PhoneCall", label: "Free Consultation" },
      { icon: "Compass", label: "Custom Strategy" },
      { icon: "ShieldCheck", label: "100% Confidential" },
    ],
  },
};

// ---------------------------------------------------------------------------
// Brand identity & logo design
//
// Transcribed from image/brandinng.png. Its three renders (image/b1–b3.png)
// ship as public/images/brand-hero, brand-stationery and brand-cta.
// ---------------------------------------------------------------------------

export const brandingPage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Brand Identity &",
    titleGradient: "Logo Design",
    body: "We craft unique brand identities and timeless logos that connect, communicate, and leave a lasting impression.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: ["Creative & Unique", "Strategic Approach", "Timeless Design", "100% Original"],
  },

  offer: {
    title: "What",
    accent: "We Offer",
    body: "Complete brand identity solutions that define your business and set you apart.",
    cards: [
      {
        icon: "PenTool",
        accent: "violet",
        title: "Logo Design",
        body: "Unique, memorable, and versatile logos that represent your brand perfectly.",
      },
      {
        icon: "Pencil",
        accent: "blue",
        title: "Brand Identity",
        body: "Full brand identity design that includes colors, fonts, and visual elements.",
      },
      {
        icon: "FileText",
        accent: "purple",
        title: "Brand Guidelines",
        body: "Comprehensive brand guidelines to ensure consistency across all platforms.",
      },
      {
        icon: "CreditCard",
        accent: "blue",
        title: "Business Stationery",
        body: "Professional business cards, letterheads, envelopes, and other stationery designs.",
      },
      {
        icon: "Images",
        accent: "magenta",
        title: "Brand Assets",
        body: "Social media kits, icons, patterns, and other brand assets for digital presence.",
      },
    ],
  },

  process: {
    heading: {
      title: "Our",
      accent: "Process",
      body: "A collaborative approach to bring your brand vision to life.",
    },
    steps: [
      { n: "01", icon: "MessageSquareText", accent: "violet", title: "Discover", body: "We learn about your business, goals, audience, and competitors." },
      { n: "02", icon: "FileText", accent: "blue", title: "Research", body: "We analyze and research to find the perfect brand direction." },
      { n: "03", icon: "PenTool", accent: "emerald", title: "Design", body: "We create unique concepts and refined designs that represent your brand." },
      { n: "04", icon: "Star", accent: "orange", title: "Refine", body: "We collaborate and refine the design until it's perfect for your brand." },
      { n: "05", icon: "Send", accent: "purple", title: "Deliver", body: "We deliver all final files and guidelines for consistent brand use." },
    ],
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    points: [
      "Creative and experienced design team",
      "Strategic and research-driven approach",
      "100% custom and original designs",
      "Unlimited revisions until you're satisfied",
      "Fast turnaround and on-time delivery",
      "Dedicated support and long-term partnership",
    ],
    stats: [
      { icon: "Award", value: "250+", label: "Brands Designed" },
      { icon: "Smile", value: "99%", label: "Client Satisfaction" },
      { icon: "CalendarDays", value: "5+", label: "Years of Experience" },
      { icon: "ShieldCheck", value: "100%", label: "Original Designs" },
    ],
  },

  tech: {
    title: "Tools",
    accent: "We Design With",
    body: "The industry-standard kit we use to draw, refine and hand over every identity.",
    items: [
      { logo: "figma", label: "Figma", tint: "#a259ff" },
      { logo: "illustrator", label: "Illustrator", tint: "#ff9a00" },
      { logo: "photoshop", label: "Photoshop", tint: "#31a8ff" },
      { logo: "indesign", label: "InDesign", tint: "#ff3366" },
      { logo: "aftereffects", label: "After Effects", tint: "#9999ff" },
      { logo: "canva", label: "Canva", tint: "#00c4cc" },
    ],
  },

  reviews: {
    title: "What our branding",
    accent: "clients say",
    body: "A few of the businesses whose identity we shaped.",
    items: clientReviews.slice(0, 3),
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your brand",
    body: "Same packages, clear scope. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "PenTool",
        tint: "violet",
        name: "Basic",
        tagline: "Hassle free design",
        price: "£29",
        was: "£36",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "2 logo design concepts",
          "3 revisions",
          "1 dedicated designer",
          "Free colour options",
          "Free grayscale format",
          "24–48 hour turnaround",
          "All file formats (PNG, JPG)",
          "100% ownership rights",
          "100% money back guarantee",
        ],
      },
      {
        icon: "Pencil",
        tint: "blue",
        name: "Startup",
        tagline: "Smart design solution",
        price: "£69",
        was: "£86",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "5 logo design concepts",
          "Unlimited revisions",
          "2 dedicated designers",
          "Free colour options",
          "Free grayscale format",
          "Free icon",
          "24–48 hour turnaround",
          "All file formats (AI, PSD, EPS, PNG, JPG, PDF)",
          "100% ownership rights",
          "100% money back guarantee",
        ],
      },
      {
        icon: "Sparkles",
        tint: "purple",
        name: "Professional",
        tagline: "Cutting-edge design",
        price: "£119",
        was: "£149",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "8 logo design concepts",
          "Unlimited revisions",
          "3 dedicated designers",
          "Free stationery design (business card, letterhead, envelope)",
          "Free icon",
          "Free colour options",
          "Free grayscale format",
          "24–48 hour turnaround",
          "£50 off your website order",
          "All file formats (AI, PSD, EPS, PNG, JPG, PDF)",
          "100% ownership rights",
          "100% money back guarantee",
        ],
      },
      {
        icon: "Palette",
        tint: "emerald",
        name: "Business",
        tagline: "Ideal design solutions",
        price: "£199",
        was: "£249",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Unlimited logo design concepts",
          "Unlimited revisions",
          "4 dedicated designers",
          "Free stationery design (business card, letterhead, folder, envelopes)",
          "Social media designs",
          "Free colour options",
          "Free grayscale format",
          "Free icon",
          "24–48 hour turnaround",
          "£50 off your website order",
          "All file formats (AI, PSD, EPS, PNG, JPG, PDF)",
          "100% ownership rights",
          "100% money back guarantee",
        ],
      },
      {
        icon: "Layers",
        tint: "orange",
        name: "Business Plus",
        tagline: "Perfect design solution",
        price: "£299",
        was: "£375",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Unlimited logo design concepts",
          "Unlimited revisions",
          "6 dedicated designers",
          "Free stationery design (business card, letterhead, folder, envelopes)",
          "Free corporate brochure (2 pages)",
          "Social media designs",
          "Free colour options",
          "Free grayscale format",
          "24–48 hour turnaround",
          "£50 off your website order",
          "All file formats (AI, PSD, EPS, PNG, JPG, PDF)",
          "100% ownership rights",
          "100% money back guarantee",
        ],
      },
      {
        icon: "Crown",
        tint: "rose",
        name: "Enterprise",
        tagline: "Complete design solution",
        price: "£499",
        was: "£625",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Unlimited logo design concepts",
          "Unlimited revisions",
          "3 dedicated design teams",
          "Free stationery design (business card, letterhead, envelope, compliment slip)",
          "Complete brochure (4 pages)",
          "Flyer or brochure design",
          "3-page custom website design",
          "Social media designs",
          "Free email signature",
          "Free favicon",
          "Dedicated account manager",
          "Free colour options",
          "Free grayscale format",
          "24–48 hour turnaround",
          "All file formats (AI, PSD, EPS, PNG, JPG, PDF)",
          "100% ownership rights",
        ],
      },
      {
        icon: "Gem",
        tint: "pink",
        name: "Brand Exclusive",
        tagline: "Complete branding solution",
        price: "£1499",
        was: "£1875",
        discount: "20% off!",
        badge: "All-in-one",
        popular: false,
        features: [
          "Unlimited logo design concepts",
          "Unlimited revisions",
          "Dedicated brand design team",
          "Complete stationery suite",
          "Custom website design & build",
          "Banner and display designs",
          "Social media designs and templates",
          "Corporate brochure",
          "Free email signature and favicon",
          "Dedicated account manager",
          "Priority turnaround",
          "All file formats (AI, PSD, EPS, PNG, JPG, PDF)",
          "100% ownership rights",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before a brand project starts.",
    viewAll: { label: "View all FAQs", href: "/contact" },
    items: [
      {
        q: "How long does a brand identity take?",
        a: "First logo concepts land within 3 to 5 business days. A logo on its own usually completes inside a week; a full identity with guidelines and stationery runs two to three weeks depending on how many rounds of feedback you need.",
      },
      {
        q: "Do I own the logo outright?",
        a: "Yes. On final payment we transfer 100% ownership rights along with the working source files, so you are never locked into us for future changes.",
      },
      {
        q: "What file formats will I receive?",
        a: "Vector originals (AI, EPS, SVG, PDF) plus raster exports (PNG with transparency, JPG) in colour, mono and reversed versions — everything a printer or another agency would ask for.",
      },
      {
        q: "How many revisions do I get?",
        a: "Unlimited, on every package. We keep refining the chosen direction until you are happy rather than counting rounds.",
      },
      {
        q: "Can you refresh our existing logo instead?",
        a: "Often the better call. We audit what you have, tell you honestly whether a refresh or a rebuild serves you better, and price accordingly.",
      },
      {
        q: "What are brand guidelines for?",
        a: "They are the rules that keep your brand consistent once other people start using it — logo spacing, colour values, type, imagery and the things not to do. Anyone you hire later works from that document.",
      },
    ],
  },

  cta: {
    lead: "Ready to Build Your",
    accent: "Brand Identity?",
    trail: "",
    body: "Let's create a powerful brand identity that makes your business unforgettable.",
    button: { label: "Get Free Consultation", href: "/contact" },
  },
};

// ---------------------------------------------------------------------------
// Mobile app development
//
// Transcribed from image/mobile app.png. Its two renders (image/m1–m2.png)
// ship as public/images/mobile-hero and mobile-cta.
// ---------------------------------------------------------------------------

export const mobileAppsPage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Mobile App",
    titleGradient: "Development",
    body: "We build powerful, user-friendly, and scalable mobile apps that bring your ideas to life and drive real business results.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: ["User-Centric Design", "High Performance", "Secure & Scalable", "On-Time Delivery"],
  },

  offer: {
    title: "Comprehensive",
    accent: "Mobile App",
    trail: "Development Services",
    body: "End-to-end mobile app development solutions tailored to your business goals.",
    cards: [
      {
        icon: "Smartphone",
        logo: "apple",
        accent: "violet",
        title: "iOS App Development",
        body: "Native iOS apps built with Swift to deliver exceptional performance and user experience.",
      },
      {
        icon: "Smartphone",
        logo: "android",
        accent: "emerald",
        title: "Android App Development",
        body: "Feature-rich Android apps developed with Kotlin for a wide range of devices and audiences.",
      },
      {
        icon: "Layers",
        logo: "flutter",
        accent: "blue",
        title: "Cross-Platform Apps",
        body: "Build once, deploy everywhere with Flutter for high performance and lower development costs.",
      },
      {
        icon: "Cloud",
        accent: "blue",
        title: "Backend Development",
        body: "Robust, secure, and scalable backend solutions and APIs to power your mobile applications.",
      },
      {
        icon: "SquarePen",
        accent: "purple",
        title: "UI/UX Design",
        body: "Intuitive and engaging designs that enhance user satisfaction and drive engagement.",
      },
      {
        icon: "Settings",
        accent: "magenta",
        title: "App Maintenance",
        body: "Ongoing support and maintenance to keep your app updated, secure, and performing at best.",
      },
    ],
  },

  process: {
    heading: {
      title: "Our",
      accent: "Mobile App Development",
      trail: "Process",
      body: "A proven process to turn your idea into a successful mobile app.",
    },
    steps: [
      { n: "01", icon: "MessageSquareText", accent: "violet", title: "Discover", body: "We understand your idea, business goals, and target audience." },
      { n: "02", icon: "ClipboardList", accent: "blue", title: "Plan & Research", body: "We analyze, research, and create a roadmap for your app development." },
      { n: "03", icon: "SquarePen", accent: "emerald", title: "Design", body: "We craft intuitive UI/UX designs focused on user experience." },
      { n: "04", icon: "Code2", accent: "orange", title: "Develop", body: "Our developers build your app with clean code and best practices." },
      { n: "05", icon: "ClipboardCheck", accent: "purple", title: "Test", body: "We rigorously test for performance, security, and usability." },
      { n: "06", icon: "Rocket", accent: "magenta", title: "Launch & Support", body: "We launch your app and provide continuous support for growth." },
    ],
  },

  tech: {
    title: "Technologies",
    accent: "We Build With",
    body: "Native where it counts, cross-platform where it pays — and a backend that keeps up.",
    items: [
      { logo: "swift", label: "Swift", tint: "#f05138" },
      { logo: "kotlin", label: "Kotlin", tint: "#7f52ff" },
      { logo: "flutter", label: "Flutter", tint: "#47c5fb" },
      { logo: "reactnative", label: "React Native", tint: "#61dafb" },
      { logo: "firebase", label: "Firebase", tint: "#ffa000" },
      { logo: "nodejs", label: "Node.js", tint: "#5fa04e" },
      { logo: "mongodb", label: "MongoDB", tint: "#4faa41" },
      { logo: "figma", label: "Figma", tint: "#a259ff" },
    ],
  },

  reviews: {
    title: "What our app",
    accent: "clients say",
    body: "A few of the teams whose product we shipped.",
    items: clientReviews.slice(1, 4),
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "We ship apps that people keep on their home screen — designed around the job the user opened them to do.",
    points: [
      "Native performance where it matters, cross-platform where it pays",
      "Designed for the store guidelines before review, not after rejection",
      "Offline-first data and graceful failure on a bad connection",
      "Analytics and crash reporting wired in from the first build",
      "Store submission handled for you on both platforms",
      "Post-launch support, updates and OS-version upgrades",
    ],
    stats: [
      { icon: "Smartphone", value: "80+", label: "Apps Shipped" },
      { icon: "Star", value: "4.7", label: "Average Store Rating" },
      { icon: "Rocket", value: "100%", label: "Store Approval Rate" },
      { icon: "Headset", value: "24/7", label: "Post-Launch Support" },
    ],
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your app",
    body: "Same packages, clear scope. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "Smartphone",
        tint: "blue",
        name: "Budget",
        tagline: "A first app, done properly",
        price: "£2499",
        was: "£3125",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Single platform (iOS or Android)",
          "Up to 6 screens",
          "Custom UI/UX design",
          "Cross-platform build with Flutter",
          "Contact and enquiry forms",
          "Push notifications",
          "Analytics integration",
          "App store submission",
          "Dedicated designer & developer",
          "Unlimited revisions",
          "100% money back guarantee",
        ],
      },
      {
        icon: "TabletSmartphone",
        tint: "violet",
        name: "Best Seller",
        tagline: "Both platforms, one build",
        price: "£5999",
        was: "£7499",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "iOS and Android",
          "Up to 15 screens",
          "Custom UI/UX design system",
          "User accounts and authentication",
          "Backend API and database",
          "Push notifications & in-app messaging",
          "Payment or subscription integration",
          "Analytics and crash reporting",
          "Store submission on both platforms",
          "Dedicated designer & developer",
          "Unlimited revisions",
        ],
      },
      {
        icon: "Crown",
        tint: "purple",
        name: "The Ultimate",
        tagline: "A product, not a project",
        price: "£14999",
        was: "£18749",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "iOS, Android and web app",
          "Unlimited screens",
          "Discovery and product strategy phase",
          "Full design system and prototype",
          "Native modules where performance demands it",
          "Scalable backend, API and admin panel",
          "Offline-first data sync",
          "Third-party and hardware integrations",
          "Role-based access and permissions",
          "Automated testing and CI pipeline",
          "Analytics, crash reporting and A/B testing",
          "Store submission and release management",
          "Dedicated product team",
          "Priority turnaround",
          "100% ownership rights",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before an app build starts.",
    viewAll: { label: "View all FAQs", href: "/contact" },
    items: [
      {
        q: "How long does an app take to build?",
        a: "A focused first app runs about 6 to 10 weeks. Apps with accounts, payments and a backend run 3 to 5 months. You get a stage-by-stage timeline before we start, and a working build to try at the end of every stage.",
      },
      {
        q: "Native or cross-platform — which do I need?",
        a: "Cross-platform with Flutter covers most briefs at roughly half the cost of two native builds. We recommend native only where the app leans hard on the camera, sensors, background processing or platform-specific UI.",
      },
      {
        q: "Do you handle App Store and Play Store submission?",
        a: "Yes, on both platforms, including the store listing, screenshots, privacy declarations and the review process. The accounts are opened in your name so you own the listings.",
      },
      {
        q: "Who owns the code?",
        a: "You do. On final payment we hand over the repository, the accounts and every credential. There is no licence to keep paying and nothing that stops another team picking it up.",
      },
      {
        q: "What happens when iOS or Android updates?",
        a: "OS releases break things every year. Care plans cover keeping the app compiling, compliant and on the stores; without one we quote the upgrade when it comes up.",
      },
      {
        q: "Can you take over an existing app?",
        a: "Often, yes. We audit the codebase first and tell you honestly whether continuing it or rebuilding gives you better value — sometimes the answer is not the one that earns us more.",
      },
    ],
  },

  cta: {
    lead: "Ready to Build Your Next",
    accent: "Mobile App?",
    trail: "",
    body: "Let's transform your idea into a powerful mobile app that users love.",
    button: { label: "Get Free Consultation", href: "/contact" },
  },
};

// ---------------------------------------------------------------------------
// Custom software development
//
// Transcribed from image/custom software.png. Its render (image/c1.png) ships
// as public/images/software-hero. This design runs its section headings in
// plain white, so `accent` is deliberately empty throughout.
// ---------------------------------------------------------------------------

export const softwarePage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Custom Software",
    titleGradient: "Development",
    body: "We build powerful, scalable, and secure custom software solutions tailored to your business needs that drive efficiency, innovation, and growth.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: ["Tailored Solutions", "Scalable Architecture", "Secure & Reliable", "High Performance"],
  },

  offer: {
    title: "What We Offer",
    accent: "",
    body: "We deliver end-to-end custom software solutions to help your business thrive.",
    cards: [
      {
        icon: "MonitorCog",
        accent: "violet",
        title: "Custom Software Development",
        body: "High-quality custom software built from scratch to match your unique business requirements.",
      },
      {
        icon: "AppWindow",
        accent: "blue",
        title: "Web Application Development",
        body: "Robust and scalable web applications with modern technologies for exceptional user experiences.",
      },
      {
        icon: "Smartphone",
        accent: "magenta",
        title: "Mobile Application Development",
        body: "Feature-rich mobile apps for iOS and Android that engage users and grow your business.",
      },
      {
        icon: "Settings",
        accent: "blue",
        title: "Enterprise Software Solutions",
        body: "Powerful enterprise-grade solutions to streamline operations and boost productivity.",
      },
      {
        icon: "Cloud",
        accent: "purple",
        title: "Cloud-Based Solutions",
        body: "Secure, reliable, and scalable cloud solutions to support your business anytime, anywhere.",
      },
      {
        icon: "ShieldCheck",
        accent: "blue",
        title: "Third-Party Integration",
        body: "Seamless integration with APIs, payment gateways, CRMs, ERPs, and other third-party systems.",
      },
    ],
  },

  process: {
    heading: {
      title: "Our Development Process",
      accent: "",
      body: "We follow a proven process to deliver successful software solutions.",
    },
    steps: [
      { n: "01", icon: "MessageSquareText", accent: "violet", title: "Discover", body: "We understand your business, goals, and challenges." },
      { n: "02", icon: "ClipboardList", accent: "blue", title: "Plan & Analyze", body: "We analyze requirements and create a detailed project roadmap." },
      { n: "03", icon: "SquarePen", accent: "emerald", title: "Design", body: "We design intuitive UI/UX and system architecture for the best experience." },
      { n: "04", icon: "Code2", accent: "orange", title: "Develop", body: "We build your software using agile methodology and best practices." },
      { n: "05", icon: "ClipboardCheck", accent: "magenta", title: "Test", body: "We perform rigorous testing to ensure quality, security, and performance." },
      { n: "06", icon: "Rocket", accent: "blue", title: "Deploy & Support", body: "We deploy the solution and provide ongoing support and maintenance." },
    ],
  },

  tech: {
    title: "Technologies We Work With",
    accent: "",
    items: [
      { logo: "react", label: "React", tint: "#61dafb" },
      { logo: "nextjs", label: "Next.js", tint: "#ffffff" },
      { logo: "angular", label: "Angular", tint: "#dd0031" },
      { logo: "nodejs", label: "Node.js", tint: "#5fa04e" },
      { logo: "laravel", label: "Laravel", tint: "#ff2d20" },
      { logo: "php", label: "PHP", tint: "#8892bf" },
      { logo: "dotnet", label: ".NET", tint: "#512bd4" },
      { logo: "python", label: "Python", tint: "#3776ab" },
      { logo: "aws", label: "AWS", tint: "#ff9900" },
      { logo: "docker", label: "Docker", tint: "#2496ed" },
    ],
  },

  reviews: {
    title: "What our software",
    accent: "clients say",
    body: "A few of the businesses running on what we built for them.",
    items: clientReviews.slice(3, 6),
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "We build software your team will still be able to change in three years — not a black box only we understand.",
    points: [
      "Discovery before code, so the brief is right before it is expensive",
      "Clean, documented code and a repository you own outright",
      "Security and access control designed in, not bolted on",
      "Built to scale with your data, not just your launch week",
      "Automated tests and a deployment pipeline from day one",
      "Handover, training and ongoing support after go-live",
    ],
    stats: [
      { icon: "Rocket", value: "250+", label: "Projects Delivered" },
      { icon: "Smile", value: "98%", label: "Client Satisfaction" },
      { icon: "Award", value: "10+", label: "Years Experience" },
      { icon: "ShieldCheck", value: "100%", label: "Code Ownership" },
    ],
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your business",
    body: "Same packages, clear scope. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "AppWindow",
        tint: "blue",
        name: "Budget",
        tagline: "One process, automated",
        price: "£2999",
        was: "£3749",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Single web application",
          "Up to 8 screens",
          "User accounts and roles",
          "Database design and setup",
          "Admin panel",
          "Reporting and CSV export",
          "Hosting setup and deployment",
          "Documentation and training",
          "Dedicated developer",
          "Unlimited revisions",
          "100% ownership rights",
        ],
      },
      {
        icon: "Settings",
        tint: "violet",
        name: "Best Seller",
        tagline: "The system your team runs on",
        price: "£7999",
        was: "£9999",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "Multi-module web application",
          "Up to 25 screens",
          "Role-based access and permissions",
          "REST or GraphQL API",
          "Third-party integrations (CRM, payments, ERP)",
          "Dashboards and custom reporting",
          "Automated tests and CI pipeline",
          "Cloud hosting and monitoring",
          "Documentation and team training",
          "Dedicated developer & project manager",
          "Unlimited revisions",
        ],
      },
      {
        icon: "Crown",
        tint: "purple",
        name: "The Ultimate",
        tagline: "Enterprise-grade platform",
        price: "£19999",
        was: "£24999",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Unlimited modules and screens",
          "Discovery, architecture and technical strategy",
          "Web app plus companion mobile app",
          "Single sign-on and enterprise auth",
          "Multi-tenant or multi-region architecture",
          "Full API platform with developer docs",
          "Data migration from legacy systems",
          "Audit logging and compliance reporting",
          "Automated testing and staged releases",
          "Load testing and performance tuning",
          "Disaster recovery and backups",
          "Dedicated product team",
          "Priority SLA support",
          "Documentation and ongoing training",
          "100% ownership rights",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before a software project starts.",
    viewAll: { label: "View all FAQs", href: "/contact" },
    items: [
      {
        q: "How long does custom software take?",
        a: "A focused internal tool runs 6 to 10 weeks. A multi-module platform runs 4 to 8 months. We scope in stages so you see working software early and can change direction before it gets expensive.",
      },
      {
        q: "How do you price a project this open-ended?",
        a: "Discovery comes first and is quoted separately. It produces a specification and a fixed price for the build — so you are not signing a blank cheque, and we are not guessing.",
      },
      {
        q: "Who owns the code and the data?",
        a: "You do, both. On final payment we hand over the repository, the cloud accounts and every credential. Nothing is licensed back to you and nothing stops another team taking it on.",
      },
      {
        q: "Can you integrate with systems we already use?",
        a: "Yes — CRMs, ERPs, payment providers, accounting packages and internal APIs. Where a system has no API we look at database or file-level integration before telling you it cannot be done.",
      },
      {
        q: "What about security and compliance?",
        a: "Role-based access, encryption in transit and at rest, audit logging and dependency scanning are standard. Where you have a specific regime (GDPR, SOC 2, HIPAA) we build to it and document what we did.",
      },
      {
        q: "What happens after launch?",
        a: "Training, documentation and a dedicated account manager. Support plans cover monitoring, patching, backups and a response SLA; new features are quoted separately as you need them.",
      },
    ],
  },

  cta: {
    title: "Ready to Build Your Custom Software?",
    body: "Let's build a solution that's perfect for your business and drives real results.",
    button: { label: "Get Free Consultation", href: "/contact" },
    stats: [
      { icon: "Rocket", value: "250+", label: "Projects Delivered" },
      { icon: "Smile", value: "98%", label: "Client Satisfaction" },
      { icon: "Award", value: "10+", label: "Years Experience" },
      { icon: "Headset", value: "24/7", label: "Support & Maintenance" },
    ],
  },
};

// ---------------------------------------------------------------------------
// Search engine optimisation
//
// Transcribed from image/digital marketing.png. Its render ships as
// public/images/marketing-hero.png.
// ---------------------------------------------------------------------------

export const seoPage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Search Optimisation",
    titleLead: "That Wins",
    titleGradient: "Real Rankings",
    body: "Technical fixes, content and authority building aimed at the searches your buyers actually run — with positions you can track.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: [
      { icon: "Search", label: "Technical & On-Page SEO" },
      { icon: "PenLine", label: "Content Built To Rank" },
      { icon: "ChartNoAxesCombined", label: "Tracked Positions" },
      { icon: "TrendingUp", label: "Organic Traffic Growth" },
    ],
  },

  offer: {
    title: "Our",
    accent: "SEO",
    trail: "Services",
    cards: [
      {
        icon: "Search",
        accent: "violet",
        title: "Search Engine Optimization (SEO)",
        body: "Improve your search rankings and get found by the right audience organically.",
      },
      {
        icon: "MousePointerClick",
        accent: "blue",
        title: "Pay-Per-Click Advertising (PPC)",
        body: "Drive targeted traffic and get instant results with high-converting ad campaigns.",
      },
      {
        icon: "Megaphone",
        accent: "magenta",
        title: "Social Media Marketing (SMM)",
        body: "Build your brand, engage your audience, and grow across all major social platforms.",
      },
      {
        icon: "FileEdit",
        accent: "emerald",
        title: "Content Marketing",
        body: "Create valuable content that attracts, engages, and converts your audience.",
      },
      {
        icon: "Mail",
        accent: "orange",
        title: "Email Marketing",
        body: "Nurture leads and turn subscribers into loyal customers.",
      },
      {
        icon: "Filter",
        accent: "blue",
        title: "Conversion Rate Optimization (CRO)",
        body: "Optimize your website and funnels to convert more visitors into customers.",
      },
    ],
  },

  process: {
    heading: { title: "Our", accent: "SEO", trail: "Process" },
    steps: [
      { n: "01", icon: "Search", accent: "violet", title: "Research & Analysis", body: "We analyze your business, competitors, and audience to find growth opportunities." },
      { n: "02", icon: "Target", accent: "blue", title: "Strategy Development", body: "We create a customized strategy tailored to your goals and budget." },
      { n: "03", icon: "Rocket", accent: "emerald", title: "Campaign Execution", body: "We launch and manage campaigns across the right channels for maximum impact." },
      { n: "04", icon: "ChartNoAxesCombined", accent: "orange", title: "Monitoring & Optimization", body: "We track performance in real-time and optimize campaigns for better results." },
      { n: "05", icon: "Trophy", accent: "magenta", title: "Reporting & Growth", body: "We deliver clear reports and insights to ensure consistent growth and ROI." },
    ],
  },

  results: {
    title: "Real Results.",
    accent: "Real Growth.",
    body: "We help businesses of all sizes grow online with result-driven marketing strategies.",
    button: { label: "Get Free Consultation", href: "/contact" },
    stats: [
      { icon: "Users", value: "250+", label: "Happy Clients" },
      { icon: "TrendingUp", value: "300%", label: "Average Traffic Increase" },
      { icon: "Target", value: "200%", label: "Average ROI Growth" },
      { icon: "Award", value: "10+", label: "Industries Served" },
    ],
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "We report on revenue, not impressions — and we will tell you when a channel is not worth your money.",
    points: [
      "Strategy built on your margins, not on vanity metrics",
      "Every campaign tracked to a conversion you actually care about",
      "Transparent reporting you can read without us in the room",
      "Ad accounts opened in your name and owned by you",
      "No long tie-ins — we keep the work by earning it",
      "One team across SEO, paid, social and email, not four silos",
    ],
    stats: [
      { icon: "Users", value: "250+", label: "Happy Clients" },
      { icon: "TrendingUp", value: "300%", label: "Average Traffic Increase" },
      { icon: "Target", value: "200%", label: "Average ROI Growth" },
      { icon: "Award", value: "10+", label: "Industries Served" },
    ],
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your growth",
    body: "Monthly retainers, clear scope. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "Search",
        tint: "blue",
        name: "Budget",
        tagline: "Get found, month one",
        price: "£499",
        was: "£625",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Technical SEO audit and fixes",
          "Keyword research and mapping",
          "On-page optimisation, up to 10 pages",
          "Google Business Profile setup",
          "Google Analytics & Search Console setup",
          "2 blog posts per month",
          "Monthly performance report",
          "Dedicated account manager",
          "No long-term contract",
          "100% satisfaction guarantee",
        ],
      },
      {
        icon: "Megaphone",
        tint: "violet",
        name: "Best Seller",
        tagline: "Search and paid, together",
        price: "£1299",
        was: "£1625",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "Everything in Budget",
          "Google Ads management (up to £5k spend)",
          "Meta Ads management",
          "Landing page design and testing",
          "Conversion tracking and attribution",
          "4 blog posts per month",
          "Social media management, 3 platforms",
          "Monthly email campaign",
          "Fortnightly reporting call",
          "Dedicated strategist & account manager",
        ],
      },
      {
        icon: "Crown",
        tint: "purple",
        name: "The Ultimate",
        tagline: "Full-funnel growth",
        price: "£2999",
        was: "£3749",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Everything in Best Seller",
          "Google Ads management (unlimited spend)",
          "Meta, LinkedIn, TikTok and YouTube Ads",
          "Full-funnel strategy and roadmap",
          "Conversion rate optimisation programme",
          "8 blog posts and 2 long-form assets per month",
          "Digital PR and link acquisition",
          "Marketing automation and lead nurture",
          "Custom reporting dashboard",
          "Quarterly strategy review",
          "Dedicated growth team",
          "Priority support",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before a campaign starts.",
    viewAll: { label: "View all FAQs", href: "/contact" },
    items: [
      {
        q: "How quickly will I see results?",
        a: "Paid campaigns produce data in days and meaningful returns within a month. SEO is slower by nature — expect movement at 3 months and compounding results from 6. We will tell you which one your budget is better spent on.",
      },
      {
        q: "Is ad spend included in the price?",
        a: "No. The retainer covers strategy, build and management; ad spend goes directly to the platforms from your own accounts, so you can see every penny and keep the data if we part ways.",
      },
      {
        q: "Am I tied into a contract?",
        a: "Retainers run month to month after an initial 3-month period — long enough for the work to show results, short enough that we have to keep earning it.",
      },
      {
        q: "Who owns the ad accounts and data?",
        a: "You do. Accounts are opened in your name with us added as a manager. If you leave, you keep the accounts, the history and the audiences.",
      },
      {
        q: "What reporting do I get?",
        a: "A monthly report written in plain English, plus a live dashboard you can open any time. We report on leads and revenue first; impressions and rankings are context, not the headline.",
      },
      {
        q: "Do you work with my industry?",
        a: "We have run campaigns across ecommerce, healthcare, education, real estate, finance and SaaS. Where we have not worked in a sector we say so, and price the research into the first month.",
      },
    ],
  },

  reviews: {
    title: "What Our",
    accent: "Clients",
    trail: "Say",
    stars: true,
    items: [
      {
        quote:
          "Appoint Digital transformed our online presence. Their strategies helped us increase traffic and generate high-quality leads.",
        name: "John Smith",
        role: "CEO, TechNova",
      },
      {
        quote:
          "Professional, responsive, and result-driven team. Our sales have grown significantly since we started working with them.",
        name: "Sarah Johnson",
        role: "Marketing Head, Luxe Wear",
      },
      {
        quote:
          "Their PPC campaigns delivered immediate results and an excellent return on investment. Highly recommended!",
        name: "Michael Brown",
        role: "Founder, BuildRight",
      },
    ],
  },

  // The platforms we buy, measure and send through — the same rail the design
  // closes on, given the pills every other service page uses.
  tech: {
    title: "Platforms",
    accent: "We Work With",
    items: [
      { logo: "googleads", label: "Google Ads", tint: "#4285f4" },
      { logo: "meta", label: "Meta", tint: "#0081fb" },
      { logo: "youtube", label: "YouTube", tint: "#ff0000" },
      { logo: "analytics", label: "Google Analytics", tint: "#f9ab00" },
      { logo: "semrush", label: "Semrush", tint: "#ff642d" },
      { logo: "hubspot", label: "HubSpot", tint: "#ff7a59" },
      { logo: "mailchimp", label: "Mailchimp", tint: "#ffe01b" },
      { logo: "figma", label: "Figma", tint: "#a259ff" },
    ],
  },
};

// ---------------------------------------------------------------------------
// PPC management
//
// Content follows the LYFE Marketing PPC page the client supplied as the
// reference, rewritten in our own voice. Prices were given as 299 / 499 / 999 /
// 1499; they are set in sterling here because the rest of the site is.
// ---------------------------------------------------------------------------

export const ppcPage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Pay-Per-Click",
    titleLead: "Advertising That",
    titleGradient: "Pays Its Way",
    body: "Campaigns built to find people already searching for what you sell, and judged on one number — what a customer costs you.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: [
      { icon: "Target", label: "High-Intent Targeting" },
      { icon: "MousePointerClick", label: "Search, Shopping & Display" },
      { icon: "CircleDollarSign", label: "Managed To Cost Per Lead" },
      { icon: "BarChart3", label: "Transparent Reporting" },
    ],
  },

  offer: {
    title: "What Our",
    accent: "PPC Management",
    trail: "Covers",
    body: "Everything between an idea and a campaign that pays for itself.",
    cards: [
      { icon: "Search", accent: "violet", title: "Google Search Ads", body: "The searches your buyers actually run, bid on and written for." },
      { icon: "ShoppingBag", accent: "blue", title: "Google Shopping", body: "Product feeds built and maintained so your catalogue sells itself." },
      { icon: "MousePointerClick", accent: "emerald", title: "Remarketing", body: "Bringing back the visitors who left without buying, at a lower cost." },
      { icon: "Share2", accent: "orange", title: "Paid Social", body: "Meta, TikTok and LinkedIn campaigns aimed at the audience worth paying for." },
      { icon: "LayoutTemplate", accent: "purple", title: "Landing Pages", body: "Pages built for the ad that sent the visitor, not your homepage." },
      { icon: "Gauge", accent: "violet", title: "Conversion Tracking", body: "Wired up properly, so every reported lead is one you can find in your inbox." },
    ],
  },

  process: {
    heading: { title: "Our", accent: "PPC", trail: "Process" },
    steps: [
      { n: "01", icon: "Search", accent: "violet", title: "Account Audit", body: "We open the account you have and show you exactly where the money is going." },
      { n: "02", icon: "Target", accent: "blue", title: "Keyword Research", body: "The searches with intent behind them, separated from the ones that only spend." },
      { n: "03", icon: "PenTool", accent: "emerald", title: "Ad & Page Build", body: "Ads written and landing pages built to match what the searcher asked for." },
      { n: "04", icon: "Rocket", accent: "orange", title: "Launch & Bid", body: "Campaigns go live with bids managed against your cost-per-lead target." },
      { n: "05", icon: "BarChart3", accent: "purple", title: "Optimise & Report", body: "Weekly tuning, one monthly report in plain English." },
    ],
  },

  results: {
    title: "Spend Less.",
    accent: "Sell More.",
    body: "We manage budgets from a few hundred a month to six figures a year, on the same measure — cost per acquisition.",
    button: { label: "Get Free Consultation", href: "/contact" },
    stats: [
      { icon: "Users", value: "250+", label: "Campaigns Managed" },
      { icon: "TrendingUp", value: "3.4x", label: "Average Return On Ad Spend" },
      { icon: "CircleDollarSign", value: "42%", label: "Average Cost Per Lead Cut" },
      { icon: "Award", value: "10+", label: "Industries Served" },
    ],
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "Most agencies report on clicks. Clicks are easy to buy — we report on what each customer cost you.",
    points: [
      "Your ad accounts opened in your name and owned by you",
      "Management fee quoted separately from ad spend, never bundled",
      "A cost-per-lead target agreed before anything goes live",
      "We will tell you when a channel is not worth your money",
      "Landing pages included, because the ad is only half the job",
      "No long tie-ins — we keep the work by earning it",
    ],
    stats: [
      { icon: "Award", value: "250+", label: "Campaigns Managed" },
      { icon: "Smile", value: "96%", label: "Client Retention" },
      { icon: "CalendarDays", value: "5+", label: "Years of Experience" },
      { icon: "CircleDollarSign", value: "3.4x", label: "Average ROAS" },
    ],
  },

  packages: {
    title: "Choose the plan that fits",
    accent: "your spend",
    body: "Monthly management, quoted separately from your ad budget. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "Rocket",
        tint: "blue",
        name: "Starter",
        tagline: "One channel, done properly",
        price: "£299",
        was: "£375",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "1 advertising channel",
          "Ad spend up to £1,500 per month",
          "Account audit and rebuild",
          "Keyword research and negative lists",
          "Up to 3 ad groups",
          "Conversion tracking setup",
          "Monthly performance report",
          "Dedicated account manager",
          "No long-term contract",
        ],
      },
      {
        icon: "Target",
        tint: "violet",
        name: "Growth",
        tagline: "Search and shopping together",
        price: "£499",
        was: "£625",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Everything in Starter",
          "2 advertising channels",
          "Ad spend up to £5,000 per month",
          "Google Shopping feed setup",
          "Remarketing campaigns",
          "1 landing page built and tested",
          "Bi-weekly bid optimisation",
          "Call and form tracking",
          "Monthly strategy call",
        ],
      },
      {
        icon: "TrendingUp",
        tint: "emerald",
        name: "Scale",
        tagline: "The whole funnel, managed",
        price: "£999",
        was: "£1249",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "Everything in Growth",
          "4 advertising channels",
          "Ad spend up to £20,000 per month",
          "Paid social: Meta, TikTok, LinkedIn",
          "3 landing pages with A/B testing",
          "Weekly bid and budget optimisation",
          "Competitor ad monitoring",
          "Fortnightly strategy call",
          "Priority support",
        ],
      },
      {
        icon: "Crown",
        tint: "orange",
        name: "Enterprise",
        tagline: "Unlimited scope, senior team",
        price: "£1499",
        was: "£1875",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Everything in Scale",
          "Unlimited advertising channels",
          "Unlimited ad spend",
          "Unlimited landing pages",
          "Dedicated senior strategist",
          "Custom attribution modelling",
          "Feed management and automation",
          "Weekly strategy call",
          "Quarterly business review",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before the first campaign goes live.",
    viewAll: { label: "View all FAQs", href: "/faqs" },
    items: [
      { q: "Is the ad spend included in the price?", a: "No, and we would be wary of any agency that bundles the two. The price is our management fee; your ad budget is paid to Google or Meta directly, from your own account. You always see exactly what the platform charged and what we charged." },
      { q: "What is the minimum ad spend worth starting on?", a: "Below roughly £500 a month a paid search account rarely gathers enough data to optimise against. We will say so rather than take the fee and report noise back to you." },
      { q: "Who owns the ad account?", a: "You do. We open it in your name, with your billing, and give ourselves access. If you ever leave, the account, its history and its learning stay with you." },
      { q: "How quickly will I see results?", a: "Search campaigns usually produce leads in the first fortnight. Getting the cost per lead down to target takes six to twelve weeks, because that is how long it takes to gather enough conversions to bid against." },
      { q: "Do you build the landing pages too?", a: "From Growth upwards, yes. Sending paid traffic to a homepage is the single most common reason a campaign underperforms — the page has to answer the search the ad promised." },
      { q: "Can I pause or cancel?", a: "Any time, with a month's notice. There is no minimum term on any plan." },
    ],
  },

  reviews: {
    title: "What Our",
    accent: "Clients",
    trail: "Say",
    stars: true,
    items: [
      { quote: "They rebuilt an account another agency had let run for two years. Same budget, roughly half the cost per lead within two months.", name: "Daniel Reeve", role: "Director, Reeve Plumbing" },
      { quote: "The first agency that told us to switch a channel off. It cost them fee and it saved us money — that is why we are still with them.", name: "Priya Shah", role: "Founder, Shah Interiors" },
      { quote: "Shopping feed was a mess and we knew it. They fixed it, and Q4 was our best quarter on record by a distance.", name: "Marcus Webb", role: "Ecommerce Manager, Northline" },
    ],
  },

  calculator: {
    eyebrow: "PPC COST CALCULATOR",
    title: "What will managing",
    accent: "your ads cost?",
    body: "Pick the monthly ad budget you have in mind and we will show you the management fee that goes with it. The budget itself is paid to Google or Meta from your own account — this is our fee, and nothing else.",
    label: "Your monthly ad spend",
    placeholder: "Choose a budget",
    note: "Management fee only. Ad spend is billed by the platform to your own account.",
    cta: { label: "Get a custom proposal", href: "/contact" },
    bands: [
      { id: "s", label: "Under £1,500 a month", plan: "Starter", price: "£299", channels: "1 channel", blurb: "One platform, rebuilt and run properly — the right place to start." },
      { id: "g", label: "£1,500 – £5,000 a month", plan: "Growth", price: "£499", channels: "2 channels", blurb: "Search and shopping together, with a landing page built and tested." },
      { id: "c", label: "£5,000 – £20,000 a month", plan: "Scale", price: "£999", channels: "4 channels", blurb: "The whole funnel, paid social included, tuned weekly." },
      { id: "e", label: "Over £20,000 a month", plan: "Enterprise", price: "£1499", channels: "Unlimited", blurb: "Unlimited channels and spend, with a dedicated senior strategist." },
    ],
  },

  tech: {
    title: "Platforms",
    accent: "We Advertise On",
    body: "The ad platforms and tooling we build, track and report campaigns in.",
    items: [
      { logo: "googleads", label: "Google Ads", tint: "#4285f4" },
      { logo: "meta", label: "Meta Ads", tint: "#0081fb" },
      { logo: "youtube", label: "YouTube Ads", tint: "#ff0000" },
      { logo: "analytics", label: "Google Analytics", tint: "#f9ab00" },
      { logo: "semrush", label: "Semrush", tint: "#ff642d" },
      { logo: "hubspot", label: "HubSpot", tint: "#ff7a59" },
      { logo: "shopify", label: "Shopify", tint: "#95bf47" },
    ],
  },
};

// ---------------------------------------------------------------------------
// Social media marketing
//
// Content follows the Social Space Bar site the client supplied as the
// reference — the seven-platform split, the five-stage path and the three
// growth packages. Prices were given as 199 / 499 / 999, set in sterling here
// because the rest of the site is.
// ---------------------------------------------------------------------------

export const smmPage = {
  hero: {
    eyebrow: "OUR SERVICE",
    titleLine1: "Social Presence,",
    titleLead: "Powerful",
    titleGradient: "Impact",
    body: "Content, community and paid social run as one — so the audience you build is one that actually buys.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    highlights: [
      { icon: "Share2", label: "Seven Platforms Covered" },
      { icon: "Images", label: "Content Made In-House" },
      { icon: "MessagesSquare", label: "Community Managed Daily" },
      { icon: "TrendingUp", label: "Growth You Can Measure" },
    ],
  },

  offer: {
    title: "Targeted",
    accent: "Social Media",
    trail: "Services",
    body: "Every platform worth your time, and an honest answer on the ones that are not.",
    cards: [
      { icon: "Facebook", accent: "blue", title: "Facebook Marketing", body: "Pages, groups and campaigns aimed at the audience that still buys there." },
      { icon: "Instagram", accent: "magenta", title: "Instagram Marketing", body: "Grid, stories and reels planned as one feed rather than as separate posts." },
      { icon: "Clapperboard", accent: "violet", title: "TikTok Marketing", body: "Short-form built for the platform, not resized from something else." },
      { icon: "Linkedin", accent: "blue", title: "LinkedIn Marketing", body: "Company and founder presence for the B2B buyers who research there first." },
      { icon: "Youtube", accent: "orange", title: "YouTube Marketing", body: "Channel setup, thumbnails and shorts that carry the long-form." },
      { icon: "Images", accent: "emerald", title: "Pinterest Marketing", body: "Pin strategy for the categories where Pinterest still drives real traffic." },
    ],
  },

  process: {
    heading: { title: "Your Path To", accent: "Market Dominance" },
    steps: [
      { n: "01", icon: "Headset", accent: "violet", title: "Discovery Call", body: "Your goals, your margins, and which platforms are actually worth the effort." },
      { n: "02", icon: "Target", accent: "blue", title: "Strategy Development", body: "A content plan and posting rhythm built around what your audience responds to." },
      { n: "03", icon: "Rocket", accent: "emerald", title: "Campaign Launch", body: "Profiles set up or cleaned up, first month of content shot and scheduled." },
      { n: "04", icon: "Gauge", accent: "orange", title: "Monitoring & Optimisation", body: "Daily community management, weekly read on what is working." },
      { n: "05", icon: "TrendingUp", accent: "purple", title: "Growth & Scaling", body: "The formats that land get more budget; the ones that do not get dropped." },
    ],
  },

  results: {
    title: "Real Audience.",
    accent: "Real Revenue.",
    body: "Followers are easy to buy. We report on reach, engagement and the enquiries that came from it.",
    button: { label: "Get Free Consultation", href: "/contact" },
    stats: [
      { icon: "Users", value: "250+", label: "Accounts Managed" },
      { icon: "TrendingUp", value: "4.2x", label: "Average Reach Growth" },
      { icon: "MessagesSquare", value: "24hr", label: "Comment Response Time" },
      { icon: "Award", value: "10+", label: "Industries Served" },
    ],
  },

  whyChoose: {
    title: "Why Choose",
    accent: "Appoint Digital?",
    body: "We would rather run two platforms properly than seven badly — and we will tell you which two.",
    points: [
      "Content shot and written in-house, not pulled from a stock library",
      "Comments and DMs answered daily, not left to pile up",
      "A posting plan you approve a month ahead, no surprises",
      "Paid and organic run by the same team, so they pull together",
      "Reporting on reach and enquiries, not follower counts",
      "No long tie-ins — we keep the work by earning it",
    ],
    stats: [
      { icon: "Award", value: "250+", label: "Accounts Managed" },
      { icon: "Smile", value: "96%", label: "Client Retention" },
      { icon: "CalendarDays", value: "5+", label: "Years of Experience" },
      { icon: "TrendingUp", value: "4.2x", label: "Average Reach Growth" },
    ],
  },

  packages: {
    title: "Social media",
    accent: "growth packages",
    body: "Monthly retainers with a fixed content count. Click a card to open the brief with price and short details filled in.",
    ...packageTerms,
    detailsCta: { label: "View details", href: "/pricing" },
    plans: [
      {
        icon: "Sparkles",
        tint: "blue",
        name: "Starter",
        tagline: "Show up, consistently",
        price: "£199",
        was: "£249",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "2 platforms managed",
          "12 posts per month",
          "Profile setup and optimisation",
          "Monthly content calendar",
          "Basic community management",
          "Hashtag and caption research",
          "Monthly performance report",
          "Dedicated account manager",
          "No long-term contract",
        ],
      },
      {
        icon: "TrendingUp",
        tint: "violet",
        name: "Growth",
        tagline: "Content plus paid reach",
        price: "£499",
        was: "£625",
        discount: "20% off!",
        badge: "Most chosen",
        popular: true,
        features: [
          "Everything in Starter",
          "4 platforms managed",
          "24 posts per month",
          "8 reels or short-form videos",
          "Daily community management",
          "Paid social management up to £2,000 spend",
          "Story and engagement strategy",
          "Competitor monitoring",
          "Monthly strategy call",
        ],
      },
      {
        icon: "Crown",
        tint: "orange",
        name: "Dominate",
        tagline: "Every platform, every day",
        price: "£999",
        was: "£1249",
        discount: "20% off!",
        badge: null,
        popular: false,
        features: [
          "Everything in Growth",
          "7 platforms managed",
          "40 posts per month",
          "16 reels or short-form videos",
          "In-house photo and video shoot each month",
          "Paid social management, unlimited spend",
          "Influencer outreach and coordination",
          "Dedicated senior strategist",
          "Fortnightly strategy call",
        ],
      },
    ],
  },

  faqs: {
    title: "Frequently asked",
    accent: "questions",
    body: "The things clients ask before the first post goes out.",
    viewAll: { label: "View all FAQs", href: "/faqs" },
    items: [
      { q: "Do you create the content or do we?", a: "We do — written, designed and, from Dominate, shot. You approve a month's calendar before anything publishes, so nothing goes out that you have not seen." },
      { q: "Which platforms should we actually be on?", a: "Usually two or three, not seven. We will tell you on the discovery call which ones your buyers use and which are a waste of your budget, even where that means selling you a smaller package." },
      { q: "Is ad spend included?", a: "No. The price is our management fee; paid budget is billed by the platform to your own account, so you always see exactly what was spent." },
      { q: "Who answers comments and messages?", a: "We do, daily, within your tone of voice guidelines. Anything that needs a real answer from you gets flagged rather than guessed at." },
      { q: "How long before we see growth?", a: "Engagement usually moves within a month. Meaningful follower and enquiry growth takes three to six, and we will say upfront if your targets are unrealistic for the budget." },
      { q: "Do we own the content?", a: "Yes, outright, including the source files. If you ever leave, everything we made goes with you." },
    ],
  },

  reviews: {
    title: "What Our",
    accent: "Clients",
    trail: "Say",
    stars: true,
    items: [
      { quote: "They told us to drop two platforms on the first call. Fewer posts, better ones, and our enquiries went up.", name: "Hannah Croft", role: "Owner, The Larder" },
      { quote: "The reels they shoot for us look nothing like the stock stuff we used to post. Our reach roughly tripled in a quarter.", name: "Idris Bello", role: "Founder, Bello Fitness" },
      { quote: "Comments answered same day, every day. That alone changed how people talk about us online.", name: "Erin Doyle", role: "Marketing Lead, Coastline Hotels" },
    ],
  },

  tech: {
    title: "Platforms",
    accent: "We Manage",
    body: "Where we publish, advertise and measure — and the tools we do it with.",
    items: [
      { logo: "meta", label: "Facebook & Instagram", tint: "#0081fb" },
      { logo: "youtube", label: "YouTube", tint: "#ff0000" },
      { logo: "googleads", label: "Google Ads", tint: "#4285f4" },
      { logo: "analytics", label: "Google Analytics", tint: "#f9ab00" },
      { logo: "canva", label: "Canva", tint: "#00c4cc" },
      { logo: "figma", label: "Figma", tint: "#a259ff" },
      { logo: "hubspot", label: "HubSpot", tint: "#ff7a59" },
    ],
  },
};

// ---------------------------------------------------------------------------
// Per-service pricing pages
//
// Every service sells its own packages, and until now they were only visible
// part-way down that service's page. This registry gives each one a pricing
// page of its own at /services/<slug>/pricing, and the Pricing menu lists them.
//
// It points at the same `packages` and `faqs` objects the service pages render,
// so a price can never be right on one page and stale on the other.
// ---------------------------------------------------------------------------

export type ServicePricing = {
  slug: string;
  /** Nav and breadcrumb label. */
  name: string;
  /** The question the page answers, as its headline. */
  question: string;
  blurb: string;
  /**
   * Names this block of packages. Only rendered when the page stacks more than
   * one, which is the only time a reader needs telling them apart.
   */
  packagesLabel?: string;
  /**
   * Other services whose packages belong on this page too, shown underneath in
   * order. Someone asking what a website costs is usually deciding between a
   * brochure site and a shop, and sending them to another page for the shop
   * prices is how you lose the ones who wanted the shop.
   */
  alsoShow?: readonly string[];
  packages: typeof webDesignPage.packages;
  faqs: typeof webDesignPage.faqs;
};

export const servicePricing: readonly ServicePricing[] = [
  {
    slug: "website-design",
    name: "Website Design",
    question: "How much does a website cost?",
    blurb:
      "Promotional websites and online stores, from a single landing page to a full catalogue. Fixed scope, fixed price, no surprises at the end.",
    packagesLabel: "PROMOTIONAL WEBSITE",
    alsoShow: ["ecommerce"],
    // The eight promotional packages and the three stores, exactly as /pricing
    // sells them — this page answers the same question, so it had better quote
    // the same numbers. Only the plans come across; the surrounding copy and
    // the CTAs stay this page's own.
    packages: { ...webDesignPage.packages, plans: pricing.plans },
    faqs: webDesignPage.faqs,
  },
  {
    slug: "ecommerce",
    name: "eCommerce Development",
    question: "How much does an online store cost?",
    packagesLabel: "ECOMMERCE WEBSITE",
    blurb:
      "Catalogue, cart, payments and shipping — built to sell, priced before we start.",
    packages: ecommercePage.packages,
    faqs: ecommercePage.faqs,
  },
  {
    slug: "branding",
    name: "Logo & Branding",
    question: "How much does branding cost?",
    blurb: "A mark, an identity system and the assets to apply it — at a price agreed up front.",
    packages: brandingPage.packages,
    faqs: brandingPage.faqs,
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    question: "How much does a mobile app cost?",
    blurb: "iOS and Android, from a first release to a platform, quoted against a fixed scope.",
    packages: mobileAppsPage.packages,
    faqs: mobileAppsPage.faqs,
  },
  {
    slug: "software",
    name: "Custom Software",
    question: "How much does custom software cost?",
    blurb: "Tools built around how your business actually works, scoped and priced before a line is written.",
    packages: softwarePage.packages,
    faqs: softwarePage.faqs,
  },
  {
    slug: "seo",
    name: "SEO",
    question: "How much does SEO cost?",
    blurb: "Monthly retainers for technical work, content and authority building, with tracked positions.",
    packages: seoPage.packages,
    faqs: seoPage.faqs,
  },
  {
    slug: "ppc",
    name: "PPC Management",
    question: "How much does PPC management cost?",
    blurb:
      "Monthly management, quoted separately from your ad budget — so you always see what we charged and what the platform charged.",
    packages: ppcPage.packages,
    faqs: ppcPage.faqs,
  },
  {
    slug: "smm",
    name: "Social Media Marketing",
    question: "How much does social media marketing cost?",
    blurb: "Monthly retainers with a fixed content count, and an honest answer on which platforms are worth it.",
    packages: smmPage.packages,
    faqs: smmPage.faqs,
  },
];

export const getServicePricing = (slug: string) =>
  servicePricing.find((s) => s.slug === slug);
