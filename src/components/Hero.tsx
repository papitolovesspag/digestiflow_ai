"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cpu,
  Flame,
  Leaf,
  Play,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { BioCanvasBackground } from "./BioCanvasBackground";

const LIVE_TICKERS = [
  {
    batch: "Brewery Mash + Dairy Whey",
    ch4: "64.8%",
    vfa: "1,120 mg/L",
    horizon: "72h Nominal",
    mrv: "+14.2 tCO2e",
    cnRatio: "26.4 : 1",
  },
  {
    batch: "Swine Manure + Fruit Pulp",
    ch4: "61.5%",
    vfa: "1,380 mg/L",
    horizon: "68h Stable",
    mrv: "+11.8 tCO2e",
    cnRatio: "24.8 : 1",
  },
  {
    batch: "Silage + Food Processor Slurry",
    ch4: "66.2%",
    vfa: "980 mg/L",
    horizon: "72h Optimal",
    mrv: "+16.5 tCO2e",
    cnRatio: "27.1 : 1",
  },
];

export function Hero() {
  const [tickerIdx, setTickerIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % LIVE_TICKERS.length);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  const current = LIVE_TICKERS[tickerIdx];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-bio-grid"
    >
      <BioCanvasBackground />

      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-emerald-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Autonomous Waste-to-Biogas &amp; Bio-Fertilizer OS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
            >
              Turn Volatile Organic Waste Into{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 bg-clip-text text-transparent">
                Predictable Biogas
              </span>{" "}
              &amp; Bio-Fertilizer.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
            >
              DigestiFlow AI bridges{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Agriculture, Waste Management, and Energy
              </span>
              . We combine edge computer vision intake grading, 72-hour VFA crash-prediction soft
              sensors, co-digestion recipe optimization, and automated MRV for RNG &amp; carbon
              credits.
            </motion.p>

            {/* Sector Bridge Pills */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap gap-2.5"
            >
              {[
                { icon: Sprout, label: "Agriculture & Digestate Return" },
                { icon: Truck, label: "50–100 km Feedstock Logistics" },
                { icon: Flame, label: "RNG & Methane Yield Control" },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-950/10 dark:border-white/10 bg-white/75 dark:bg-white/[0.04] px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 backdrop-blur-sm"
                >
                  <item.icon className="h-4 w-4 text-emerald-500" />
                  {item.label}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all"
              >
                <Play className="h-4 w-4 fill-current" />
                Explore Live OS Simulator
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-950/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] hover:border-emerald-500/50 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-white transition-all"
              >
                Request Plant Integration
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Live Digester Digital Twin Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-emerald-500/25 bg-white/90 dark:bg-[#0E1612]/90 p-5 sm:p-6 shadow-2xl shadow-emerald-950/15 dark:shadow-emerald-500/10 backdrop-blur-xl">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-emerald-950/10 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Digester Twin · Tank #02
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {current.batch}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  LIVE
                </span>
              </div>

              {/* Animated Wave / Reactor Visualization */}
              <div className="my-5 rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-slate-50 dark:bg-[#090D0B] p-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                  <span>MICROBIAL STABILITY INDEX</span>
                  <span className="text-emerald-500 font-semibold">{current.horizon}</span>
                </div>
                <div className="h-24 w-full flex items-end gap-1.5">
                  {[48, 62, 58, 71, 79, 75, 84, 88, 86, 92, 90, 95].map((val, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        height: [`${val - 8}%`, `${val}%`, `${val - 4}%`],
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: i * 0.12,
                        ease: "easeInOut",
                      }}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-500/40 via-emerald-500 to-cyan-400"
                    />
                  ))}
                </div>
              </div>

              {/* 4 Key Soft-Sensor Readouts */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Methane (CH4)</span>
                    <Flame className="h-3.5 w-3.5 text-amber-500" />
                  </div>
                  <p className="mt-1 text-xl font-bold font-mono text-slate-900 dark:text-white">
                    {current.ch4}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Inferred VFA</span>
                    <Activity className="h-3.5 w-3.5 text-cyan-500" />
                  </div>
                  <p className="mt-1 text-xl font-bold font-mono text-slate-900 dark:text-white">
                    {current.vfa}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Intake C:N Ratio</span>
                    <Leaf className="h-3.5 w-3.5 text-emerald-500" />
                  </div>
                  <p className="mt-1 text-xl font-bold font-mono text-slate-900 dark:text-white">
                    {current.cnRatio}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Verified MRV</span>
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  </div>
                  <p className="mt-1 text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    {current.mrv}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
