import {
  CheckCircle,
  Zap,
  Users,
  Shield,
  Star,
  ArrowRight,
} from "lucide-react";

export const features = [
  {
    icon: CheckCircle,
    title: "Kanban Boards",
    description:
      "Drag and drop tasks across customizable columns. Real-time sync keeps everyone on the same page.",
    color: "primary" as const,
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Invite members, assign roles, comment on tasks. Work together seamlessly.",
    color: "violet" as const,
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 compliant, end-to-end encryption, SSO, and granular permissions.",
    color: "cyan" as const,
  },
  {
    icon: Zap,
    title: "AI-Powered Insights",
    description:
      "Smart suggestions, automated workflows, and predictive analytics.",
    color: "orange" as const,
  },
  {
    icon: Star,
    title: "Beautiful Reports",
    description: "Stunning charts and dashboards. Export with one click.",
    color: "green" as const,
  },
  {
    icon: ArrowRight,
    title: "API & Integrations",
    description: "Connect with Slack, GitHub, Figma, and 200+ tools.",
    color: "pink" as const,
  },
];

export const colorMap: Record<
  string,
  { bg: string; text: string; border: string; glow: string; bar: string }
> = {
  primary: {
    bg: "bg-primary/10 group-hover:bg-primary/15",
    text: "text-primary",
    border: "border-primary/20 group-hover:border-primary/40",
    glow: "group-hover:shadow-primary/10",
    bar: "bg-primary",
  },
  violet: {
    bg: "bg-violet-500/10 group-hover:bg-violet-500/15",
    text: "text-violet-500",
    border: "border-violet-500/20 group-hover:border-violet-500/40",
    glow: "group-hover:shadow-violet-500/10",
    bar: "bg-violet-500",
  },
  cyan: {
    bg: "bg-cyan-500/10 group-hover:bg-cyan-500/15",
    text: "text-cyan-500",
    border: "border-cyan-500/20 group-hover:border-cyan-500/40",
    glow: "group-hover:shadow-cyan-500/10",
    bar: "bg-cyan-500",
  },
  orange: {
    bg: "bg-orange-500/10 group-hover:bg-orange-500/15",
    text: "text-orange-500",
    border: "border-orange-500/20 group-hover:border-orange-500/40",
    glow: "group-hover:shadow-orange-500/10",
    bar: "bg-orange-500",
  },
  green: {
    bg: "bg-green-500/10 group-hover:bg-green-500/15",
    text: "text-green-500",
    border: "border-green-500/20 group-hover:border-green-500/40",
    glow: "group-hover:shadow-green-500/10",
    bar: "bg-green-500",
  },
  pink: {
    bg: "bg-pink-500/10 group-hover:bg-pink-500/15",
    text: "text-pink-500",
    border: "border-pink-500/20 group-hover:border-pink-500/40",
    glow: "group-hover:shadow-pink-500/10",
    bar: "bg-pink-500",
  },
};
export const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at TechFlow",
    quote:
      "SaaSify cut our delivery time by 60%. The Kanban boards are addictive.",
    avatar: "https://i.pravatar.cc/80?u=sarah",
    rating: 5,
    color: "from-primary to-violet-500",
  },
  {
    name: "Marcus Rivera",
    role: "PM at BuildRight",
    quote:
      "Finally, a project tool that doesn't feel like work. My team actually uses it!",
    avatar: "https://i.pravatar.cc/80?u=marcus",
    rating: 5,
    color: "from-emerald-400 to-cyan-400",
  },
  {
    name: "Emily Park",
    role: "Design Lead at PixelCraft",
    quote:
      "The animations and micro-interactions make everyday tasks feel delightful.",
    avatar: "https://i.pravatar.cc/80?u=emily",
    rating: 5,
    color: "from-violet-500 to-pink-500",
  },
  {
    name: "James Wilson",
    role: "Founder at StartupOS",
    quote:
      "We switched from 3 tools to just SaaSify. Best decision this quarter.",
    avatar: "https://i.pravatar.cc/80?u=james",
    rating: 5,
    color: "from-orange-400 to-rose-500",
  },
  {
    name: "Aisha Patel",
    role: "VP Engineering at ScaleUp",
    quote:
      "The API integrations saved us months of custom development. Incredible.",
    avatar: "https://i.pravatar.cc/80?u=aisha",
    rating: 5,
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "David Kim",
    role: "Product Lead at NexGen",
    quote:
      "Our productivity skyrocketed. The analytics dashboard is pure gold.",
    avatar: "https://i.pravatar.cc/80?u=david",
    rating: 5,
    color: "from-pink-400 to-rose-500",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    features: [
      "Up to 5 projects",
      "3 team members",
      "Basic Kanban boards",
      "Community support",
    ],
    cta: "Get started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    features: [
      "Unlimited projects",
      "Unlimited members",
      "Advanced analytics",
      "Priority support",
      "Custom workflows",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Dedicated support",
      "SLA guarantee",
      "Custom integrations",
    ],
    cta: "Contact sales",
    popular: false,
  },
];
