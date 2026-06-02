// frontend/src/components/landing/cta-section.tsx
import { Button } from "@/components/shared/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-primary/10 rounded-[3rem] blur-[80px] -z-10" />
        <div className="bg-card border rounded-3xl p-12 sm:p-16 shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to transform your workflow?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Join 50,000+ teams already using SaaSify to deliver projects faster.
          </p>
          <Link href="/register">
            <Button
              size="lg"
              className="text-lg px-10 py-6 shadow-xl shadow-primary/30"
            >
              Get started free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground mt-4">
            No credit card required · 14-day free trial · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
