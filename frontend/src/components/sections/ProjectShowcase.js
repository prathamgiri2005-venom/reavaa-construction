import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    code: "PRJ.01",
    title: "GLASS CITY ARENA",
    location: "Hyderabad, IN",
    year: "2026",
    cat: "Basketball / 9.9k seats",
    image: "https://static.prod-images.emergentagent.com/jobs/66f16335-722f-4e83-8d9e-fe4fe807b395/images/b7da6c1c11be7bad2cdaca0d8face061ec55516c68da495936bc3a36b3c89a89.png",
  },
  {
    code: "PRJ.02",
    title: "AURORA INFINITY",
    location: "Dubai, AE",
    year: "2025",
    cat: "Aquatics / 50m × 10",
    image: "https://static.prod-images.emergentagent.com/jobs/66f16335-722f-4e83-8d9e-fe4fe807b395/images/6be00e590ff58862b26c031cb54afeba29f3c6b049390ffd3a52442afe0c3fbb.png",
  },
  {
    code: "PRJ.03",
    title: "VELOCITY CITY",
    location: "Singapore",
    year: "2027",
    cat: "Sports Master-plan / 84 ha",
    image: "https://static.prod-images.emergentagent.com/jobs/66f16335-722f-4e83-8d9e-fe4fe807b395/images/706e5c803aa784abd3e5e3f421c98a6629ff1f0719c33db035c57149bb066f15.png",
  },
  {
    code: "PRJ.04",
    title: "GRAPHITE FORUM",
    location: "Bengaluru, IN",
    year: "2025",
    cat: "Multi-sport / Mixed-use",
    image: "https://static.prod-images.emergentagent.com/jobs/66f16335-722f-4e83-8d9e-fe4fe807b395/images/d2d408435477b38004b0ec9632b629e554eed425e7e971b3ec1ba3c25b30d822.png",
  },
];

export default function ProjectShowcase() {
  return (
    <section id="projects" data-testid="projects-section" className="relative bg-obsidian py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8"
          >
            <div className="kicker text-white/60 flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-neon" /> CHAPTER 05 · CASE FILES
            </div>
            <h2 className="font-display tracking-tight leading-[0.92] text-5xl md:text-7xl">
              Projects that <span className="text-neon">moved</span> physics.
            </h2>
          </motion.div>
          <div className="md:col-span-4 text-white/60 leading-relaxed">
            Every build is a film. Every film is a record. A look inside REVAA's most
            cinematic deliveries — from arena fabric to entire city grids.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((p, i) => (
            <motion.article
              key={p.code}
              data-testid={`project-card-${i}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className={`group relative overflow-hidden border border-white/10 hover:border-neon/40 transition-colors duration-500 ${
                i % 4 === 0 ? "md:col-span-7" :
                i % 4 === 1 ? "md:col-span-5" :
                i % 4 === 2 ? "md:col-span-5" : "md:col-span-7"
              }`}
            >
              <div className="relative h-[60vh] overflow-hidden bg-graphite">
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:scale-[1.04] group-hover:grayscale-0 transition-all duration-[1200ms]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute inset-0 holo-lines opacity-15 mix-blend-overlay" />

                <div className="absolute top-5 left-5 right-5 flex items-center justify-between kicker text-white/60">
                  <span>{p.code}</span>
                  <span>{p.year}</span>
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <div className="kicker text-white/60 mb-2">{p.location} · {p.cat}</div>
                  <div className="flex items-end justify-between">
                    <h3 className="font-display text-2xl md:text-4xl leading-none">{p.title}</h3>
                    <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-neon group-hover:bg-neon/15 transition-all flex items-center justify-center">
                      <ArrowUpRight size={16} className="group-hover:text-neon" />
                    </div>
                  </div>
                </div>

                {/* shimmer scan on hover */}
                <div className="absolute top-0 left-0 right-0 h-px shimmer opacity-0 group-hover:opacity-100 group-hover:translate-y-full transition-all duration-[1400ms]" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
