// frontend/src/components/landing/testimonial-marquee.tsx
const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at TechFlow",
    quote:
      "SaaSify cut our delivery time by 60%. The Kanban boards are addictive.",
  },
  {
    name: "Marcus Rivera",
    role: "PM at BuildRight",
    quote:
      "Finally, a project tool that doesn't feel like work. My team actually uses it!",
  },
  {
    name: "Emily Park",
    role: "Design Lead at PixelCraft",
    quote:
      "The animations and micro-interactions make everyday tasks feel delightful.",
  },
  {
    name: "James Wilson",
    role: "Founder at StartupOS",
    quote:
      "We switched from 3 tools to just SaaSify. Best decision this quarter.",
  },
];

export default function TestimonialMarquee() {
  return (
    <section className="py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Loved by teams everywhere
        </h2>
      </div>
      <div className="flex gap-6 animate-marquee">
        {[...testimonials, ...testimonials].map((t, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-80 rounded-xl border bg-card p-5"
          >
            <p className="text-sm leading-relaxed mb-3">`{t.quote}`</p>
            <p className="font-semibold text-sm">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
