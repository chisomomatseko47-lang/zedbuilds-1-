
import { 
  Palette, 
  Globe, 
  Layers, 
  MessageSquare, 
  Share2, 
  Smartphone 
} from "lucide-react";

export const THEMES = {
  dark: {
    bg: "#080B14",
    bgN: 0x080B14,
    bgSecondary: "#0F1320",
    border: "#1A2035",
    emerald: "#00E5A0",
    emeraldN: 0x00E5A0,
    copper: "#FF7A35",
    copperN: 0xFF7A35,
    white: "#F4F6FF",
    text: "#F4F6FF",
    muted: "#8892AA",
    emeraldGlow: "rgba(0, 229, 160, 0.28)",
    copperGlow: "rgba(255, 122, 53, 0.28)",
  },
  light: {
    bg: "#F8FAFC",
    bgN: 0xF8FAFC,
    bgSecondary: "#FFFFFF",
    border: "#E2E8F0",
    emerald: "#059669",
    emeraldN: 0x059669,
    copper: "#EA580C",
    copperN: 0xEA580C,
    white: "#FFFFFF",
    text: "#0F172A",
    muted: "#64748B",
    emeraldGlow: "rgba(5, 150, 105, 0.2)",
    copperGlow: "rgba(234, 88, 12, 0.2)",
  }
};

export const COLORS = THEMES.dark; // Default for backward compatibility if needed

export const PROCESS = [
  { step: "01", title: "Discovery", desc: "We dive deep into your business goals, target audience, and technical needs." },
  { step: "02", title: "Design", desc: "High-fidelity UI/UX and brand systems designed for global impact." },
  { step: "03", title: "Build", desc: "Clean code and smart automations built for speed and reliability." },
  { step: "04", title: "Optimize", desc: "Post-launch support and performance scaling for long-term growth." },
];

export const PORTFOLIO = [
  { 
    title: "EcoZambia App", 
    category: "Mobile Build", 
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600",
    description: "Low-bandwidth mobile app for sustainable farming tracking."
  },
  { 
    title: "Chilanga Brand", 
    category: "Identity", 
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600",
    description: "Complete visual identity for a premium logistics provider."
  },
  { 
    title: "MarketBot", 
    category: "Automation", 
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=600",
    description: "WhatsApp engine handling 2k+ daily orders for copper traders."
  }
];

export const SERVICES = [
  {
    id: "brand",
    category: "Design",
    title: "Brand Identity",
    description: "Logos, colour systems, and brand guidelines that make your business impossible to ignore.",
    icon: <Palette size={32} />,
  },
  {
    id: "web",
    category: "Build",
    title: "Website Development",
    description: "Fast, mobile-first websites built to convert visitors into paying customers.",
    icon: <Globe size={32} />,
  },
  {
    id: "ux",
    category: "Design",
    title: "UI/UX Design",
    description: "Interfaces that feel intuitive and look premium — designed in Figma, built to spec.",
    icon: <Layers size={32} />,
  },
  {
    id: "wa",
    category: "Automate",
    title: "WhatsApp Automation",
    description: "Smart bots handling orders, bookings, and FAQs so your business runs 24/7.",
    icon: <MessageSquare size={32} />,
    isSpecial: true,
  },
  {
    id: "social",
    category: "Design",
    title: "Social Media",
    description: "Scroll-stopping graphics and content that grow your audience and drive engagement.",
    icon: <Share2 size={32} />,
  },
  {
    id: "mobile",
    category: "Build",
    title: "Mobile App Development",
    description: "Lightweight, powerful apps for Android & iOS — built for African networks.",
    icon: <Smartphone size={32} />,
    isSpecial: true,
  },
];

export const PRICING = [
  {
    tier: "Starter",
    price: "K1,500",
    usd: "~$55",
    desc: "For businesses just getting online.",
    features: ["Logo & brand colours", "Social media setup", "Brand guideline doc", "2 revision rounds", "48hr delivery"],
  },
  {
    tier: "Growth",
    price: "K4,500",
    usd: "~$165",
    desc: "The full digital presence package.",
    features: ["5-page website", "WhatsApp bot setup", "Full brand identity", "Social templates", "SEO setup", "3 mo support"],
    isPopular: true,
  },
  {
    tier: "Premium",
    price: "K8,000+",
    usd: "~$295+",
    desc: "For businesses ready to dominate.",
    features: ["Custom web or mobile app", "Full automation stack", "Retainer option", "Analytics dashboard", "Priority support", "Unlimited revisions"],
  },
];
