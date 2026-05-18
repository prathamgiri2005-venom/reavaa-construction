import React from "react";
import { motion } from "framer-motion";
import BasketballArena3D from "@/components/three/BasketballArena3D";

const stats = [
  { v: "0.42s", l: "Net response time" },
  { v: "120hz", l: "LED refresh" },
  { v: "+18m", l: "Cinematic span" },
  { v: "9.9k", l: "Spectator capacity" },
];

export default function BasketballSection() {
  return (
    <section id="basketball" data-testid="basketball-section" className="relative">
      {/* Sticky 3D background */}
      <div className="relative h-[140vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <BasketballArena3D />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian pointer-events-none" />
          <div className="absolute inset-0 holo-lines opacity-10 pointer-events-none" />

          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto max-w-[1500px] w-full px-6 md:px-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9 }}
                className="md:col-span-7"
              >
                <div className="kicker text-white/60 flex items-center gap-3 mb-5">
                  <span className="w-8 h-px bg-neon" /> CHAPTER 01 · BASKETBALL UNIVERSE
                </div>
                <h2 className="font-display tracking-tight leading-[0.92] text-5xl md:text-7xl">
                  Arenas that <span className="text-neon">play back</span>.
                </h2>
                <p className="mt-6 text-white/70 max-w-xl leading-relaxed">
                  Slow-motion dunks, sub-frame LED orchestration, hardwood that reflects every move —
                  our courts are not built. They're choreographed.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="md:col-span-5"
              >
                <div className="glass rounded-md p-6 grid grid-cols-2 gap-5">
                  {stats.map((s, i) => (
                    <div key={i} className="border-l border-white/10 pl-4">
                      <div className="font-display text-2xl md:text-3xl">{s.v}</div>
                      <div className="kicker text-white/50 mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 kicker text-white/40">
                  REVAA SIGNATURE · "THE GLASS CITY ARENA"
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative side label */}
          <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right kicker text-white/30">
            REVAA / BASKETBALL ENGINE v2.4
          </div>
        </div>
      </div>
    </section>
  );
}
