/**
 * The blog: index copy, the posts themselves and their bodies.
 *
 * Kept out of `lib/site.ts` for the same reason `lib/pages.ts` is — the home
 * page only needs each post's card, while the article routes need every word
 * of it, and holding both in one file makes the shared copy hard to find.
 */

/**
 * One piece of an article body. A small block model rather than raw HTML: the
 * copy stays plain data that anyone can edit, and the article route decides
 * how each kind is set, so a change to the type scale lands in every post.
 */
export type BlogBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** Card date, split for the calendar chip on the home page's cards. */
  day: string;
  month: string;
  /** Full date. Parsed for ordering, so keep it something `Date` can read. */
  date: string;
  tag: string;
  readTime: string;
  cover: string;
  excerpt: string;
  author: { name: string; role: string };
  body: BlogBlock[];
};

export const blogPage = {
  eyebrow: "INSIGHTS & NEWS",
  title: "Ideas worth stealing from the",
  titleGradient: "work we ship.",
  body: "What we have learned building websites, stores and software for businesses that need them to earn their keep. No listicles for the sake of it.",
  featuredLabel: "Latest",
  moreLabel: "More reading",
  moreBody: "Older notes on design, build, ecommerce and search.",
  relatedLabel: "Keep reading",
};

/*
 * Order here is the order the home page's four cards appear in, so it is left
 * alone; /blog sorts by `date` for itself.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "website-design-trends-2026",
    title: "10 Website Design Trends That Will Dominate 2026",
    day: "06",
    month: "May",
    date: "May 6, 2026",
    tag: "Design",
    readTime: "5 min read",
    cover: "/images/blog/website-design-trends-2026.jpg",
    excerpt:
      "Most design trends are worth ignoring. These ten are worth the build time, because each one is doing a job beyond looking current.",
    author: { name: "Ellie Marsh", role: "Design Lead" },
    body: [
      {
        kind: "p",
        text: "Every December someone publishes a list of design trends, and every January half of them turn out to be a single Awwwards winner that nobody could afford to copy. The ten below are different in one respect: each is doing a measurable job. If a trend cannot be tied to something that happens on your site — a longer session, a completed form, a faster load — it is decoration, and decoration is the first thing to cut when a budget gets tight.",
      },
      { kind: "h", text: "1. Motion that explains, not motion that impresses" },
      {
        kind: "p",
        text: "The scroll-jacked, pin-everything hero has had its decade. What is replacing it is smaller and far more useful: motion that tells you what just happened. A card that lifts to show it is clickable. A total that counts to its new value so you notice it changed. A form field that shakes once when it rejects you. None of it wins awards. All of it reduces the number of people who get confused and leave.",
      },
      { kind: "h", text: "2. Type as the layout" },
      {
        kind: "p",
        text: "Variable fonts finally shipped everywhere, which means a single file can carry every weight you need without four extra network requests. Designers are spending that budget on typography doing structural work — enormous headlines that are the layout rather than sitting on top of it, and a strict two-size body scale underneath.",
      },
      { kind: "h", text: "3. Dark interfaces with real hierarchy" },
      {
        kind: "p",
        text: "Dark mode as a toggle is old news. Dark as the primary brand surface is not, and it is much harder than it looks: on a dark ground, shadow stops working as a depth cue and you have to build hierarchy from luminance and border alone. Sites that get it right feel expensive. Sites that get it wrong feel like a settings menu.",
      },
      { kind: "h", text: "4. Fewer sections, longer sections" },
      {
        kind: "p",
        text: "The eleven-section homepage is dying, mostly because analytics keep proving nobody reaches section seven. The replacement is four or five sections that each earn their scroll, with the sales argument front-loaded rather than paced out like a novel.",
      },
      { kind: "h", text: "5. Real photography, and less of it" },
      {
        kind: "p",
        text: "Stock imagery of a diverse team laughing at a laptop has become invisible — visitors filter it the way they filter banner ads. One genuine photograph of your actual premises, product or people outperforms six polished fakes, and it costs less than the subscription.",
      },
      { kind: "h", text: "6. Forms that ask for less" },
      {
        kind: "p",
        text: "Every field you add costs you completions. We have watched a nine-field quote form beat a four-field one exactly zero times. If the sales team insists they need the company size up front, ask them what it changes about the first call. Usually the honest answer is nothing.",
      },
      { kind: "h", text: "7. Accessibility as a build constraint" },
      {
        kind: "p",
        text: "Contrast ratios, focus rings, keyboard order and reduced-motion handling are moving from the QA checklist to the design file, where they cost almost nothing. Retrofitting them later routinely costs more than the original build of the component.",
      },
      { kind: "h", text: "8. Performance budgets in the brief" },
      {
        kind: "p",
        text: "The most fashionable thing a site can do in 2026 is load in under two seconds on a mid-range Android over a normal connection. That is a design decision long before it is an engineering one — it is decided by how many fonts, how much video and how many third-party scripts survive the first conversation.",
      },
      { kind: "h", text: "9. Components over pages" },
      {
        kind: "p",
        text: "Clients increasingly ask to add pages themselves, which only works if the site is a kit of blocks rather than a set of bespoke layouts. Designing the kit takes longer up front and saves the entire second year.",
      },
      { kind: "h", text: "10. Restraint" },
      {
        kind: "p",
        text: "The strongest sites we shipped this year had fewer ideas in them than the ones we shipped three years ago. One typeface. One accent. One thing to do on each screen.",
      },
      {
        kind: "quote",
        text: "If a trend cannot be tied to something measurable on the page, it is decoration — and decoration is the first thing cut when the budget tightens.",
      },
      { kind: "h", text: "How to actually use this list" },
      {
        kind: "p",
        text: "Pick two. Trying to land ten trends in one redesign produces a site that looks like a mood board rather than a business. Choose the two that address a problem you can already name — people not scrolling, forms not converting, the site feeling slow — and let the rest wait until they have a job to do.",
      },
    ],
  },
  {
    slug: "ai-future-of-ecommerce",
    title: "How AI Is Changing The Future Of eCommerce",
    day: "09",
    month: "May",
    date: "May 9, 2026",
    tag: "Development",
    readTime: "6 min read",
    cover: "/images/blog/ai-future-of-ecommerce.jpg",
    excerpt:
      "Most AI features bolted onto stores are theatre. A few are quietly moving revenue. Here is how to tell them apart before you pay for one.",
    author: { name: "Daniel Okoye", role: "Head of Engineering" },
    body: [
      {
        kind: "p",
        text: "Every ecommerce platform now sells an AI add-on, and most store owners we speak to have bought at least one without ever checking whether it moved a number. Some of these tools are genuinely changing how stores operate. Others are a chatbot in a trench coat. The difference is almost always whether the feature touches a decision the customer was already struggling with.",
      },
      { kind: "h", text: "Where it is actually working" },
      {
        kind: "p",
        text: "Three categories have earned their place in the stores we build and maintain:",
      },
      {
        kind: "ul",
        items: [
          "Search that understands intent. Classic keyword search fails the moment someone types “warm jacket for a wet commute”. Semantic search handles it, and search users convert several times better than browsers, so the lift compounds.",
          "Product data at scale. Writing 4,000 descriptions is a job nobody enjoys and everybody rushes. Generated first drafts, edited by a human, get catalogues live months earlier without reading like a robot wrote them.",
          "Support triage. Not replacing your support team — routing to them. Sorting “where is my order” from “this arrived broken” before a human opens it cuts first-response time without anyone noticing a machine was involved.",
        ],
      },
      { kind: "h", text: "Where it is mostly theatre" },
      {
        kind: "p",
        text: "The AI-powered recommendation widget on a store with 200 products and 40 orders a month has nothing to learn from. Personalisation needs volume, and below a certain traffic threshold a hand-written “customers also bought” list will beat it while costing nothing per month. The same goes for dynamic pricing on a catalogue that has never been price-tested manually.",
      },
      {
        kind: "quote",
        text: "If a feature cannot point at a number that moved, it is a subscription you are paying to feel modern.",
      },
      { kind: "h", text: "The part nobody budgets for" },
      {
        kind: "p",
        text: "AI features fail on data far more often than on models. Your product feed has inconsistent attributes, half your images lack alt text, and the categories were reorganised twice by someone who has left. Cleaning that up is the actual project. The clever part on top is usually a fortnight; the tidying underneath is usually a quarter.",
      },
      { kind: "h", text: "A sane order of operations" },
      {
        kind: "ul",
        items: [
          "Fix the catalogue data first — attributes, categories, images, stock accuracy.",
          "Instrument the store so you can see search terms, zero-result searches and where carts die.",
          "Add semantic search, and measure it against the old search for a month.",
          "Only then consider personalisation, and only if traffic justifies it.",
        ],
      },
      { kind: "h", text: "What we tell clients" },
      {
        kind: "p",
        text: "Ask any vendor which number their feature moves and how you will see it move. If the answer is engagement, ask again. If the answer is revenue per session, and they will show you how to check it in your own analytics, it is worth a trial. If the answer is a demo video, it is worth nothing.",
      },
    ],
  },
  {
    slug: "custom-software-to-scale",
    title: "Why Businesses Need Custom Software To Scale Faster",
    day: "03",
    month: "May",
    date: "May 3, 2026",
    tag: "Technology",
    readTime: "4 min read",
    cover: "/images/blog/custom-software-to-scale.jpg",
    excerpt:
      "Off-the-shelf tools get you to your first plateau. The thing that gets you past it is usually the process nobody else has.",
    author: { name: "Rachel Adeyemi", role: "Solutions Director" },
    body: [
      {
        kind: "p",
        text: "Almost every business we build software for arrives the same way: a spreadsheet that started as a convenience, grew into the system of record, and is now guarded by one person who cannot take a holiday. That spreadsheet is not a failure. It is a working prototype of the software you actually need, drawn by the people who understand the process best.",
      },
      { kind: "h", text: "The plateau off-the-shelf tools create" },
      {
        kind: "p",
        text: "Generic tools are excellent at generic problems. Invoicing, email, payroll — buy them, never build them. The plateau arrives when the thing that makes you money is the thing no vendor models: your particular way of scheduling crews, grading stock, quoting a job, or approving a claim. At that point you start bending your process to fit the tool, and every bend costs you a little of the advantage you had.",
      },
      {
        kind: "quote",
        text: "The spreadsheet nobody is allowed to touch is not a mess. It is a specification, written by the people who understand the work.",
      },
      { kind: "h", text: "Four signs you have hit it" },
      {
        kind: "ul",
        items: [
          "The same data is typed into two systems, by hand, every week.",
          "Onboarding a new hire means teaching them workarounds rather than a process.",
          "You have bought a tool and then paid someone to make it behave unlike itself.",
          "Someone's personal spreadsheet is load-bearing, and they know it.",
        ],
      },
      { kind: "h", text: "What custom actually costs" },
      {
        kind: "p",
        text: "Less than people fear, and more than the sales pitch for a SaaS plan. The honest comparison is not build price against subscription price — it is build price against the subscription plus the hours currently spent working around it plus the growth you are turning down because the process will not stretch. That last one is the expensive line and the one nobody puts in the spreadsheet.",
      },
      { kind: "h", text: "Start narrow" },
      {
        kind: "p",
        text: "The custom software projects that fail are the ones that try to replace everything at once. The ones that work take a single painful loop — quoting, dispatch, approvals — and replace only that, integrating with the tools already in place. Six weeks, one loop, measurable relief. Then the next one, funded by the time the first gave back.",
      },
    ],
  },
  {
    slug: "seo-strategies-that-convert",
    title: "SEO Strategies That Actually Generate Customers",
    day: "30",
    month: "May",
    date: "May 30, 2026",
    tag: "Marketing",
    readTime: "7 min read",
    cover: "/images/blog/seo-strategies-that-convert.jpg",
    excerpt:
      "Traffic is not the goal and never was. Here is how we build search strategies around the handful of pages that actually produce enquiries.",
    author: { name: "Tom Bradshaw", role: "Growth Lead" },
    body: [
      {
        kind: "p",
        text: "We have taken over accounts where organic traffic had tripled and enquiries had not moved at all. Every time, the cause was the same: the agency had won the rankings that were easiest to win rather than the ones that were worth winning. Traffic is the metric you report when you cannot report revenue.",
      },
      { kind: "h", text: "Start from the money, work backwards" },
      {
        kind: "p",
        text: "Before touching a keyword tool, write down what a customer is worth and how many you can serve. A local contractor who can take eight jobs a month does not need 40,000 sessions. They need to own about fifteen search terms in one city. That reframing kills most of the work a generic SEO plan would have proposed, which is the point.",
      },
      { kind: "h", text: "The three kinds of page that earn" },
      {
        kind: "ul",
        items: [
          "Service pages, one per thing you sell, written for someone ready to buy. These are the pages that convert and the ones most sites underinvest in.",
          "Location pages, but only real ones — places you genuinely serve, with genuinely different content. Spun city pages have been a liability for years.",
          "Comparison and cost pages. “How much does X cost” and “X vs Y” catch people at the exact moment they are choosing, and almost nobody writes them well.",
        ],
      },
      {
        kind: "p",
        text: "Notice what is missing: the blog. Editorial has a job — authority, links, answering the questions your sales team keeps repeating — but it is rarely the thing that produces this quarter's enquiries, and treating it as such is why so many content programmes get cancelled in month nine.",
      },
      {
        kind: "quote",
        text: "Traffic is the metric an agency reports when it cannot report revenue.",
      },
      { kind: "h", text: "Technical work worth doing" },
      {
        kind: "p",
        text: "Technical SEO in 2026 is a short list, done properly: pages that render fast on a mid-range phone, a sitemap that matches reality, internal links that actually point at your money pages, structured data on the things it applies to, and no accidental noindex on the templates that matter. That is most of it. The 200-point audit is a sales document.",
      },
      { kind: "h", text: "Measure enquiries, not positions" },
      {
        kind: "p",
        text: "Rank tracking is a diagnostic, not a result. Tag every form and call so you can see which landing page produced each enquiry, then judge the programme on that table alone. It is uncomfortable at first because it usually shows three pages doing all the work. That discomfort is the useful part — it tells you exactly where the next month goes.",
      },
      { kind: "h", text: "A realistic first ninety days" },
      {
        kind: "ul",
        items: [
          "Weeks 1–2: enquiry tracking in place, and an honest audit of which pages already convert.",
          "Weeks 3–6: rewrite the service pages properly, one at a time, for buyers rather than crawlers.",
          "Weeks 7–10: fix the technical short list and the internal linking into those pages.",
          "Weeks 11–12: add the first cost or comparison page and measure it against the rest.",
        ],
      },
      {
        kind: "p",
        text: "It is slower than the pitch that promises page one in thirty days, and it is the only version we have seen produce customers rather than charts.",
      },
    ],
  },
];

/** Newest first, for the blog index. */
export const postsByDate = [...blogPosts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
