"use client";

import {
  CheckCircle,
  Zap,
  Users,
  Shield,
  Star,
  ArrowRight,
} from "lucide-react";
import FeatureCard from "./feature-card";

const features = [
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

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-400">
              ship faster
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful features that make project management feel effortless.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
