/* ============================================================
   SHAFIN® — Site content
   Edit everything here. All pages read from this single file.
   ============================================================ */

export const site = {
  name: "Shafin",
  legalName: "Shafin",
  tagline: "Design & Development Studio",
  email: "hello@shafin.design",
  location: "Dhaka, Bangladesh — working worldwide",
  availability: "Available for new projects",
  established: "2026",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

/* ---------------- Hero ---------------- */
export const hero = {
  metaLine: "Portfolio · " + site.established,
  statusLabel: site.availability,
  words: [
    { text: "Crafting" },
    { text: "digital" },
    { text: "experiences", accent: true },
    { text: "with intent." },
  ],
  tagline:
    "I'm Shafin — a multidisciplinary designer & developer helping ambitious teams turn rough ideas into brands and products people remember.",
  primaryCta: { label: "Start a project", href: "/get-started" },
  secondaryCta: { label: "View selected work", href: "/projects" },
  scrollLabel: "Scroll to explore",
};

/* ---------------- Selected works ---------------- */
export const projects = [
  {
    id: "evoke",
    title: "Evoke",
    category: "Brand Identity",
    year: "2026",
    description:
      "A warm, tactile identity for a small-batch fragrance house — from wordmark to packaging system.",
    art: {
      from: "#f3e3c3",
      to: "#e2a83b",
      glyph: "E",
      initials: "EV",
    },
  },
  {
    id: "workflex",
    title: "WorkFlex",
    category: "Web Platform",
    year: "2026",
    description:
      "Product design and front-end build for a remote-work platform used by 40k+ distributed teams.",
    art: {
      from: "#dde3ef",
      to: "#7d8fc1",
      glyph: "W",
      initials: "WF",
    },
  },
  {
    id: "velvet",
    title: "Velvet",
    category: "Packaging & Print",
    year: "2025",
    description:
      "Editorial packaging and print system for a heritage textile brand with a modern pulse.",
    art: {
      from: "#eedaec",
      to: "#a86b9e",
      glyph: "V",
      initials: "VE",
    },
  },
  {
    id: "terazzo",
    title: "Terazzo",
    category: "Interior Branding",
    year: "2025",
    description:
      "Wayfinding, signage and brand story for a boutique hotel's flagship interior concept.",
    art: {
      from: "#e2e9d9",
      to: "#9aab7d",
      glyph: "T",
      initials: "TE",
    },
  },
  {
    id: "aura",
    title: "Aura",
    category: "Mobile App",
    year: "2024",
    description:
      "A mindful-habits app with a calm visual language — strategy, UI and launch-ready code.",
    art: {
      from: "#e5e3f0",
      to: "#8f87c4",
      glyph: "A",
      initials: "AU",
    },
  },
  {
    id: "halo",
    title: "Halo",
    category: "Website Design",
    year: "2024",
    description:
      "A bold, motion-rich site for a creative agency — built for speed, scored 98 on Lighthouse.",
    art: {
      from: "#f2d8d0",
      to: "#cf6f55",
      glyph: "H",
      initials: "HA",
    },
  },
];

/* ---------------- Principles ---------------- */
export const principles = [
  {
    num: "01",
    title: "Excellence",
    text: "Every project gets the same obsessive attention to detail — from the first sketch to the final pixel.",
  },
  {
    num: "02",
    title: "Partnership",
    text: "You're not a ticket in a queue. You're a partner — I work closely with you at every step.",
  },
  {
    num: "03",
    title: "Collaboration",
    text: "The best work happens at the intersection of design, code and strategy. I bring all three.",
  },
];

/* ---------------- Services ---------------- */
export const services = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Strategy, naming, visual identity and guidelines that give your brand a point of view.",
  },
  {
    num: "02",
    title: "Web Design & Development",
    desc: "Fast, accessible, beautifully engineered websites — designed and built end to end.",
  },
  {
    num: "03",
    title: "Design Systems",
    desc: "Scalable component libraries and tokens that keep product teams shipping consistently.",
  },
  {
    num: "04",
    title: "Art Direction",
    desc: "Photography direction, campaigns and editorial that make your brand unmistakable.",
  },
];

