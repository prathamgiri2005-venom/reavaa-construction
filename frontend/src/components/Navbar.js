import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

const links = [
  { label: "Universe", id: "hero" },
  { label: "Basketball", id: "basketball" },
  { label: "Badminton", id: "badminton" },
  { label: "Aquatics", id: "pool" },
  { label: "Sports City", id: "city" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      <motion.header
        data-testid="main-navbar"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.4 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <div className={`glass rounded-full px-5 md:px-7 py-3 flex items-center justify-between ${scrolled ? "shadow-[0_20px_60px_-30px_rgba(0,102,255,0.6)]" : ""}`}>
            <button
              data-testid="nav-logo"
              onClick={() => scrollTo("hero")}
              className="flex items-center gap-2.5 group"
            >
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 border border-neon rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
                <div className="absolute inset-1.5 bg-neon/30 rotate-45 group-hover:bg-ember/40 transition-colors duration-500" />
              </div>
              <div className="font-display text-sm md:text-base tracking-[0.22em] leading-none">
                REVAA<span className="text-neon">.</span>
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              {links.map((l) => (
                <button
                  key={l.id}
                  data-testid={`nav-link-${l.id}`}
                  onClick={() => scrollTo(l.id)}
                  className="kicker text-white/60 hover:text-white transition-colors relative group"
                >
                  {l.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-px bg-neon group-hover:w-full transition-all duration-500" />
                </button>
              ))}
            </nav>

            <div className="hidden lg:block">
              <MagneticButton
                data-testid="nav-cta"
                onClick={() => scrollTo("contact")}
                variant="solid"
              >
                Initiate Project
              </MagneticButton>
            </div>

            <button
              data-testid="mobile-menu-toggle"
              className="lg:hidden p-2 text-white"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-obsidian/95 backdrop-blur-xl pt-28 px-8"
          >
            <nav className="flex flex-col gap-5">
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  data-testid={`mobile-nav-link-${l.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i }}
                  onClick={() => scrollTo(l.id)}
                  className="text-left font-display text-3xl text-white/90 hover:text-neon"
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
