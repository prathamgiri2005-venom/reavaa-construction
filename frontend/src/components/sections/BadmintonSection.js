import React from "react";
import { motion } from "framer-motion";
import BadmintonArena3D from "@/components/three/BadmintonArena3D";

export default function BadmintonSection() {
  return (
    <section id="badminton" data-testid="badminton-section" className="relative">
      <div className="relative h-[140vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <BadmintonArena3D />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/30 via-transparent to-obsidian pointer-events-none" />

          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto max-w-[1500px] w-full px-6 md:px-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9 }}
                className="md:col-span-5 md:col-start-8 text-right"
              >
                <div className="kicker text-white/60 flex items-center justify-end gap-3 mb-5">
                  CHAPTER 02 · BADMINTON <span className="w-8 h-px bg-ember" />
                </div>
                <h2 className="font-display tracking-tight leading-[0.92] text-5xl md:text-7xl">
                  Silence, then <span className="text-ember">smash</span>.
                </h2>
                <p className="mt-6 text-white/70 ml-auto max-w-md leading-relaxed">
                  Whisper-quiet acoustic shells, court fibers tuned to feather speed,
                  and lighting designed for the millisecond between intention and impact.
                </p>

                <div className="mt-7 flex justify-end gap-6 kicker text-white/50">
                  <div>
                    <div className="font-display text-2xl text-white">340 km/h</div>
                    <div className="mt-1">Shuttle vel.</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl text-white">0.3 lux</div>
                    <div className="mt-1">Glare zone</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl text-white">12</div>
                    <div className="mt-1">Live cams</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-left kicker text-white/30">
            REVAA / SHUTTLE.PHYSICS
          </div>
        </div>
      </div>
    </section>
  );
}
