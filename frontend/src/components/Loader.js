import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const tick = (t) => {
      const elapsed = t - start;
      const p = Math.min(100, (elapsed / 2000) * 100);
      setProgress(p);
      if (p < 100) requestAnimationFrame(tick);
      else setTimeout(() => setVisible(false), 350);
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-testid="cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[200] bg-obsidian flex items-center justify-center"
        >
          <div className="absolute inset-0 holo-lines opacity-30" />
          <div className="absolute top-8 left-8 flex items-center gap-3">
            <div className="w-2 h-2 bg-neon animate-pulse-neon rounded-full" />
            <span className="kicker text-white/70">REVAA SYSTEMS // INITIALIZING</span>
          </div>
          <div className="absolute top-8 right-8 kicker text-white/40">
            v1.0 / SPORTS.OS
          </div>

          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-6xl tracking-tight"
            >
              REVAA<span className="text-neon">.</span>
            </motion.div>
            <div className="mt-8 w-[280px] md:w-[420px] mx-auto h-[2px] bg-white/10 overflow-hidden">
              <div
                className="h-full bg-neon"
                style={{ width: `${progress}%`, transition: "width 60ms linear" }}
              />
            </div>
            <div className="mt-4 flex justify-between w-[280px] md:w-[420px] mx-auto kicker text-white/50">
              <span>BUILDING ARENA</span>
              <span>{Math.floor(progress)}%</span>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between kicker text-white/30">
            <span>LAT 17.385 ° N</span>
            <span>LONG 78.486 ° E</span>
            <span>SIGNAL STABLE</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
