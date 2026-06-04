// frontend/src/components/landing/cta-section.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/shared/ui/button";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import Link from "next/link";
import CtaAnimation from "./cta-animation";

export default function CtaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/15 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[120px] animate-pulse-slower" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse-slower" />
      </div>

      {/* Floating stars */}
      <Star className="absolute top-1/4 left-[10%] h-3 w-3 text-primary/30 animate-float" />
      <Star className="absolute top-1/3 right-[15%] h-4 w-4 text-violet-400/30 animate-float animation-delay-1000" />
      <Star className="absolute bottom-1/4 left-[20%] h-3 w-3 text-cyan-400/30 animate-float animation-delay-2000" />
      <Star className="absolute bottom-1/3 right-[10%] h-5 w-5 text-primary/25 animate-float animation-delay-3000" />

      <div ref={ref} className="max-w-4xl mx-auto text-center relative">
        {/* Orbiting ring */}
        <div>
          <CtaAnimation />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
            Ready to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-cyan-400 animate-gradient bg-[length:200%_200%]">
              transform
            </span>{" "}
            your workflow?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Join 50,000+ teams already using SaaSify to deliver projects faster.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/register">
              <Button
                variant="glow-blue"
                size="lg"
                className="text-lg px-10 py-6 shadow-2xl shadow-primary/30 group"
              >
                Get started free
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#features">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-10 py-6"
              >
                See features
              </Button>
            </Link>
          </div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-xs text-muted-foreground"
          >
            No credit card required · 14-day free trial · Cancel anytime
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
