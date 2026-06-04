// frontend/src/components/landing/testimonial-marquee.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";
import Image from "next/image";
import { testimonials } from "./landingData";

export default function TestimonialMarquee() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background bursts */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[150px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-[120px] animate-pulse-slower pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[180px] pointer-events-none" />

      <div ref={ref} className="relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-500 text-sm font-medium mb-6"
          >
            <Star className="h-4 w-4 fill-current" />
            Trusted by 50,000+ teams
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
            Loved by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400">
              teams everywhere
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Don`t take our word for it — hear what our customers have to say.
          </p>
        </motion.div>

        {/* Row 1 — scrolls left */}
        <div className="flex gap-5 mb-5 animate-[marquee-left_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={`left-${i}`} {...t} />
          ))}
        </div>

        {/* Row 2 — scrolls right, offset start */}
        <div className="flex gap-5 animate-[marquee-right_45s_linear_infinite] hover:[animation-play-state:paused]">
          {[...testimonials.reverse(), ...testimonials].map((t, i) => (
            <TestimonialCard key={`right-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  name,
  role,
  quote,
  avatar,
  rating,
  color,
}: (typeof testimonials)[number]) {
  return (
    <div className="group/card flex-shrink-0 w-80 rounded-2xl border border-white/10 bg-card/70 backdrop-blur-sm p-5 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1">
      {/* Quote icon */}
      <Quote className="h-6 w-6 text-muted-foreground/30 mb-3 group-hover/card:text-primary/40 transition-colors duration-500" />

      {/* Quote text */}
      <p className="text-sm leading-relaxed mb-4 text-muted-foreground group-hover/card:text-foreground transition-colors duration-300">
        {quote}
      </p>

      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        {/* Avatar with gradient ring */}
        <div
          className={`relative rounded-full p-[2px] bg-gradient-to-br ${color}`}
        >
          <Image
            src={avatar}
            alt={name}
            className="w-10 h-10 rounded-full border-2 border-background"
            width={40}
            height={40}
          />
        </div>
        <div>
          <p className="font-semibold text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>

        {/* Verified badge */}
        <Sparkles className="h-3.5 w-3.5 text-primary/50 ml-auto group-hover/card:text-primary transition-colors duration-500" />
      </div>
    </div>
  );
}
