import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, AnimatePresence } from "framer-motion";
import { AlertTriangle, FileWarning, Activity, CheckCircle2, TrendingUp, Sparkles, MoveHorizontal } from "lucide-react";
import { SectionHeading } from "./Section";
import { useLang } from "../../i18n";

export const Transformation = () => {
  const { t } = useLang();
  const tr = t.transformation;
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const [progress, setProgress] = useState(0);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const measure = () => setWidth(trackRef.current?.offsetWidth || 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const unsub = x.on("change", (v) => {
      if (width) setProgress(Math.min(1, Math.max(0, v / width)));
    });
    return unsub;
  }, [x, width]);

  const isAI = progress > 0.5;
  const metrics = isAI ? tr.after : tr.before;

  return (
    <section className="relative py-24 md:py-36 bg-ink-surface/40" data-testid="transformation-section">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <SectionHeading overline={tr.overline} title={tr.title} sub={tr.sub} align="center" />

        <div className="mt-14 rounded-3xl border border-white/10 bg-ink p-5 md:p-8">
          {/* viewport */}
          <div className="relative h-[320px] md:h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0c]">
            {/* chaos layer */}
            <motion.div className="absolute inset-0 p-6" animate={{ opacity: 1 - progress, filter: `blur(${progress * 6}px)` }}>
              <div className="flex items-center gap-2 text-red-400/80 text-xs font-mono mb-4">
                <AlertTriangle size={14} /> SYSTEM: REACTIVE / MANUAL
              </div>
              {[
                { r: -6, l: "12%", t: "8%", icon: FileWarning, txt: "Order #4471 — missing data" },
                { r: 5, l: "48%", t: "20%", icon: AlertTriangle, txt: "Stock mismatch warehouse B" },
                { r: -3, l: "20%", t: "48%", icon: FileWarning, txt: "Email thread: 38 replies" },
                { r: 7, l: "55%", t: "55%", icon: AlertTriangle, txt: "Schedule conflict — OR3" },
                { r: -8, l: "70%", t: "30%", icon: FileWarning, txt: "Spreadsheet v17_final_FINAL" },
              ].map((n, i) => {
                const Icon = n.icon;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-44 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2"
                    style={{ left: n.l, top: n.t, rotate: n.r }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 2 + i * 0.3 }}
                  >
                    <div className="flex items-center gap-2 text-red-300/80 text-[11px]">
                      <Icon size={12} /> <span className="truncate">{n.txt}</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* AI layer */}
            <motion.div className="absolute inset-0 p-6" style={{ pointerEvents: isAI ? "auto" : "none" }} animate={{ opacity: progress }}>
              <div className="flex items-center gap-2 text-flame text-xs font-mono mb-4">
                <Sparkles size={14} /> SYSTEM: AI-POWERED / PROACTIVE
              </div>
              <div className="grid grid-cols-3 gap-3 h-[calc(100%-2rem)]">
                <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs text-white/40 mb-3">
                    <span>Operations throughput</span><span className="text-flame flex items-center gap-1"><TrendingUp size={12} /> live</span>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {[0.5, 0.65, 0.55, 0.8, 0.7, 0.92, 0.85, 1].map((v, i) => (
                      <motion.div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-flame/40 to-flame"
                        initial={{ height: 0 }} animate={{ height: isAI ? `${v * 100}%` : 0 }} transition={{ delay: i * 0.05, duration: 0.5 }} />
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {[Activity, CheckCircle2, Sparkles].map((Ic, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[11px] text-white/70">
                      <Ic size={13} className="text-flame" /> {["Anomaly auto-resolved", "All orders validated", "AI suggested re-route"][i]}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* divider line */}
            <motion.div className="absolute top-0 bottom-0 w-px bg-flame/60 shadow-[0_0_12px_2px_rgba(255,106,0,0.5)] pointer-events-none"
              style={{ left: `${progress * 100}%` }} />
          </div>

          {/* slider track */}
          <div className="mt-6 flex items-center gap-4">
            <span className={`text-sm font-heading font-bold transition-colors ${!isAI ? "text-red-400" : "text-white/30"}`}>{tr.chaos}</span>
            <div ref={trackRef} className="relative flex-1 h-2 rounded-full bg-white/10">
              <motion.div className="absolute left-0 top-0 h-full rounded-full bg-flame" style={{ width: `${progress * 100}%` }} />
              <motion.button
                drag="x"
                dragConstraints={trackRef}
                dragElastic={0}
                dragMomentum={false}
                style={{ x }}
                data-cursor="hover"
                data-testid="transformation-handle"
                className="absolute -top-3 -ml-4 flex h-8 w-8 cursor-grab active:cursor-grabbing items-center justify-center rounded-full bg-flame text-black shadow-[0_0_20px_rgba(255,106,0,0.6)]"
                whileTap={{ scale: 1.15 }}
              >
                <MoveHorizontal size={16} />
              </motion.button>
            </div>
            <span className={`text-sm font-heading font-bold transition-colors ${isAI ? "text-flame" : "text-white/30"}`}>{tr.ai}</span>
          </div>

          {/* metrics */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
            {metrics.map((m, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="text-[11px] uppercase tracking-wide text-white/40">{m.l}</div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={m.v}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className={`mt-1 font-heading text-xl font-bold ${isAI ? "text-flame" : "text-white"}`}
                  >
                    {m.v}
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
