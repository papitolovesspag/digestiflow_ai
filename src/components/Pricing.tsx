"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

interface Tier {
  name: string;
  capacity: string;
  monthlyPrice: string;
  annualPrice: string;
  description: string;
  popular?: boolean;
  features: string[];
  cta: string;
}

const TIERS: Tier[] = [
  {
    name: "Pilot / Farm-Scale",
    capacity: "Up to 0.5 MW Digester",
    monthlyPrice: "$490",
    annualPrice: "$390",
    description:
      "For single-farm anaerobic digesters and pilot co-digestion units eliminating blind batch loading.",
    features: [
      "1 Intake Bay Edge CV Camera Feed",
      "AI VFA & Ammonia Soft-Sensor Twin",
      "48-Hour Early Acidification Alerts",
      "Daily Co-Digestion Blending Advisory",
      "Basic Digestate Nutrient Tracking",
    ],
    cta: "Start Farm Pilot",
  },
  {
    name: "Commercial AD Plant OS",
    capacity: "Up to 3.0 MW Capacity",
    monthlyPrice: "$1,850",
    annualPrice: "$1,480",
    popular: true,
    description:
      "Full autonomous control & regional feedstock matching for commercial RNG and food-waste plants.",
    features: [
      "Up to 4 Intake Bay CV + NIR Sensors",
      "72-Hour Microbial Crash Prevention Twin",
      "Automated Co-Digestion Recipe Optimizer",
      "50–100 km Regional Waste & Bio-NPK Matching",
      "Read/Advisory PLC & SCADA Telemetry Bridge",
      "Standard Carbon & RNG MRV Export Logs",
    ],
    cta: "Deploy Plant OS",
  },
  {
    name: "Enterprise Grid & MRV",
    capacity: "Multi-Plant Fleet (3+ MW)",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    description:
      "Tailored multi-site orchestration for waste utilities, agribusinesses, and renewable gas portfolios.",
    features: [
      "Unlimited Digester Tanks & Intake Bays",
      "Custom Siemens / Rockwell PLC Integration",
      "Automated RIN, REGO & Carbon Registry MRV",
      "Fleet-Wide Feedstock & Digestate Dispatch",
      "Dedicated Bio-Process Engineering Support",
      "On-Premise or Private Cloud Deployment",
    ],
    cta: "Contact Sales",
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-28 border-t border-emerald-950/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Transparent Industrial SaaS
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Pricing Scaled to Digester Capacity
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Start with a single tank or deploy across a regional bio-energy network.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-white/[0.04] p-1.5">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                !annual
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                annual
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              Annual <span className="font-mono text-[10px] opacity-80">(-20%)</span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between rounded-3xl p-7 border transition-all ${
                tier.popular
                  ? "border-emerald-500 bg-white dark:bg-[#111D17] shadow-2xl shadow-emerald-500/15 lg:-translate-y-2"
                  : "border-emerald-950/10 dark:border-white/10 bg-white/80 dark:bg-white/[0.03]"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-bold text-slate-950 shadow">
                  <Sparkles className="h-3.5 w-3.5" /> Most Popular
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{tier.name}</h3>
                </div>
                <p className="mt-1 text-xs font-mono text-cyan-600 dark:text-cyan-400">
                  {tier.capacity}
                </p>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold font-mono text-slate-900 dark:text-white">
                    {annual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  {tier.monthlyPrice !== "Custom" && (
                    <span className="text-sm text-slate-500 dark:text-slate-400">/ month</span>
                  )}
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-emerald-950/10 dark:border-white/10 pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  tier.popular
                    ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                    : "border border-emerald-950/15 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] hover:border-emerald-500/50 text-slate-900 dark:text-white"
                }`}
              >
                {tier.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Transparent Monetization Add-ons */}
        <div className="mt-10 rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-[#EEF4F0]/70 dark:bg-white/[0.02] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-mono text-xs uppercase text-emerald-600 dark:text-emerald-400 font-semibold">
              PLC / SCADA Onboarding
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              One-time commissioning fee for industrial gateway setup and edge camera calibration.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase text-cyan-600 dark:text-cyan-400 font-semibold">
              Marketplace Brokerage
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Small transaction fee on matched feedstock tipping fees and outgoing bio-fertilizer
              sales.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase text-amber-600 dark:text-amber-400 font-semibold">
              Environmental Credit MRV
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Performance-aligned share on verified carbon, RIN, and REGO credits unlocked via
              automated MRV.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
