import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Send, Sparkles } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const projectTypes = ["Arena", "Aquatics", "Sports City", "Stadium", "Training Center", "Other"];
const budgets = ["< $1M", "$1M – $5M", "$5M – $25M", "$25M+"];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", company: "", project_type: "", budget: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Name, email & message are required.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Transmission received. We'll respond within 24h.");
      setForm({ name: "", email: "", company: "", project_type: "", budget: "", message: "" });
    } catch (err) {
      const msg = err.response?.data?.detail || "Transmission failed. Try again.";
      toast.error(typeof msg === "string" ? msg : "Transmission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative bg-obsidian py-28 md:py-36 overflow-hidden">
      {/* Decorative grid backdrop */}
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute -top-40 right-[-10%] w-[600px] h-[600px] rounded-full bg-neon/10 blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 left-[-10%] w-[500px] h-[500px] rounded-full bg-ember/10 blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
            <div className="kicker text-white/60 flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-neon" /> CHAPTER 06 · COMMAND CENTER
            </div>
            <h2 className="font-display tracking-tight leading-[0.92] text-5xl md:text-6xl">
              Let's build the <span className="text-neon">future</span> of sports.
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed max-w-md">
              Drop a transmission. Every project starts with a 45-minute call inside the REVAA studio —
              feasibility, vision, and a first sketch of the world we'll engineer together.
            </p>

            {/* HUD-like data block */}
            <div className="mt-10 glass rounded-sm p-5">
              <div className="flex items-center justify-between kicker text-white/40 mb-3">
                <span>STUDIO.LIVE</span>
                <span className="flex items-center gap-2"><span className="w-2 h-2 bg-neon rounded-full animate-pulse" />ONLINE</span>
              </div>
              <div className="space-y-2 font-mono text-xs text-white/70">
                <div className="flex justify-between"><span>:: hello@revaa.build</span><span className="text-neon">RESPOND</span></div>
                <div className="flex justify-between"><span>:: +91 90000 00000</span><span>24 / 7</span></div>
                <div className="flex justify-between"><span>:: studio.hyd / studio.dxb</span><span className="text-ember">ACTIVE</span></div>
              </div>
            </div>

            {/* Mini map */}
            <div className="mt-6 relative glass rounded-sm p-5 h-48 overflow-hidden">
              <div className="absolute inset-0 opacity-50 pointer-events-none"
                style={{ backgroundImage: "linear-gradient(rgba(0,102,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.18) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
              <div className="relative z-10 flex items-center justify-between kicker text-white/40">
                <span>GEO.MAP / STUDIOS</span>
                <Sparkles size={14} className="text-neon" />
              </div>
              {[
                { x: "20%", y: "60%", l: "HYD" },
                { x: "55%", y: "45%", l: "DXB" },
                { x: "80%", y: "65%", l: "SIN" },
              ].map((m, i) => (
                <div key={i} className="absolute" style={{ left: m.x, top: m.y }}>
                  <span className="block w-3 h-3 rounded-full bg-neon animate-pulse" style={{ boxShadow: "0 0 18px #0066FF" }} />
                  <span className="block kicker text-white/70 mt-1">{m.l}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            data-testid="contact-form"
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-7 glass rounded-md p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent" />
            <div className="absolute top-4 right-4 kicker text-white/40 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-ember rounded-full animate-pulse" />REC
            </div>

            <div className="kicker text-white/40 mb-2">SECURE.TRANSMISSION / 256-BIT</div>
            <div className="font-display text-2xl md:text-3xl mb-8">Initiate Project Transmission</div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="kicker text-white/40 block mb-1">Name *</label>
                <input data-testid="contact-input-name" className="holo-input" placeholder="Your full name" value={form.name} onChange={update("name")} />
              </div>
              <div>
                <label className="kicker text-white/40 block mb-1">Email *</label>
                <input data-testid="contact-input-email" type="email" className="holo-input" placeholder="you@studio.com" value={form.email} onChange={update("email")} />
              </div>
              <div>
                <label className="kicker text-white/40 block mb-1">Company</label>
                <input data-testid="contact-input-company" className="holo-input" placeholder="Organization" value={form.company} onChange={update("company")} />
              </div>
              <div>
                <label className="kicker text-white/40 block mb-1">Project Type</label>
                <div className="flex flex-wrap gap-2 pt-2">
                  {projectTypes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      data-testid={`chip-type-${t.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => setForm({ ...form, project_type: t })}
                      className={`text-xs px-3 py-1.5 border transition-all ${
                        form.project_type === t
                          ? "border-neon text-neon bg-neon/10"
                          : "border-white/15 text-white/60 hover:border-white/40"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="kicker text-white/40 block mb-1">Budget Band</label>
                <div className="flex flex-wrap gap-2 pt-2">
                  {budgets.map((b) => (
                    <button
                      key={b}
                      type="button"
                      data-testid={`chip-budget-${b.replace(/[^a-zA-Z0-9]/g, "")}`}
                      onClick={() => setForm({ ...form, budget: b })}
                      className={`text-xs px-3 py-1.5 border transition-all ${
                        form.budget === b
                          ? "border-ember text-ember bg-ember/10"
                          : "border-white/15 text-white/60 hover:border-white/40"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="kicker text-white/40 block mb-1">Message *</label>
                <textarea
                  data-testid="contact-input-message"
                  className="holo-input"
                  placeholder="Describe your vision — site, scale, athletes, atmosphere."
                  value={form.message}
                  onChange={update("message")}
                  rows={4}
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="kicker text-white/40">By transmitting you agree to REVAA's NDA terms.</div>
              <MagneticButton
                data-testid="contact-submit"
                type="submit"
                variant="solid"
                disabled={loading}
                onClick={() => {}}
              >
                {loading ? "Transmitting..." : <>Transmit <Send size={14} /></>}
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
