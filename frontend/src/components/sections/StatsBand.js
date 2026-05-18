import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ to, suffix = "", duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      setV(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

const items = [
  { to: 42, suffix: "+", label: "Arenas delivered" },
  { to: 9, suffix: "M m²", label: "Built environment" },
  { to: 14, suffix: "", label: "Countries" },
  { to: 100, suffix: "%", label: "On-time index" },
];

const marquee = ["BASKETBALL", "BADMINTON", "AQUATICS", "TRACK & FIELD", "FOOTBALL", "PICKLEBALL", "CRICKET", "ESPORTS"];

export default function StatsBand() {
  return (
    <section data-testid="stats-band" className="relative bg-obsidian py-24 md:py-32 border-y border-white/5">
      <div className="mx-auto max-w-[1500px] px-6 md:px-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6">
          {items.map((it, i) => (
            <div key={i} className="relative pl-4 md:pl-5 border-l border-white/10">
              <div className="kicker text-white/40 mb-2">{String(i + 1).padStart(2, "0")}</div>
              <div className="font-display text-5xl md:text-7xl leading-none">
                <Counter to={it.to} suffix={it.suffix} />
              </div>
              <div className="kicker text-white/60 mt-3">{it.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 overflow-hidden border-y border-white/5 py-6">
        <div className="marquee-track gap-12 whitespace-nowrap">
          {[...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i} className="font-display text-3xl md:text-5xl tracking-tight text-white/50 hover:text-neon transition-colors px-6 flex items-center gap-12">
              {m}<span className="w-2 h-2 bg-ember inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
