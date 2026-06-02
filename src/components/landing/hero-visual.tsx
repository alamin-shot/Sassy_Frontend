// frontend/src/components/landing/hero-visual.tsx
import HeroAnimation from "./hero-animation";

export default function HeroVisual() {
  return (
    <div className="flex items-center justify-center lg:justify-end">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/30 rounded-full blur-[80px] animate-pulse-slow" />
        <HeroAnimation />
        <div className="absolute -top-4 -right-4 bg-card border rounded-xl px-4 py-2 shadow-lg animate-float">
          <p className="text-xs text-muted-foreground">Tasks completed</p>
          <p className="text-lg font-bold text-primary">+247%</p>
        </div>
        <div className="absolute -bottom-4 -left-4 bg-card border rounded-xl px-4 py-2 shadow-lg animate-float animation-delay-2000">
          <p className="text-xs text-muted-foreground">Team productivity</p>
          <p className="text-lg font-bold text-green-500">98%</p>
        </div>
      </div>
    </div>
  );
}
