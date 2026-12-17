"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck2,
  FlaskConical,
  Gauge,
  Layers,
  Lock,
  Pause,
  Play,
  Radio,
  RefreshCw,
  ShieldAlert,
  Sprout,
  Truck,
} from "lucide-react";

interface Stage {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  problemSolved: string;
  description: string;
  metrics: { label: string; value: string; accent?: string }[];
}

const STAGES: Stage[] = [
  {
    id: 0,
    tag: "STAGE 01 · EDGE VISION",
    title: "Computer Vision & Edge Feedstock Grading",
    subtitle: "Real-time intake bay classification before waste hits the tank",
    problemSolved: "Eliminates blind batch loading & plastic/moisture shocks",
    description:
      "Overhead industrial cameras paired with optional NIR/moisture probes scan every incoming truckload at the intake bay. Edge inference models classify feedstock type, flag non-organic contaminants (plastics/metals), and estimate moisture and Carbon-to-Nitrogen (C:N) ratios in under 400ms.",
    metrics: [
      { label: "Detected Feedstock", value: "Brewery Mash + Whey" },
      { label: "Estimated C:N Ratio", value: "25.8 : 1", accent: "text-emerald-500" },
      { label: "Moisture / Plastics", value: "74.2% / 0.1% Pass", accent: "text-cyan-500" },
    ],
  },
  {
    id: 1,
    tag: "STAGE 02 · SOFT SENSORS",
    title: "AI Soft Sensors & Microbial Digital Twin",
    subtitle: "48–72 hour early warning before VFA acidification or ammonia crash",
    problemSolved: "Replaces slow lab assays & fragile in-tank VFA probes",
    description:
      "Physical VFA probes corrode rapidly inside anaerobic tanks. Our time-series ML digital twin infers internal Volatile Fatty Acids (VFA), alkalinity, and free-ammonia inhibition from existing low-cost SCADA proxy telemetry (gas flow, pH, temperature, headspace pressure).",
    metrics: [
      { label: "Inferred VFA / Alkalinity", value: "0.24 FOS/TAC", accent: "text-emerald-500" },
      { label: "Crash Prediction Horizon", value: "72 Hours", accent: "text-amber-500" },
      { label: "Lab Assay Delay Removed", value: "100% Continuous" },
    ],
  },
  {
    id: 2,
    tag: "STAGE 03 · OPTIMIZATION",
    title: "Co-Digestion Recipe Optimizer",
    subtitle: "Daily waste-blending recipes tuned for peak methane & stability",
    problemSolved: "Prevents digester souring while maximizing RNG output",
    description:
      "Using graded intake inventory from nearby farms and food processors, our optimizer computes the exact daily feeding recipe—balancing high-lipid food waste with nitrogen-rich manure—to maximize CH4 yield without breaching microbial toxicity thresholds.",
    metrics: [
      { label: "Methane Yield Uplift", value: "+18.4% CH4", accent: "text-emerald-500" },
      { label: "Recommended Blend", value: "45% Manure / 35% Mash / 20% Pulp" },
      { label: "Tank pH Stability", value: "7.18 ± 0.04", accent: "text-cyan-500" },
    ],
  },
  {
    id: 3,
    tag: "STAGE 04 · CIRCULAR MRV",
    title: "Automated MRV & Bio-Fertilizer Dispatch",
    subtitle: "50–100 km regional matching + auditable RNG & carbon credit logs",
    problemSolved: "Automates credit verification & closes the nutrient loop",
    description:
      "DigestiFlow matches regional organic waste within a 50–100 km haul radius to plants with spare capacity, dispatches nutrient-rich digestate bio-fertilizer back to partner farms, and compiles tamper-evident MRV logs for RNG, RIN/REGO, and carbon credit registries.",
    metrics: [
      { label: "Haul Radius Match", value: "62 km Optimal", accent: "text-cyan-500" },
      { label: "Digestate Returned", value: "420 t/mo Bio-NPK", accent: "text-emerald-500" },
      { label: "MRV Audit Readiness", value: "100% Automated", accent: "text-amber-500" },
    ],
  },
];

