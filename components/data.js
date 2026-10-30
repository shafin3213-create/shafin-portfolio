/* ============================================================
   SHAFIN® — Site content
   Edit everything here. All pages read from this single file.
   ============================================================ */

export const site = {
  name: "Shafin",
  legalName: "Shafin",
  tagline: "Digital Creator | Tech & E-Commerce Strategist | Student",
  email: "hello@shafin.design", // TODO: swap in your real email (one line)
  location: "Tangail, Dhaka, Bangladesh — open to working worldwide",
  availability: "Open to projects & collaborations",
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
  metaLine: "Student · Digital Creator · Tangail, Dhaka",
  statusLabel: site.availability,
  words: [
    { text: "Driven" },
    { text: "student &" },
    { text: "digital", accent: true },
    { text: "creator." },
  ],
  tagline:
    "I'm Shafin (SHA FiN) — a highly driven, self-motivated student and tech innovator from Tangail, Dhaka. Just completed my SSC in 2026 with top-class grades, and building my future on discipline, consistent effort and continuous learning.",
  primaryCta: { label: "Let's work together", href: "/get-started" },
  secondaryCta: { label: "See my projects", href: "/projects" },
  scrollLabel: "Scroll to explore",
};

/* ---------------- Projects ---------------- */
export const projects = [
  {
    id: "ecobloom",
    title: "EcoBloom Gardens",
    category: "Web & E-commerce",
    year: "2026",
    description:
      "An online home for a gardening business — landscaping services, plant sales and gardening workshops. I helped establish the site and the sales channel end to end.",
    art: { from: "#dbe9d3", to: "#7fae6a", glyph: "E" },
  },
  {
    id: "bookflow",
    title: "BookFlow",
    category: "AI Web App",
    year: "2026",
    description:
      "An AI-powered PDF summarizer at smartbookflow.vercel.app — its mission is to give you your time back. Upload a document, get the insight without the reading.",
    art: { from: "#dde3ef", to: "#7d8fc1", glyph: "B" },
    image: "/images/bookflow-cover.png",
    href: "https://smartbookflow.vercel.app",
    external: true,
  },
  {
    id: "climaxvault",
    title: "ClimaxVault",
    category: "Personal Project",
    year: "2026",
    description:
      "My personal project site — a sandbox for web development practice where I experiment, ship and learn in public.",
    art: { from: "#e5e3f0", to: "#8f87c4", glyph: "C" },
    image: "/images/climaxvault.png",
  },
  {
    id: "cinematic",
    title: "Cinematic Visual Series",
    category: "AI Content & Video",
    year: "2026",
    description:
      "AI-driven concept art and video — I designed detailed prompts to generate photo-real race car team garages and team uniforms, and worked on atmospheric portrait renders.",
    art: { from: "#f2d8c0", to: "#cf7a45", glyph: "A" },
  },
  {
    id: "chemistry",
    title: "Chemistry Practical #26",
    category: "Academic Research",
    year: "2026",
    description:
      "Hands-on lab work for the national curriculum — I documented and analyzed experiment #26 in detail, showing the academic rigor I bring to everything.",
    art: { from: "#d8e8e4", to: "#5f9e93", glyph: "26" },
  },
  {
    id: "strategy",
    title: "Strategy & Collab Docs",
    category: "Strategy & Planning",
    year: "2026",
    description:
      "Foundational strategy briefs — user goals, target audiences and feature outlines — created for client web projects. Planning that makes collaboration smooth.",
    art: { from: "#ece6d8", to: "#a89a6b", glyph: "S" },
  },
];

/* ---------------- Principles ---------------- */
export const principles = [
  {
    num: "01",
    title: "Discipline",
    text: "I believe discipline and consistent effort build real skills over time. Showing up daily beats talent that only shows up sometimes.",
  },
  {
    num: "02",
    title: "Continuous learning",
    text: "School taught me how to learn — and I apply it everywhere. I'm always exploring new tools, especially AI, to work smarter and grow faster.",
  },
  {
    num: "03",
    title: "Build & ship",
    text: "Ideas become real when you build them. I love coding and creating digital projects that people can actually use.",
  },
];

