"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-max px-6 sm:px-10 lg:px-20">
        <div
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-glass" : "bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
            <span className="w-8 h-8 rounded-full bg-brand-gradient flex items-center justify-center text-white text-sm">
              AS
            </span>
            <span>Aakash Singh</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-brand-ink/70 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {mounted && (
              <button
                aria-label="Toggle dark mode"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-brand-ink/10 dark:border-white/15 hover:bg-brand-ink/5 dark:hover:bg-white/10 transition-colors"
              >
                {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
            <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 text-sm">
              Book a Call <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden container-max px-6 sm:px-10 mt-2"
          >
            <div className="glass-strong rounded-3xl p-6 shadow-glass flex flex-col gap-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-brand-ink/10 dark:border-white/10">
                {mounted && (
                  <button
                    aria-label="Toggle dark mode"
                    onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-brand-ink/10 dark:border-white/15"
                  >
                    {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                )}
                <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 text-sm">
                  Book a Call <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