function StageVisual({ activeStage }: { activeStage: number }) {
  if (activeStage === 0) {
    return (
      <div className="relative h-full min-h-[300px] rounded-2xl border border-emerald-500/20 bg-slate-950/95 p-5 text-white overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
          <span className="inline-flex items-center gap-1.5">
            <Camera className="h-4 w-4" /> INTAKE_BAY_CAM_01 · EDGE_CV
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5">380ms INFERENCE</span>
        </div>

        {/* Simulated Conveyor & CV Bounding Boxes */}
        <div className="relative my-4 h-44 rounded-xl border border-white/10 bg-[#070B09] overflow-hidden flex items-center justify-center">
          {/* Scanning laser line */}
          <motion.div
            animate={{ x: ["-45%", "45%", "-45%"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_18px_#06B6D4] z-20"
          />

          {/* Feedstock load blocks with CV bounding boxes */}
          <div className="grid grid-cols-3 gap-3 px-4 w-full z-10">
            <motion.div
              animate={{ scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="rounded-lg border-2 border-emerald-400/80 bg-emerald-500/10 p-2.5"
            >
              <div className="text-[10px] font-mono text-emerald-300">BREWERY_MASH</div>
              <div className="mt-1 text-xs font-bold">C:N 21.4</div>
              <div className="text-[10px] text-slate-300">Moist: 76%</div>
            </motion.div>

            <motion.div
              animate={{ scale: [1, 0.97, 1] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              className="rounded-lg border-2 border-cyan-400/80 bg-cyan-500/10 p-2.5"
            >
              <div className="text-[10px] font-mono text-cyan-300">DAIRY_WHEY</div>
              <div className="mt-1 text-xs font-bold">C:N 14.2</div>
              <div className="text-[10px] text-slate-300">Moist: 91%</div>
            </motion.div>

            <motion.div
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="rounded-lg border-2 border-amber-400/80 bg-amber-500/10 p-2.5"
            >
              <div className="flex items-center gap-1 text-[10px] font-mono text-amber-300">
                <AlertTriangle className="h-3 w-3" /> FILM_CHECK
              </div>
              <div className="mt-1 text-xs font-bold">0.1% Plastic</div>
              <div className="text-[10px] text-emerald-300">Cleared for Tank</div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
          <div className="rounded-lg bg-white/5 py-2">NIR Moisture: 74.2%</div>
          <div className="rounded-lg bg-white/5 py-2 text-emerald-400">Batch Grade: A+</div>
          <div className="rounded-lg bg-white/5 py-2 text-cyan-400">Tipping Fee: Verified</div>
        </div>
      </div>
    );
  }

  if (activeStage === 1) {
    return (
      <div className="relative h-full min-h-[300px] rounded-2xl border border-cyan-500/20 bg-slate-950/95 p-5 text-white overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-4 w-4" /> VFA_SOFT_SENSOR · DIGITAL_TWIN
          </span>
          <span className="rounded bg-amber-500/20 text-amber-300 px-2 py-0.5">
            72h CRASH HORIZON
          </span>
        </div>

        {/* Animated SVG Curve: Unmonitored Souring vs DigestiFlow Stabilization */}
        <div className="relative my-4 h-44 rounded-xl border border-white/10 bg-[#070B09] p-3">
          <svg viewBox="0 0 360 130" className="w-full h-full overflow-visible">
            {/* Threshold line */}
            <line
              x1="0"
              y1="38"
              x2="360"
              y2="38"
              stroke="#EF4444"
              strokeDasharray="4 4"
              strokeOpacity="0.6"
            />
            <text x="6" y="32" fill="#FCA5A5" fontSize="9" fontFamily="monospace">
              ACIDIFICATION THRESHOLD (VFA &gt; 3,000 mg/L)
            </text>

            {/* Unmonitored crash curve */}
            <motion.path
              d="M 10 105 Q 90 98 150 78 T 250 32 T 345 14"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="5 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />

            {/* DigestiFlow stabilized curve */}
            <motion.path
              d="M 10 105 Q 90 98 150 78 Q 200 66 250 74 T 345 84"
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
            />

            {/* Early warning node */}
            <motion.circle
              cx="150"
              cy="78"
              r="5"
              fill="#06B6D4"
              animate={{ r: [4, 7, 4] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            <text x="122" y="96" fill="#22D3EE" fontSize="8.5" fontFamily="monospace">
              -72h AI ALERT
            </text>
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> DigestiFlow Controlled VFA
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-400">
            <ShieldAlert className="h-3.5 w-3.5" /> Unmonitored Souring Risk
          </span>
        </div>
      </div>
    );
  }

  if (activeStage === 2) {
    return (
      <div className="relative h-full min-h-[300px] rounded-2xl border border-emerald-500/20 bg-slate-950/95 p-5 text-white overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
          <span className="inline-flex items-center gap-1.5">
            <FlaskConical className="h-4 w-4" /> CO_DIGESTION_OPTIMIZER
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5">+18.4% CH4 YIELD</span>
        </div>

        {/* Animated Recipe Streams into Digester */}
        <div className="my-4 space-y-3">
          {[
            { name: "Dairy Manure (Base Nitrogen)", pct: 45, color: "bg-emerald-500" },
            { name: "Brewery Mash (High Carbon)", pct: 35, color: "bg-cyan-400" },
            { name: "Fruit Pulp (Fast Hydrolysis)", pct: 20, color: "bg-amber-400" },
          ].map((item, idx) => (
            <div key={item.name} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">{item.name}</span>
                <span className="text-white font-semibold">{item.pct}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.9, delay: idx * 0.15 }}
                  className={`h-full rounded-full ${item.color}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono text-emerald-300">OPTIMAL TANK TARGET</p>
            <p className="text-sm font-bold">65.4% CH4 · pH 7.18 · 38.5°C</p>
          </div>
          <Gauge className="h-7 w-7 text-emerald-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[300px] rounded-2xl border border-amber-500/20 bg-slate-950/95 p-5 text-white overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono text-amber-400">
        <span className="inline-flex items-center gap-1.5">
          <RefreshCw className="h-4 w-4 animate-spin" style={{ animationDuration: "6s" }} />{" "}
          CIRCULAR_MRV &amp; DISPATCH
        </span>
        <span className="rounded bg-emerald-500/20 text-emerald-300 px-2 py-0.5">
          AUDIT LOG #9482
        </span>
      </div>

      {/* Circular Loop Nodes */}
      <div className="my-4 grid grid-cols-3 gap-2.5 items-center text-center">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.6, repeat: Infinity }}
          className="rounded-xl border border-cyan-400/40 bg-cyan-500/10 p-3"
        >
          <Truck className="h-5 w-5 text-cyan-400 mx-auto mb-1" />
          <p className="text-[11px] font-mono font-semibold">Farms &amp; Food</p>
          <p className="text-[10px] text-slate-400">50–100 km radius</p>
        </motion.div>

        <motion.div
          animate={{ scale: [0.97, 1.03, 0.97] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="rounded-xl border border-emerald-400/60 bg-emerald-500/15 p-3"
        >
          <Cpu className="h-5 w-5 text-emerald-400 mx-auto mb-1" />
          <p className="text-[11px] font-mono font-semibold">DigestiFlow AD</p>
          <p className="text-[10px] text-emerald-300">RNG + Bio-NPK</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.6, repeat: Infinity }}
          className="rounded-xl border border-amber-400/40 bg-amber-500/10 p-3"
        >
          <FileCheck2 className="h-5 w-5 text-amber-400 mx-auto mb-1" />
          <p className="text-[11px] font-mono font-semibold">Credit Registry</p>
          <p className="text-[10px] text-slate-400">RIN / Carbon MRV</p>
        </motion.div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#070B09] p-3 font-mono text-[11px] space-y-1 text-slate-300">
        <div className="flex justify-between">
          <span className="text-emerald-400">✓ Digestate Dispatched:</span>
          <span>18.5t → Oakridge Dairy</span>
        </div>
        <div className="flex justify-between">
          <span className="text-cyan-400">✓ MRV Hash Logged:</span>
          <span>+14.2 tCO2e Verified</span>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [activeStage, setActiveStage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % STAGES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [autoPlay]);

  const stage = STAGES[activeStage];

  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-28 border-t border-emerald-950/10 dark:border-white/10 bg-[#EEF4F0]/60 dark:bg-[#0C1310]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Layers className="h-4 w-4" /> End-to-End Product Workflow
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              How the Circular Bio-Energy OS Works
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
              Competitors only monitor inside the digester fence. DigestiFlow AI connects external
              waste grading and 50–100 km logistics with internal microbial control and automated
              credit MRV.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-xl border border-emerald-950/15 dark:border-white/15 bg-white dark:bg-white/[0.04] px-4 py-2.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors cursor-pointer"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5 text-amber-500" /> Pause Auto-Cycle
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-500" /> Auto-Cycle Simulator
              </>
            )}
          </button>
        </div>

        {/* Interactive Stage Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {STAGES.map((item, idx) => {
            const isActive = idx === activeStage;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveStage(idx);
                  setAutoPlay(false);
                }}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  isActive
                    ? "border-emerald-500 bg-white dark:bg-[#131F19] shadow-lg shadow-emerald-500/10"
                    : "border-emerald-950/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.02] hover:border-emerald-500/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-mono font-bold ${
                      isActive ? "text-emerald-500" : "text-slate-400"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  )}
                </div>
                <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Simulator Panel */}
        <div className="rounded-3xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-[#101915] p-5 sm:p-8 shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Explanation */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-lg bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  {stage.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {stage.title}
                </h3>
                <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                  Solves: {stage.problemSolved}
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {stage.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {stage.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-emerald-950/10 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-3"
                    >
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {m.label}
                      </p>
                      <p
                        className={`mt-1 text-sm font-bold ${
                          m.accent || "text-slate-900 dark:text-white"
                        }`}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Animated Visual */}
              <div className="lg:col-span-6">
                <StageVisual activeStage={activeStage} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Vendor-Neutral Edge-to-Cloud Architecture Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Camera,
              title: "Edge CV Inference",
              desc: "On-site vision & NIR grading runs locally with sub-second latency.",
            },
            {
              icon: Database,
              title: "Cloud Time-Series ML",
              desc: "Vendor-neutral distributed training & 72h microbial forecasting.",
            },
            {
              icon: Radio,
              title: "Encrypted SCADA / OPC-UA",
              desc: "Read/advisory bridge for Siemens, Rockwell & industrial PLCs.",
            },
            {
              icon: Lock,
              title: "Immutable MRV Ledger",
              desc: "Audit-ready carbon, RIN, and REGO credit telemetry exports.",
            },
          ].map((arch) => (
            <div
              key={arch.title}
              className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-4 flex items-start gap-3.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                <arch.icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{arch.title}</h4>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {arch.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
