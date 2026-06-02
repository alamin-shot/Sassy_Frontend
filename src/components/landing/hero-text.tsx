// frontend/src/components/landing/hero-text.tsx
import { Button } from "@/components/shared/ui/button";
import { ArrowRight, Zap, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroText() {
  return (
    <div className="text-center lg:text-left space-y-8">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-background/50 backdrop-blur-sm">
        <Zap className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium">
          Now 2x faster with AI-powered workflows
        </span>
      </div>

      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
        Manage projects
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-cyan-400 animate-gradient">
          with clarity
        </span>
      </h1>

      <p className="text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
        The only project management tool that feels like magic. Drag, drop,
        collaborate, and deliver — all in one stunning workspace trusted by
        50,000+ teams worldwide.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
        <Link href="/register">
          <Button
            size="lg"
            className="group relative overflow-hidden text-base px-8 py-6 shadow-2xl shadow-primary/25 hover:shadow-primary/40"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start free
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Button>
        </Link>
        <Link href="#demo">
          <Button variant="outline" size="lg" className="text-base px-8 py-6">
            Watch demo
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-8 justify-center lg:justify-start pt-4">
        <div className="flex -space-x-3">
          {[...Array(4)].map((_, i) => (
            <Image
              key={i}
              src={`https://i.pravatar.cc/36?u=${i}`}
              className="w-9 h-9 rounded-full border-2 border-background ring-2 ring-primary/20"
              alt=""
              width={36}
              height={36}
            />
          ))}
        </div>
        <div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Loved by 10,000+ teams
          </p>
        </div>
      </div>
    </div>
  );
}
