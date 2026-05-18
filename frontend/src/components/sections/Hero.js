import React from "react";
import { motion } from "framer-motion";
import Hero3D from "@/components/three/Hero3D";
import MagneticButton from "@/components/MagneticButton";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" data-testid="hero-section" className="relative h-[100svh] w-full overflow-hidden">
      {/* 3D canvas */}
      <div className="absolute inset-0">
        <Hero3D />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none vignette" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian" />
      <div className="absolute inset-0 pointer-events-none holo-lines opacity-15" />

      {/* HUD top */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6, duration: 0.6 }}
        className="absolute top-24 left-6 md:left-12 z-10 hidden md:block"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-ember animate-pulse" />
          <span className="kicker text-white/60">REC // ARENA.01 / LIVE</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.7, duration: 0.6 }}
        className="absolute top-24 right-6 md:right-12 z-10 text-right hidden md:block"
      >
        <div className="kicker text-white/40">COORDINATES</div>
        <div className="font-display text-sm mt-1">17.385° N · 78.486° E</div>
      </motion.div>

      {/* Center content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="max-w-[1500px] mx-auto w-full"
        >
          <div className="kicker text-white/60 mb-5 flex items-center gap-3">
            <span className="w-8 h-px bg-neon" />
            REVAA CONSTRUCTION / SPORTS UNIVERSE
          </div>
          <h1
            data-testid="hero-headline"
            aria-label="Building the future of sports."
            className="font-display font-light tracking-tight leading-[0.92] text-[12vw] md:text-[8.5vw] lg:text-[7.4vw]"
          >
            BUILDING THE{" "}<br />
            <span className="text-neon glow-text">FUTURE</span> OF SPORTS<span className="text-ember">.</span>
          </h1>

          <div className="mt-8 max-w-xl text-white/70 text-base md:text-lg leading-relaxed">
            We engineer cinematic arenas, infinity aquatics and entire sports cities —
            architectural systems where physics, light, and athletes meet at the edge of possible.
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              data-testid="hero-cta-primary"
              variant="solid"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Initiate Project <ArrowDownRight size={14} />
            </MagneticButton>
            <MagneticButton
              data-testid="hero-cta-secondary"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Universe
            </MagneticButton>
          </div>
        </motion.div>

        {/* Bottom HUD strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 0.6 }}
          className="absolute bottom-6 left-6 right-6 md:left-12 md:right-12 z-10 flex items-center justify-between kicker text-white/40"
        >
          <span>SCROLL TO TRAVERSE</span>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline">FRAME RATE / 60FPS</span>
            <span>· LIGHT RIG ACTIVE</span>
            <span>· FX 100%</span>
          </div>
        </motion.div>
      </div>

      {/* Crosshair decoration */}
      <div className="crosshair-orange hidden md:block" style={{ top: "38%", left: "70%" }} />
      <div className="crosshair-orange hidden md:block" style={{ top: "62%", left: "22%" }} />
    </section>
  );
}
