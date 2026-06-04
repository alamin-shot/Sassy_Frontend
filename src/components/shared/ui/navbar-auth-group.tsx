// frontend/src/components/shared/ui/navbar-auth-group.tsx
import { Button } from "./button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function NavbarAuthGroup() {
  return (
    <>
      <Link href="/login">
        <Button variant="glow-blue" size="sm" className="!w-auto">
          <span className="relative block overflow-hidden h-5 w-14">
            <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-full">
              Sign in
            </span>
            <span className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 bg-gradient-to-r from-cyan-400 via-primary to-violet-400 bg-clip-text text-transparent font-black tracking-widest">
              GO →
            </span>
          </span>
        </Button>
      </Link>

      <Link href="/register">
        <Button variant="glow-emerald" size="sm" className="!w-auto">
          <span className="relative block overflow-hidden h-5 w-24">
            <span className="absolute inset-0 flex items-center justify-center gap-1.5 transition-transform duration-500 ease-out group-hover:-translate-y-full">
              <span>Start free</span>
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            </span>
            <span className="absolute inset-0 flex items-center justify-center gap-1 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent font-black tracking-widest">
              <span>FREE</span>
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            </span>
          </span>
        </Button>
      </Link>
    </>
  );
}