/* ---------------- Clients ---------------- */
export const clients = [
  { name: "Nord", serif: true },
  { name: "Aether", serif: false },
  { name: "Lumen", serif: true },
  { name: "Vertex", serif: false },
  { name: "Kairos", serif: true },
  { name: "Solace", serif: false },
  { name: "Mono", serif: true },
  { name: "Atlas", serif: false },
];

/* ---------------- Testimonials ---------------- */
export const testimonials = [
  {
    quote:
      "Shafin took our vague idea and turned it into a brand we're genuinely proud to wear every day.",
    name: "Sarah Mitchell",
    role: "Founder, Lumen",
    initials: "SM",
    color: "#e8a317",
  },
  {
    quote:
      "The rare kind of person who can design and build. The site shipped early, and it's flawless.",
    name: "James Okafor",
    role: "Product Lead, WorkFlex",
    initials: "JO",
    color: "#7d8fc1",
  },
  {
    quote:
      "Working with Shafin felt like having an in-house creative team. Clear, fast and impossibly thorough.",
    name: "Mia Chen",
    role: "Marketing Director, Aether",
    initials: "MC",
    color: "#a86b9e",
  },
];

/* ---------------- FAQ ---------------- */
export const faq = [
  {
    q: "What does a typical engagement look like?",
    a: "We start with a short discovery call, then a scoped proposal. Most projects run 4–12 weeks depending on scope, with weekly check-ins and a shared board so you always know where things stand.",
  },
  {
    q: "How much does a project cost?",
    a: "Every project is scoped individually. As a guide, brand identities start around $3k and web builds from $4k. Tell me about your project and I'll send a clear, fixed quote — no surprises.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Absolutely. I regularly embed with in-house teams, design and engineering alike — either leading the work or slotting in alongside you.",
  },
  {
    q: "Do you work with clients outside Bangladesh?",
    a: "Yes — most of my clients are overseas. We run async-friendly workflows with a couple of overlapping hours per day, so timezones never slow us down.",
  },
];

/* ---------------- About ---------------- */
export const about = {
  intro: [
    "I'm Shafin — a designer & developer who believes the best digital work happens when you stop treating design and engineering as two different jobs.",
    "For the last few years I've helped startups, studios and founders turn fuzzy ideas into sharp identities, fast websites and products people actually like using.",
  ],
  stats: [
    { value: 40, suffix: "+", label: "Projects shipped" },
    { value: 12, suffix: "", label: "Industries served" },
    { value: 4.9, suffix: "/5", label: "Avg. client rating" },
    { value: 6, suffix: "yrs", label: "Experience" },
  ],
  team: [
    { name: "Shafin", role: "Founder · Creative Director", initials: "S", color: "#f3e3c3" },
    { name: "Ayesha Rahman", role: "Design Lead", initials: "AR", color: "#dde3ef" },
    { name: "Daniel Okafor", role: "Engineering Lead", initials: "DO", color: "#eedaec" },
  ],
};

export const meta = {
  home: {
    title: "Shafin — Crafting digital experiences with intent",
    description:
      "Shafin is a multidisciplinary designer & developer crafting bold brands, websites and digital products.",
  },
  projects: {
    title: "Selected Works — Shafin",
    description: "A curated selection of recent brand identity, web and product design projects.",
  },
  about: {
    title: "About — Shafin",
    description: "The person behind the work — principles, process and the team.",
  },
  getStarted: {
    title: "Get Started — Shafin",
    description: "Tell me about your project. Let's build something people remember.",
  },
  privacy: {
    title: "Privacy Policy — Shafin",
    description: "How Shafin handles and protects your personal data.",
  },
  terms: {
    title: "Terms & Conditions — Shafin",
    description: "The terms that govern the use of this website and services.",
  },
};
