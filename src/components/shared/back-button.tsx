// frontend/src/components/shared/back-button.tsx
"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ fallback }: { fallback?: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => (fallback ? router.push(fallback) : router.back())}
      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
    >
      <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
      Back
    </button>
  );
}
