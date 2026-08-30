/* ============================================================
   HABITLINE — Site content
   Edit everything here. All sections read from this one file.
   ============================================================ */

export const site = {
  name: "Habitline",
  tagline: "Stay on top of your habits",
  newsletter: "No spam. Just simple advice for staying consistent.",
  credit: "Designed by Habitline · Powered by Next.js",
  socials: [
    { label: "Instagram", icon: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", icon: "Linkedin", href: "https://linkedin.com" },
    { label: "Facebook", icon: "Facebook", href: "https://facebook.com" },
    { label: "X", icon: "Twitter", href: "https://x.com" },
  ],
};

/* ---------------- Nav ---------------- */
export const nav = {
  links: [
    { label: "What's inside", href: "#features" },
    { label: "Use case", href: "#use-case" },
    { label: "Metrics", href: "#metrics" },
    { label: "Smart Assist", href: "#smart-assist" },
  ],
};

/* ---------------- Hero ---------------- */
export const hero = {
  badge: "New · A calmer way to build habits",
  title: ["Build habits", "that actually"],
  titleHighlight: "stick",
  subtitle: "You see the right habits at the right time so your day never feels crowded.",
  primaryCta: "Start tracking for free",
  secondaryCta: "Watch demo",
  marqueePrefix: "Used by people to improve routines",
  hashtags: ["#Founders", "#Students", "#Busy parents", "#Remote teams"],
};

/* Habit photo-cards scattered behind/around the hero text */
export const heroHabits = [
  { label: "Phone off by 10:30", icon: "Moon", from: "#cfe3d6", to: "#9cc6aa" },
  { label: "Morning walk", icon: "Footprints", from: "#dbe6c9", to: "#a9c489" },
  { label: "Focus session", icon: "Timer", from: "#d7e6ee", to: "#93b7cc" },
  { label: "Stretch for 5 minutes", icon: "Activity", from: "#f2e2d2", to: "#d3a97c" },
  { label: "Clean workspace", icon: "Sparkles", from: "#e9dfe8", to: "#b89bb6" },
  { label: "Meditate", icon: "Flower2", from: "#dce7d3", to: "#a2bf92" },
  { label: "Track water", icon: "Droplets", from: "#d8e4ef", to: "#8fb2d1" },
  { label: "Write journal", icon: "BookOpen", from: "#efe0da", to: "#d0a194" },
];

/* ---------------- Kinetic / scroll-scrubbed sentence ---------------- */
export const kinetic = {
  words:
    "Build steady daily habits with a layout that keeps your mornings, evenings, and focus simple to follow.",
  statLabel: "Used by people to improve routines",
  hashtags: ["#Founders", "#Students", "#Busy parents", "#Remote teams"],
};

/* ---------------- Features ---------------- */
export const features = {
  eyebrow: "Habits with structure",
  title: "A layout that keeps your day clear.",
  intro:
    "The clearest way to stay consistent. See exactly what's next, why it matters, and how your week is shaping up — all in one calm view.",
  items: [
    {
      id: "streaks",
      eyebrow: "Flexible streak rules",
      title: "Mistakes don't wipe out your progress.",
      desc: "Traditional habit trackers are too rigid. Miss one day and your 50-day streak is gone forever.",
      chips: [
        { label: "Travel Mode Active", icon: "Plane" },
        { label: "Sick Day Allowance", icon: "Umbrella" },
        { label: "Weekend Flexibility", icon: "CalendarDays" },
        { label: "Rest Day Credit", icon: "HeartHandshake" },
        { label: "Pause Streak Option", icon: "PauseCircle" },
      ],
    },
    {
      id: "planner",
      eyebrow: "Smart daily planner",
      title: "The right habits, at the right time.",
      desc: "A simple view that shows only the habits that match your current time of day.",
      planner: {
        greeting: "Good Morning!",
        date: "Tuesday, 25 Nov",
        completion: "15% Completion",
        items: [
          { time: "07:30 AM", label: "Morning walk", meta: "15 minutes" },
          { time: "09:00 AM", label: "Drink 3 glasses of water", meta: "before 11:00 AM" },
          { time: "10:00 AM", label: "Deep work session", meta: "60 minutes" },
          { time: "11:30 AM", label: "Read 10 pages", meta: "30 minutes" },
          { time: "05:00 PM", label: "Stretch routine", meta: "10 minutes" },
          { time: "10:00 PM", label: "Plan tomorrow", meta: "5 minutes" },
        ],
      },
    },
    {
      id: "stacks",
      eyebrow: "Routine stacks",
      title: "Group habits into simple blocks.",
      desc: "Group habits into simple blocks so your day feels organized instead of scattered.",
      cta: "Start your routine now",
      caption: "Simple blocks help you stay on track without thinking.",
    },
    {
      id: "reflection",
      eyebrow: "Weekly reflection",
      title: "See what's working, gently.",
      desc: "A clear summary of your week that highlights what improved and what needs adjusting.",
      rings: [
        { label: "Workout", value: 86 },
        { label: "Meditation", value: 72 },
        { label: "Reading", value: 94 },
      ],
      tiles: [
        { label: "Streaks completed", value: "12", note: "3 streaks improved" },
        { label: "Focused sessions", value: "07", note: "Total time: 4h 20m" },
      ],
    },
    {
      id: "reminders",
      eyebrow: "Gentle reminders",
      title: "Nudges, not nagging.",
      desc: "Short, calm nudges that help you stay consistent without pushing too hard.",
      toast: {
        time: "8:30 PM · Evening Wind-Down",
        title: "Take a 5-minute break",
        body: "Time to stretch and refresh before your next task.",
      },
      reminders: [
        { label: "Stretch for 2 minutes", icon: "Activity" },
        { label: "Review your next task", icon: "ListTodo" },
        { label: "Take a 5-minute break", icon: "Coffee" },
        { label: "Plan the next day", icon: "CalendarDays" },
        { label: "Evening reset", icon: "MoonStar" },
        { label: "Drink a glass of water", icon: "Droplets" },
        { label: "Clear your desk", icon: "Sparkles" },
        { label: "Silence notifications", icon: "BellOff" },
        { label: "Posture check", icon: "Accessibility" },
      ],
    },
  ],
};

/* ---------------- Use case ---------------- */
export const useCase = {
  eyebrow: "Fits every lifestyle",
  title: "Adapted for the way you live and work.",
  tabs: [
    { label: "Professionals", icon: "Briefcase" },
    { label: "Students", icon: "GraduationCap" },
    { label: "Remote workers", icon: "Laptop" },
    { label: "Busy parents", icon: "Users" },
  ],
  descriptions: [
    "For anyone handling long workdays, shifting priorities, and tight deadlines.",
    "Built for packed schedules — classes, deadlines and study blocks, all in one place.",
    "Made for fluid days with no fixed office hours and habits that adapt to you.",
    "Designed for the unpredictable — short windows, interrupted plans, quick wins.",
  ],
  stat: { value: "87%", label: "Weekly consistency" },
  hashtags: [
    "#fitness enthusiasts",
    "#creatives",
    "#entrepreneurs",
    "#freelancers",
    "#new habit builders",
    "#deep-work lovers",
  ],
};

/* ---------------- Achievements (testimonial cards) ---------------- */
export const achievements = {
  eyebrow: "What users are achieving with Habitline",
  avatars: [
    { initials: "MK", color: "#7fb89a" },
    { initials: "DG", color: "#f0b27a" },
    { initials: "AL", color: "#8fb2d1" },
    { initials: "PS", color: "#b89bb6" },
  ],
  trust: "Trusted worldwide",
  cards: [
    { name: "Maya", role: "Student", stat: "21-day", text: "streak completed using Habitline" },
    { name: "Daniel Gray", role: "Founder", stat: "87%", text: "Improved weekly consistency" },
    { name: "Aaron Lee", role: "Remote Engineer", text: "Stopped breaking habits on weekends after switching to Habitline" },
    { name: "Priya", role: "Busy Parent", stat: "40", text: "focus sessions logged this month with Routine Stacks" },
    { name: "Leo", role: "Creative Professional", stat: "10", text: "Days hit hydration goals" },
    { name: "Ramya", role: "Software Developer", text: "Finally keeps his day organized with routine-based habit groups" },
  ],
};

/* ---------------- Metrics ---------------- */
export const metrics = {
  eyebrow: "Real habits, real numbers",
  headline: "62,000+",
  headlineLabel: "Check-ins logged last month",
  counters: [
    { value: 92, suffix: "%", label: "Faster AI execution", note: "vs. manual planning" },
    { value: 14, suffix: "", label: "Sessions completed on average", note: "per active user, weekly" },
    { value: 38, suffix: "+", label: "Countries with active Habitline users", note: "and counting" },
  ],
};

/* ---------------- Smart assist ---------------- */
export const smartAssist = {
  eyebrow: "Smarter habits, less thinking",
  title: "AI suggestions that adjust to your day.",
  link: "See how suggestions work",
  cards: [
    {
      title: "Morning walk",
      desc: "Suggests the best time to remind you.",
      icon: "Footprints",
      pos: { top: "2%", left: "-4%" },
    },
    {
      title: "Habit Priorities",
      desc: "Reorders habits on busy days.",
      icon: "ListOrdered",
      pos: { top: "24%", right: "-4%" },
    },
    {
      title: "Routine Insights",
      desc: "Highlights what's working and what's slipping.",
      icon: "PieChart",
      pos: { bottom: "20%", left: "-6%" },
    },
    {
      title: "Recovery Suggestion",
      desc: "Helps you recover when you miss a day.",
      icon: "HeartPulse",
      pos: { bottom: "2%", right: "-3%" },
    },
  ],
};

/* ---------------- Video reviews ---------------- */
export const videoReviews = {
  rating: "4.5/5",
  ratingStars: 5,
  ratingLabel: "Trusted by 1582+ users",
  videos: [
    { name: "Marcus Reed", role: "Fitness Instructor", initials: "MR", color: "#7fb89a" },
    { name: "Aisha Khan", role: "Digital Marketer", initials: "AK", color: "#f0b27a" },
    { name: "Olivia Park", role: "Project Manager", initials: "OP", color: "#8fb2d1" },
    { name: "Ryan Cooper", role: "Software Developer", initials: "RC", color: "#b89bb6" },
  ],
  reviews: [
    { quote: "Habitline made my mornings feel manageable again.", name: "Maya Zong", role: "Student", initials: "MZ", color: "#7fb89a" },
    { quote: "The weekly insights are what sold me. They show exactly where I fall off and help me adjust without feeling guilty or overwhelmed.", name: "Daniel Perez", role: "Software Engineer", initials: "DP", color: "#8fb2d1" },
    { quote: "This is the first habit app that doesn't overwhelm me. Everything feels calm, structured, and intentional.", name: "Andre Lewis", role: "University Student", initials: "AL", color: "#b89bb6" },
    { quote: "I used to ignore reminders from other apps, but these feel calm and well-timed. It's like the app knows when I'm actually able to do something.", name: "Ethan Miller", role: "Gym Trainer", initials: "EM", color: "#f0b27a" },
    { quote: "Focus blocks changed the way I work. I get more done in two hours now than what used to take half a day.", name: "Laura Kim", role: "Product Designer", initials: "LK", color: "#9cc6aa" },
    { quote: "The simple visuals and progress cues make it easy to stay consistent every day.", name: "Kevin Brooks", role: "Fitness Coach", initials: "KB", color: "#d3a97c" },
    { quote: "I actually stick to my routines now. Small steps finally add up.", name: "Priya Shah", role: "Marketing Specialist", initials: "PS", color: "#93b7cc" },
    { quote: "Feels tailored to my day and keeps me motivated.", name: "Sofia Martinez", role: "UX Researcher", initials: "SM", color: "#a2bf92" },
  ],
};

/* ---------------- FAQ ---------------- */
export const faq = {
  eyebrow: "Common questions",
  title: "Frequently asked questions",
  contactLabel: "Can't find your answer?",
  contactCta: "Contact us",
  items: [
    {
      q: "How many habits can I track?",
      a: "You can track as many as you want, but most users keep 5–8 habits for better consistency.",
    },
    {
      q: "Do reminders work across all devices?",
      a: "Yes. Your habits, streaks and reminders sync instantly across iPhone, iPad and Android, so the right nudge shows up wherever you are.",
    },
    {
      q: "What happens if I miss a day?",
      a: "Nothing is lost. Flexible streak rules mean travel, sick days and busy weekends don't erase your progress — your streak pauses gracefully and picks up where you left off.",
    },
    {
      q: "Can I create routines for different times of day?",
      a: "Absolutely. Build morning, midday and evening routine stacks, and Habitline will only surface the habits that match your current time of day.",
    },
    {
      q: "Is Habitline free to use?",
      a: "Yes — the core tracker is free. A Premium plan adds Smart Assist suggestions, deeper weekly insights and unlimited routine stacks.",
    },
  ],
};

/* ---------------- Final CTA ---------------- */
export const finalCta = {
  eyebrow: "Get started",
  title: "Build better habits with less effort.",
  subtitle: "Track what matters, stay organized, and improve at your own pace.",
  qrLabel: "Scan the QR code to download the app",
};

/* ---------------- Footer ---------------- */
export const footer = {
  blurb: site.tagline,
  columns: [
    {
      heading: "Quick links",
      links: [
        { label: "Features", href: "#features" },
        { label: "Use Cases", href: "#use-case" },
        { label: "Social proof", href: "#achievements" },
        { label: "Numbers", href: "#metrics" },
        { label: "AI Suggestions", href: "#smart-assist" },
      ],
    },
    {
      heading: "Pages",
      links: [
        { label: "About", href: "#" },
        { label: "Waitlist", href: "#" },
        { label: "Changelog", href: "#" },
        { label: "404", href: "/404" },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "FAQs", href: "#faq" },
        { label: "Contact", href: "mailto:hello@habitline.app" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-conditions" },
      ],
    },
  ],
};

export const meta = {
  home: {
    title: "Habitline — Build habits that actually stick",
    description:
      "The calm habit tracker. See the right habits at the right time so your day never feels crowded.",
  },
  privacy: {
    title: "Privacy Policy — Habitline",
    description: "How Habitline handles and protects your personal data.",
  },
  terms: {
    title: "Terms & Conditions — Habitline",
    description: "The terms that govern the use of Habitline.",
  },
};
