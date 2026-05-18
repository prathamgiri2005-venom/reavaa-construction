import React from "react";
import { motion } from "framer-motion";
import SportsCity3D from "@/components/three/SportsCity3D";

const districts = [
  { code: "01", name: "Hardwood District", tag: "Basketball arenas" },
  { code: "02", name: "Feather Quarter", tag: "Badminton halls" },
  { code: "03", name: "Hydro Belt", tag: "Aquatic centers" },
  { code: "04", name: "Velocity Strip", tag: "Running tracks" },
  { code: "05", name: "Pitch Square", tag: "Football turfs" },
  { code: "06", name: "Pickle Park", tag: "Pickleball courts" },
];

export default function SportsCity() {
  return (
    <section id="city" data-testid="city-section" className="relative">
      <div className="relative h-[180vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <SportsCity3D />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian pointer-events-none" />
          <div className="absolute inset-0 holo-lines opacity-20 pointer-events-none" />

          <div className="absolute inset-0 flex flex-col">
            <div className="mx-auto max-w-[1500px] w-full px-6 md:px-14 pt-24 md:pt-28">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9 }}
              >
                <div className="kicker text-white/60 flex items-center gap-3 mb-5">
                  <span className="w-8 h-px bg-neon" /> CHAPTER 04 · SPORTS CITY
                </div>
                <h2 className="font-display tracking-tight leading-[0.92] text-5xl md:text-7xl max-w-3xl">
                  An entire city,<br />engineered for <span className="text-neon">legends</span>.
                </h2>
              </motion.div>
            </div>

            <div className="mt-auto pb-12 md:pb-16 px-6 md:px-14">
              <div className="mx-auto max-w-[1500px] grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-4">
                {districts.map((d, i) => (
                  <motion.div
                    key={d.code}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="glass rounded-sm p-4 hover:border-neon/50 transition-colors"
                  >
                    <div className="flex items-center justify-between kicker text-white/40 mb-3">
                      <span>{d.code}</span>
                      <span className="w-1.5 h-1.5 bg-neon" />
                    </div>
                    <div className="font-display text-sm md:text-base leading-tight">{d.name}</div>
                    <div className="kicker text-white/40 mt-2 truncate">{d.tag}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
