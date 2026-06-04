// frontend/src/components/shared/ui/button.tsx
import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "outline"
    | "ghost"
    | "destructive"
    | "glow-blue"
    | "glow-emerald";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className = "", variant = "default", size = "md", children, ...props },
    ref,
  ) => {
    const base =
      "group relative inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] border";
    const glowConfig: Record<
      string,
      {
        borderColor: string;
        shadow: string;
        shadowHover: string;
        conic: string;
        glowBg: string;
        spinSpeed: string;
        bgBase: string;
        bgHover: string;
        textColor: string;
      }
    > = {
      default: {
        borderColor: "border-primary/30",
        shadow: "shadow-[0_0_12px_rgba(59,130,246,0.15)]",
        shadowHover: "hover:shadow-[0_0_22px_rgba(59,130,246,0.5)]",
        conic: "from_0deg,transparent_30%,#3b82f6_50%,transparent_70%",
        glowBg: "bg-primary/15 group-hover:bg-primary/35",
        spinSpeed: "animate-[spin_5s_linear_infinite]",
        bgBase: "bg-primary",
        bgHover: "group-hover:bg-primary/90",
        textColor: "text-primary-foreground",
      },
      outline: {
        borderColor: "border-muted-foreground/20",
        shadow: "shadow-[0_0_8px_rgba(255,255,255,0.03)]",
        shadowHover: "hover:shadow-[0_0_18px_rgba(255,255,255,0.12)]",
        conic: "from_0deg,transparent_30%,#ffffff_50%,transparent_70%",
        glowBg: "bg-white/5 group-hover:bg-white/10",
        spinSpeed: "animate-[spin_6s_linear_infinite]",
        bgBase: "bg-background",
        bgHover: "group-hover:bg-accent",
        textColor: "text-foreground",
      },
      ghost: {
        borderColor: "border-transparent",
        shadow: "shadow-none",
        shadowHover: "hover:shadow-[0_0_12px_rgba(255,255,255,0.06)]",
        conic: "from_0deg,transparent_30%,#a0a0a0_50%,transparent_70%",
        glowBg: "bg-white/0 group-hover:bg-white/5",
        spinSpeed: "animate-[spin_7s_linear_infinite]",
        bgBase: "bg-transparent",
        bgHover: "group-hover:bg-accent",
        textColor: "text-foreground",
      },
      destructive: {
        borderColor: "border-red-500/30",
        shadow: "shadow-[0_0_12px_rgba(239,68,68,0.15)]",
        shadowHover: "hover:shadow-[0_0_22px_rgba(239,68,68,0.5)]",
        conic: "from_0deg,transparent_30%,#ef4444_50%,transparent_70%",
        glowBg: "bg-red-500/15 group-hover:bg-red-500/35",
        spinSpeed: "animate-[spin_5s_linear_infinite]",
        bgBase: "bg-destructive",
        bgHover: "group-hover:bg-destructive/90",
        textColor: "text-destructive-foreground",
      },
      "glow-blue": {
        borderColor: "border-primary/40",
        shadow: "shadow-[0_0_15px_rgba(59,130,246,0.25)]",
        shadowHover: "hover:shadow-[0_0_30px_rgba(59,130,246,0.65)]",
        conic: "from_0deg,transparent_30%,#3b82f6_50%,transparent_70%",
        glowBg: "bg-primary/20 group-hover:bg-primary/40",
        spinSpeed: "animate-[spin_4s_linear_infinite]",
        bgBase: "bg-neutral-950",
        bgHover: "group-hover:bg-neutral-900",
        textColor: "text-white",
      },
      "glow-emerald": {
        borderColor: "border-emerald-500/40",
        shadow: "shadow-[0_0_15px_rgba(16,185,129,0.25)]",
        shadowHover: "hover:shadow-[0_0_30px_rgba(16,185,129,0.7)]",
        conic:
          "from_0deg,transparent_30%,#10b981_45%,#06b6d4_55%,transparent_70%",
        glowBg: "bg-emerald-500/20 group-hover:bg-emerald-500/40",
        spinSpeed: "animate-[spin_3s_linear_infinite]",
        bgBase: "bg-neutral-950",
        bgHover: "group-hover:bg-neutral-900",
        textColor: "text-white",
      },
    };

    const config = glowConfig[variant];

    const sizes: Record<string, string> = {
      sm: "h-8 px-4 text-xs tracking-wide",
      md: "h-10 px-5 text-sm tracking-wide",
      lg: "h-12 px-7 text-base tracking-wide",
    };

    const isGhost = variant === "ghost";
    const innerMaskBg = isGhost
      ? "bg-background group-hover:bg-accent"
      : variant === "outline"
        ? "bg-background group-hover:bg-accent"
        : variant === "destructive"
          ? "bg-destructive group-hover:bg-destructive/90"
          : variant === "default"
            ? "bg-primary group-hover:bg-primary/90"
            : "bg-neutral-950 group-hover:bg-neutral-900";

    return (
      <button
        ref={ref}
        className={`${base} ${config.borderColor} ${config.bgBase} ${config.textColor} ${config.bgHover} ${config.shadow} ${config.shadowHover} ${sizes[size]} ${className}`}
        {...props}
      >
        <span
          className={`absolute -inset-[60%] opacity-70 group-hover:opacity-100 transition-opacity duration-500 ${config.spinSpeed} pointer-events-none`}
          style={{
            background: `conic-gradient(${config.conic})`,
          }}
        />

        {/* Inner mask — covers center, leaves border visible */}
        <span
          className={`absolute inset-[1.5px] rounded-[10px] z-0 transition-colors duration-500 ${innerMaskBg}`}
        />

        {/* Ambient core glow */}
        <span
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-8 rounded-full blur-xl transition-all duration-500 scale-100 group-hover:scale-125 pointer-events-none ${config.glowBg}`}
        />

        {/* Content */}
        <span className="relative z-10 flex items-center justify-center gap-1.5">
          {children}
        </span>
      </button>
    );
  },
);

Button.displayName = "Button";
