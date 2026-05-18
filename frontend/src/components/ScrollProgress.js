import React, { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-white/5">
        <div
          data-testid="scroll-progress-bar"
          className="h-full bg-gradient-to-r from-neon via-neon to-ember"
          style={{ width: `${progress}%`, transition: "width 100ms linear" }}
        />
      </div>
      <div className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3">
        <div className="kicker text-white/30 rotate-[-90deg] origin-center mb-10">REVAA / OS</div>
        <div className="w-px h-32 bg-white/10 relative overflow-hidden">
          <div
            className="absolute left-0 right-0 top-0 bg-neon"
            style={{ height: `${progress}%`, transition: "height 100ms linear" }}
          />
        </div>
        <div className="kicker text-white/40">{String(Math.floor(progress)).padStart(2, "0")}</div>
      </div>
    </>
  );
}
