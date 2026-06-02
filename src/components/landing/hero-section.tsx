// frontend/src/components/landing/hero-section.tsx
import HeroBackground from "./hero-background";
import HeroText from "./hero-text";
import HeroVisual from "./hero-visual";
import ScrollIndicator from "./scroll-indicator";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-32 overflow-hidden">
      <HeroBackground />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <HeroText />
        <HeroVisual />
      </div>
      <ScrollIndicator />
    </section>
  );
}
