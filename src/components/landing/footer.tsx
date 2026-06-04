// frontend/src/components/landing/footer.tsx
import Link from "next/link";
import { Sparkles } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "API Docs"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Security", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="relative border-t bg-card/30 backdrop-blur-sm">
      {/* Top glow line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                SaaSify
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-6">
              The project management tool that feels like magic. Built for teams
              who demand speed, flexibility, and beautiful design.
            </p>
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/28?u=footer${i}`}
                  className="w-7 h-7 rounded-full border-2 border-background ring-1 ring-primary/20"
                  alt=""
                />
              ))}
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-muted text-[10px] font-medium border-2 border-background">
                +50k
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4 text-foreground">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SaaSify. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with ☕ and ❤️ by builders, for builders
          </p>
        </div>
      </div>
    </footer>
  );
}
