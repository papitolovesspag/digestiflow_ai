"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";

export function AboutUs() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 border-t border-emerald-950/10 dark:border-white/10 bg-[#EEF4F0]/60 dark:bg-[#0C1310]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Compass className="h-4 w-4" /> About DigestiFlow AI
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Our Mission: Closing the Loop Between Organic Waste, Clean Gas, and Living Soil
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Every year, farms and food processors pay steep disposal fees to haul nutrient-rich
              organic waste to landfills—where it decomposes into potent fugitive methane—while
              anaerobic digester operators struggle with biological souring, slow lab assays, and
              manual carbon credit paperwork.
            </p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              DigestiFlow AI exists to turn that fragmented chain into an autonomous, profitable
              Circular Bio-Energy Operating System. By unifying intake computer vision, AI soft
              sensors, co-digestion recipe optimization, and automated MRV, our objective is to make
              every regional digester resilient, high-yielding, and climate-verifiable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
                <Target className="h-5 w-5 text-emerald-500 mb-2" />
                <h3 className="font-bold text-slate-900 dark:text-white">What We Deliver</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Real-time feedstock grading, 72-hour VFA crash protection, and automated RNG &amp;
                  bio-fertilizer dispatch.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
                <Compass className="h-5 w-5 text-cyan-500 mb-2" />
                <h3 className="font-bold text-slate-900 dark:text-white">Overall Objective</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Eliminate organic landfill methane while unlocking reliable renewable gas and
                  circular bio-NPK revenue for local agriculture.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Single Founder / CEO Section (Placeholder for Photo & Bio) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-[#101915] p-6 sm:p-8 shadow-xl">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Leadership
              </span>

              {/* Founder Portrait */}
              <div className="mt-5 flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center gap-5">
                <div className="relative h-48 w-44 shrink-0 overflow-hidden rounded-2xl border border-emerald-500/35 shadow-lg shadow-emerald-500/10">
                  <Image
                    src="/founder-charles.jpg"
                    alt="Charles, Founder & CEO of DigestiFlow AI"
                    fill
                    className="object-cover object-top"
                    sizes="176px"
                    priority
                  />
                </div>

                <div className="text-center sm:text-left lg:text-center">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Charles</h3>
                  <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400 mt-0.5">
                    Founder &amp; CEO · DigestiFlow AI
                  </p>
                </div>
              </div>

              {/* Founder Bio */}
              <div className="mt-6 rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] p-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  Charles is the Founder &amp; CEO of DigestiFlow AI, building intelligent
                  industrial software at the intersection of applied AI, agricultural supply chains,
                  and clean bio-energy. Driven by the urgent need to eliminate organic landfill
                  emissions and make anaerobic digestion reliable for farms and food processors,
                  Charles leads the product vision behind DigestiFlow AI&apos;s edge computer vision,
                  microbial soft sensors, and automated MRV platform.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
