"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/shared/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import NavbarAuthGroup from "../shared/ui/navbar-auth-group";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#pricing", label: "Pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b bg-background/70 backdrop-blur-2xl shadow-lg shadow-primary/5"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-linear-to-br from-primary to-violet-500 rounded-xl rotate-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500" />
              <div className="absolute inset-0 bg-linear-to-br from-primary to-cyan-400 rounded-xl -rotate-3 group-hover:-rotate-6 group-hover:scale-95 transition-all duration-500" />
              <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg rotate-100 hover:rotate-0 transition-all duration-500">
                S
              </span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent font-extrabold">
                SaaS
              </span>
              <span className="text-foreground bg-linear-to-r from-indigo-500 via-purple-500 text-transparent bg-clip-text font-extrabold">
                ify
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-muted/50 backdrop-blur-sm rounded-full p-1 border">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative"
                onMouseEnter={() => setHoveredNav(link.label)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <motion.span
                  className={`relative block px-5 py-2 text-sm font-medium rounded-full transition-colors duration-300 z-10 ${
                    hoveredNav === link.label
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {hoveredNav === link.label && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary rounded-full -z-10"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.5,
                      }}
                    />
                  )}
                  {link.label}
                </motion.span>
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <NavbarAuthGroup />
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
            aria-label="Toggle menu"
          >
            <motion.div
              animate={mobileOpen ? "open" : "closed"}
              variants={{ open: { rotate: 90 }, closed: { rotate: 0 } }}
              transition={{ duration: 0.2 }}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </motion.div>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative h-full w-72 ml-auto bg-card border-l shadow-2xl p-6 pt-20 flex flex-col gap-6">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-lg font-medium hover:bg-primary/10 hover:text-primary transition-all"
                    >
                      {link.label}
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 ">
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full shadow-lg shadow-primary/25"
                  >
                    Sign in
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full shadow-lg shadow-primary/25">
                    Start free
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
