"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import PricingCard from "./pricing-card";
import { plans } from "./landingData";

export default function PricingSection() {
  const [activePlan, setActivePlan] = useState<string | null>(null);

  return (
    <section id="pricing" className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Simple pricing, no surprises
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Start free, upgrade when you&apos;re ready.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <PricingCard
              key={plan.name}
              {...plan}
              isActive={activePlan === plan.name}
              onHover={setActivePlan}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
