import React from "react";
import MagneticButton from "@/components/MagneticButton";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative bg-obsidian border-t border-white/5 pt-20 pb-10 px-6 md:px-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/60 to-transparent" />
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 border border-neon rotate-45" />
                <div className="absolute inset-1.5 bg-neon/30 rotate-45" />
              </div>
              <div className="font-display text-base tracking-[0.22em] leading-none">
                REVAA<span className="text-neon">.</span>
              </div>
            </div>
            <p className="text-white/60 max-w-md leading-relaxed">
              REVAA CONSTRUCTION designs and builds the next generation of sports infrastructure —
              cinematic arenas, aquatic centers, and entire sports cities engineered for legends.
            </p>
            <div className="mt-7 flex gap-3">
              <MagneticButton data-testid="footer-cta-build" variant="solid" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Build with Us
              </MagneticButton>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="kicker text-white/40 mb-5">Studios</div>
            <ul className="space-y-3 text-white/75">
              <li>Hyderabad — HQ</li>
              <li>Dubai — Sports Tech</li>
              <li>Singapore — Aquatics Lab</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="kicker text-white/40 mb-5">Practice</div>
            <ul className="space-y-3 text-white/75">
              <li>Arenas</li>
              <li>Aquatics</li>
              <li>Sports Cities</li>
              <li>Smart Surfaces</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="kicker text-white/40 mb-5">Contact</div>
            <ul className="space-y-3 text-white/75">
              <li>hello@revaa.build</li>
              <li>+91 90000 00000</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 h-line" />

        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 kicker text-white/40">
          <div>© {new Date().getFullYear()} REVAA CONSTRUCTION — Building the Future of Sports.</div>
          <div className="flex items-center gap-5">
            <span>ISO 9001 :: 14001</span>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
