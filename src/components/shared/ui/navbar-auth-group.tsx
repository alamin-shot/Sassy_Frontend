import { Button } from "./button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function NavbarAuthGroup() {
  return (
    <>
      {/* --- 1. HYPER-GLOWING HIGH-TECH SIGN IN BUTTON --- */}
      <Link href="/login">
        <Button
          variant="ghost"
          size="sm"
          className="group relative px-4 py-2 text-white bg-neutral-950 rounded-xl transition-all duration-500 overflow-hidden border border-primary/30 shadow-[0_0_12px_rgba(59,130,246,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.65)]"
        >
          {/* Constant Border Laser Circuit (Blue) */}
          <span className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_30%,#3b82f6_50%,transparent_70%)] animate-[spin_4s_linear_infinite] opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Solid Dark Inner Mask */}
          <span className="absolute inset-[1.5px] bg-neutral-950 rounded-[10px] z-0 transition-colors group-hover:bg-neutral-900" />

          {/* Constant Ambient Core Glow */}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-8 bg-primary/20 group-hover:bg-primary/40 rounded-full blur-xl transition-all duration-500 scale-100 group-hover:scale-125 pointer-events-none" />

          {/* Crisp Kinetic Text Layer */}
          <span className="relative z-10 flex items-center justify-center font-bold tracking-wide text-xs md:text-sm text-white transition-all duration-300">
            <span className="relative block overflow-hidden h-5 w-14">
              {/* State A: Plain White "Sign in" */}
              <span className="absolute inset-0 block transform transition-transform duration-500 ease-out group-hover:-translate-y-full flex items-center justify-center">
                Sign in
              </span>
              {/* State B: Vivid Gradient "GO →" */}
              <span className="absolute inset-0 block transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 bg-linear-to-r from-cyan-400 via-primary to-violet-400 bg-clip-text text-transparent font-black tracking-widest flex items-center justify-center drop-shadow-[0_0_6px_rgba(59,130,246,0.5)]">
                GO →
              </span>
            </span>
          </span>
        </Button>
      </Link>

      {/* --- 2. HYPER-GLOWING HIGH-TECH START FREE BUTTON --- */}
      <Link href="/register">
        <Button
          variant="ghost"
          size="sm"
          className="group relative px-5 py-2 text-white bg-neutral-950 rounded-xl transition-all duration-500 overflow-hidden border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.7)]"
        >
          {/* Constant Border Laser Circuit (Emerald to Cyan Glow) */}
          <span className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_30%,#10b981_45%,#06b6d4_55%,transparent_70%)] animate-[spin_3s_linear_infinite] opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Solid Dark Inner Mask */}
          <span className="absolute inset-[1.5px] bg-neutral-950 rounded-[10px] z-0 transition-colors group-hover:bg-neutral-900" />

          {/* Constant Ambient Core Glow (Emerald Fire bloom) */}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-8 bg-emerald-500/20 group-hover:bg-emerald-500/40 rounded-full blur-xl transition-all duration-500 scale-100 group-hover:scale-125 pointer-events-none" />

          {/* Crisp Kinetic Text Layer */}
          <span className="relative z-10 flex items-center justify-center font-bold tracking-wide text-xs md:text-sm text-white transition-all duration-300">
            <span className="relative block overflow-hidden h-5 w-24">
              {/* State A: Plain White "Start free" */}
              <span className="absolute inset-0 block transform transition-transform duration-500 ease-out group-hover:-translate-y-full flex items-center justify-center gap-1.5">
                <span>Start free</span>
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              </span>

              {/* State B: Vivid Gradient "FREE ✨" */}
              <span className="absolute inset-0 block transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent font-black tracking-widest flex items-center justify-center gap-1 drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]">
                <span>FREE</span>
                <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              </span>
            </span>
          </span>
        </Button>
      </Link>
    </>
  );
}
