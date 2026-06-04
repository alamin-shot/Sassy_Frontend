// frontend/src/components/landing/pricing-card.tsx
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/shared/ui/button";
import { Check, Crown, Sparkles, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Starter: Zap,
  Pro: Crown,
  Enterprise: Sparkles,
};

const glowMap: Record<string, string> = {
  Starter: "from-blue-500/20 to-cyan-500/20",
  Pro: "from-primary/30 to-violet-500/30",
  Enterprise: "from-amber-500/20 to-orange-500/20",
};

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  popular: boolean;
  isActive: boolean;
  onHover: (name: string | null) => void;
}

export default function PricingCard({
  name,
  price,
  period,
  features,
  cta,
  popular,
  isActive,
  onHover,
}: PricingCardProps) {
  const Icon = iconMap[name] || Zap;

  return (
    <motion.div
      onMouseEnter={() => onHover(name)}
      onMouseLeave={() => onHover(null)}
      animate={{
        scale: isActive ? 1.04 : 1,
        y: isActive ? -8 : 0,
        borderColor: isActive
          ? "rgba(99,102,241,0.5)"
          : "rgba(255,255,255,0.1)",
      }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
      className="relative rounded-2xl border bg-card/60 backdrop-blur-sm p-6 cursor-pointer overflow-hidden flex flex-col"
    >
      {/* Hover glow orb */}
      <div
        className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${glowMap[name]} blur-[60px] transition-opacity duration-500 pointer-events-none ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Popular badge */}
      {popular && (
        <div className="absolute top-1 left-1/2 -translate-x-1/2">
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-primary to-violet-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg shadow-primary/30"
          >
            <Crown className="h-3 w-3" />
            Most popular
          </motion.span>
        </div>
      )}

      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${glowMap[name]} flex items-center justify-center mb-5 border border-white/10 transition-all duration-500 ${
          isActive ? "scale-110 shadow-lg" : ""
        }`}
      >
        <Icon className="h-6 w-6 text-white" />
      </div>

      {/* Name & Price */}
      <h3 className="font-semibold text-lg mb-1">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        {period && (
          <span className="text-muted-foreground text-sm ml-1">{period}</span>
        )}
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check
              className={`h-4 w-4 mt-0.5 flex-shrink-0 transition-colors duration-300 ${
                isActive ? "text-primary" : "text-green-500"
              }`}
            />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      {/* CTA — pushed to bottom */}
      <div className="flex-1" />
      <Link href={cta === "Contact sales" ? "/contact" : "/register"}>
        <Button
          variant={popular ? "glow-blue" : "outline"}
          className="w-full group"
        >
          {cta}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Button>
      </Link>
    </motion.div>
  );
}