/* ---------------- Skills ---------------- */
export const services = [
  {
    num: "01",
    title: "STEM & Academics",
    desc: "Advanced math, physics, chemistry and biology under the Dhaka Board — always in the top 3 of my class, with detailed lab documentation like Chemistry Practical #26.",
  },
  {
    num: "02",
    title: "Digital Content & AI",
    desc: "Crafting detailed AI prompts for photo-real portraits and cinematic scenes; video editing with CapCut (advanced templates) and Wisecut (auto subtitles, silence removal, audio balance); Canva-certified graphic design.",
  },
  {
    num: "03",
    title: "E-commerce & Business",
    desc: "Online sourcing on Alibaba, AliExpress and 1688; logistics with MoveOn Global; selling on TikTok and Facebook Marketplace.",
  },
  {
    num: "04",
    title: "ERP & Databases",
    desc: "Setting up and configuring Odoo business-management instances for real operations.",
  },
  {
    num: "05",
    title: "Technical & Electronics",
    desc: "DIY hardware — LED strip repair, home automation troubleshooting, biometric access systems — plus Google Cloud Observability (OpenTelemetry logs, Cloud Logging, Cloud Monitoring).",
  },
];

/* ---------------- Tools (endless marquee) ---------------- */
export const tools = [
  { name: "CapCut", serif: false },
  { name: "Wisecut", serif: true },
  { name: "Canva", serif: false },
  { name: "Odoo", serif: true },
  { name: "Google Cloud", serif: false },
  { name: "Notion", serif: true },
  { name: "Evernote", serif: false },
  { name: "Alibaba", serif: true },
  { name: "1688", serif: false },
  { name: "MoveOn Global", serif: false },
  { name: "TikTok", serif: true },
  { name: "Facebook Marketplace", serif: false },
];

/* ---------------- Live By Proof (horizontal video showcase) ---------------- */
export const liveByProof = [
  { id: 1, videoSrc: "/videos/live-by/1.mp4", posterSrc: "/images/live-by/1-poster.jpg", caption: "" },
  { id: 2, videoSrc: "/videos/live-by/2.mp4", posterSrc: "/images/live-by/2-poster.jpg", caption: "" },
  { id: 3, videoSrc: "/videos/live-by/3.mp4", posterSrc: "/images/live-by/3-poster.jpg", caption: "" },
  { id: 4, videoSrc: "/videos/live-by/4.mp4", posterSrc: "/images/live-by/4-poster.jpg", caption: "" },
  { id: 5, videoSrc: "/videos/live-by/5.mp4", posterSrc: "/images/live-by/5-poster.jpg", caption: "" },
  { id: 6, videoSrc: "/videos/live-by/6.mp4", posterSrc: "/images/live-by/6-poster.jpg", caption: "" },
  { id: 7, videoSrc: "/videos/live-by/7.mp4", posterSrc: "/images/live-by/7-poster.jpg", caption: "" },
  { id: 8, videoSrc: "/videos/live-by/8.mp4", posterSrc: "/images/live-by/8-poster.jpg", caption: "" },
  { id: 9, videoSrc: "/videos/live-by/9.mp4", posterSrc: "/images/live-by/9-poster.jpg", caption: "" },
  { id: 10, videoSrc: "/videos/live-by/10.mp4", posterSrc: "/images/live-by/10-poster.jpg", caption: "" },
  { id: 11, videoSrc: "/videos/live-by/11.mp4", posterSrc: "/images/live-by/11-poster.jpg", caption: "" },
  { id: 12, videoSrc: "/videos/live-by/12.mp4", posterSrc: "/images/live-by/12-poster.jpg", caption: "" },
  { id: 13, videoSrc: "/videos/live-by/13.mp4", posterSrc: "/images/live-by/13-poster.jpg", caption: "" },
  { id: 14, videoSrc: "/videos/live-by/14.mp4?v=20260925", posterSrc: "/images/live-by/14-poster.jpg", caption: "" },
  { id: 15, videoSrc: "/videos/live-by/15.mp4", posterSrc: "/images/live-by/15-poster.jpg", caption: "" },
];

