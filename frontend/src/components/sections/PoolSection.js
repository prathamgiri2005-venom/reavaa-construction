import React from "react";
import { motion } from "framer-motion";
import PoolScene3D from "@/components/three/PoolScene3D";

export default function PoolSection() {
  return (
    <section id="pool" data-testid="pool-section" className="relative">
      <div className="relative h-[140vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <PoolScene3D />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/10 to-obsidian pointer-events-none" />

          <div className="absolute inset-0 flex items-end pb-24 md:pb-32">
            <div className="mx-auto max-w-[1500px] w-full px-6 md:px-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9 }}
                className="md:col-span-7"
              >
                <div className="kicker text-white/60 flex items-center gap-3 mb-5">
                  <span className="w-8 h-px bg-neon" /> CHAPTER 03 · AQUATICS
                </div>
                <h2 className="font-display tracking-tight leading-[0.92] text-5xl md:text-7xl">
                  Infinity, <span className="text-neon">illuminated</span>.
                </h2>
                <p className="mt-6 text-white/70 max-w-xl leading-relaxed">
                  Olympic-grade laminar flow systems beneath cinematic underwater lighting.
                  We build pools that feel less like architecture, more like atmosphere.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="md:col-span-5"
              >
                <div className="glass rounded-md p-5">
                  <div className="flex items-center justify-between kicker text-white/40 mb-3">
                    <span>WATER.SYSTEM.LOG</span>
                    <span className="text-neon">ONLINE</span>
                  </div>
                  <div className="space-y-2 font-mono text-xs text-white/70 leading-relaxed">
                    <div className="flex justify-between"><span>:: temp.celsius</span><span className="text-white">26.4°</span></div>
                    <div className="flex justify-between"><span>:: caustics.fx</span><span className="text-neon">ACTIVE</span></div>
                    <div className="flex justify-between"><span>:: laminar.flow</span><span className="text-white">2.4 m/s</span></div>
                    <div className="flex justify-between"><span>:: lane.count</span><span className="text-white">10 × 50m</span></div>
                    <div className="flex justify-between"><span>:: render.fx</span><span className="text-ember">CINEMATIC</span></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right kicker text-white/30">
            REVAA / AQUA.LAB
          </div>
        </div>
      </div>
    </section>
  );
}
