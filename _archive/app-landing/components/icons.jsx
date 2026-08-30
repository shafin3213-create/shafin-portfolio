import {
  Moon,
  Footprints,
  Timer,
  Activity,
  Sparkles,
  Flower2,
  Droplets,
  BookOpen,
  Plane,
  Umbrella,
  CalendarDays,
  HeartHandshake,
  PauseCircle,
  ListTodo,
  Coffee,
  MoonStar,
  BellOff,
  Accessibility,
  Briefcase,
  GraduationCap,
  Laptop,
  Users,
  ListOrdered,
  PieChart,
  HeartPulse,
  Check,
  Star,
  Play,
  ChevronRight,
  ArrowRight,
  Mail,
  Apple,
  Bell,
  Leaf,
} from "lucide-react";

/* Brand icons were removed from lucide-react (v1.x), so they're drawn inline. */
function Instagram({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Linkedin({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Facebook({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Twitter({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

const map = {
  Moon,
  Footprints,
  Timer,
  Activity,
  Sparkles,
  Flower2,
  Droplets,
  BookOpen,
  Plane,
  Umbrella,
  CalendarDays,
  HeartHandshake,
  PauseCircle,
  ListTodo,
  Coffee,
  MoonStar,
  BellOff,
  Accessibility,
  Briefcase,
  GraduationCap,
  Laptop,
  Users,
  ListOrdered,
  PieChart,
  HeartPulse,
  Check,
  Star,
  Play,
  ChevronRight,
  ArrowRight,
  Mail,
  Apple,
  Bell,
  Leaf,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
};

/** Resolves a string icon name (from data.js) to a Lucide icon. */
export default function Icon({ name, size = 20, strokeWidth = 1.8, ...props }) {
  const C = map[name] || Sparkles;
  return <C size={size} strokeWidth={strokeWidth} {...props} />;
}