/* ---------------- FAQ ---------------- */
export const faq = [
  {
    q: "Are you available for freelance or internship work?",
    a: "Yes — I'm open to projects, collaborations and internships, especially anything around web development, e-commerce, AI content or digital strategy. Reach out through the contact form and I'll get back within a day.",
  },
  {
    q: "How do you balance studies and side projects?",
    a: "Discipline. I keep a tight schedule, use Notion to organize my learning and Evernote to capture ideas, and protect consistent blocks of time for building — weekends are for shipping.",
  },
  {
    q: "Can you work with international clients?",
    a: "Absolutely. I'm based in Tangail, Bangladesh, and I work async-friendly with clients and teams everywhere.",
  },
  {
    q: "What tools do you actually use?",
    a: "The short list: CapCut & Wisecut for video, Canva for design, Odoo for business setup, Google Cloud for monitoring, Notion & Evernote for organization — and AI tools for just about everything else.",
  },
];

/* ---------------- About ---------------- */
export const about = {
  intro: [
    "I'm Shafin — a student and digital creator from Tangail, Dhaka. I just completed my SSC in 2026 with top-class grades, and I'm obsessed with turning discipline and hard work into real skills.",
    "Academically I've always been near the top of my class, with strengths in STEM — advanced math, geometry, trigonometry, physics, chemistry and biology under the Dhaka Board, including hands-on lab documentation like Chemistry Practical #26. Beyond the classroom I love coding, learning AI tools, and creating digital projects people can actually use.",
  ],
  stats: [
    { value: "Top 3", suffix: "", label: "of my class, always", showcaseKey: "topShowcase" },
    { value: 2026, suffix: "", label: "SSC — nearly top-class grades", showcaseKey: "sscShowcase" },
    { value: 6, suffix: "+", label: "projects built & shipped" },
    { value: 10, suffix: "+", label: "tools across STEM, AI & e-commerce" },
  ],
  sscShowcase: {
    value: 2026,
    title: "SSC 2026",
    label: "SSC — nearly top-class grades",
    bubbles: ["Physics 95", "Math 92", "Higher Math 91", "Chemistry 91"],
    image: "/images/ssc-2026-result.png",
    alt: "SSC 2026 academic result",
  },
  topShowcase: {
    value: "Top 3",
    title: "Top 3 in Class",
    label: "of my class, always",
    bubbles: [],
    image: "/images/top3-award.png",
    alt: "Top 3 class rank recognition",
  },
  credentials: [
    {
      name: "Canva Essentials",
      role: "Canva Certification — ID BDEDUCPRO2024002",
      initials: "C",
      color: "#dbe9d3",
    },
    {
      name: "Max Business School",
      role: "Mentored by Scott Max — web development & digital strategy",
      initials: "M",
      color: "#dde3ef",
    },
    {
      name: "Passive Journal",
      role: "Self-learning & productivity community",
      initials: "P",
      color: "#f2d8c0",
    },
  ],
};

/* ---------------- Interests ---------------- */
export const interests = [
  {
    num: "01",
    title: "Reading list",
    text: "I enjoy books on growth and money — Atomic Habits (habit-building), Rich Dad Poor Dad (financial literacy), The Psychology of Money, and Read People Like a Book.",
  },
  {
    num: "02",
    title: "Sports & motorsport",
    text: "Football, badminton and more — with a serious love for Formula 1 and Scuderia Ferrari.",
  },
  {
    num: "03",
    title: "Digital media",
    text: "I stream tech podcasts and use Evernote and Notion to organize everything I'm learning.",
  },
];

/* ---------------- Meta / SEO ---------------- */
export const meta = {
  home: {
    title: "Shafin (SHA FiN) — Digital Creator & Tech Strategist",
    description:
      "Portfolio of Shafin (SHA FiN), a top-performing student and digital creator from Bangladesh. Skills in AI content, e-commerce, web development and creative media.",
    keywords:
      "Shafin, SHA FiN, digital creator, tech enthusiast, e-commerce strategist, AI content, Bangladesh student portfolio, web development, Canva certified",
  },
  projects: {
    title: "Projects — Shafin (SHA FiN)",
    description:
      "A selection of projects by Shafin — EcoBloom Gardens, BookFlow, ClimaxVault, an AI visual series, chemistry practicals and strategy docs.",
  },
  about: {
    title: "About — Shafin (SHA FiN)",
    description:
      "Shafin is a student and digital creator from Tangail, Bangladesh — discipline, continuous learning and building in public.",
  },
  getStarted: {
    title: "Get Started — Shafin (SHA FiN)",
    description:
      "Tell Shafin about your project or idea. Let's build something people remember.",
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
