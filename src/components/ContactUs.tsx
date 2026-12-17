"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";

export function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 border-t border-emerald-950/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Info (Strictly 1 Email & 1 Phone Placeholder) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Contact Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Ready to Stabilize Your Digester &amp; Unlock New Revenue?
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Reach out to schedule a technical walkthrough, pilot deployment, or regional
              feedstock partnership.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href="mailto:charles@digestiflowai.site"
                className="flex items-center gap-4 rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
                    Business Email
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    charles@digestiflowai.site
                  </p>
                </div>
              </a>

              <a
                href="tel:+2347086259648"
                className="flex items-center gap-4 rounded-2xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
                    Phone Number
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    +2347086259648
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-3xl border border-emerald-950/10 dark:border-white/10 bg-white dark:bg-[#101915] p-6 sm:p-8 shadow-xl"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Inquiry Received
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Thank you for contacting DigestiFlow AI. We will review your plant or feedstock
                  details and follow up shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-xl border border-emerald-500/40 px-4 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-emerald-950/15 dark:border-white/15 bg-slate-50 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@biogasplant.com"
                      className="w-full rounded-xl border border-emerald-950/15 dark:border-white/15 bg-slate-50 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                      Organization / Plant Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="GreenValley RNG Facility"
                      className="w-full rounded-xl border border-emerald-950/15 dark:border-white/15 bg-slate-50 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                      Interest Area
                    </label>
                    <select className="w-full rounded-xl border border-emerald-950/15 dark:border-white/15 bg-slate-50 dark:bg-[#0D1411] px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none">
                      <option>Plant Optimization SaaS Pilot</option>
                      <option>Feedstock / Bio-Fertilizer Matching</option>
                      <option>Automated Carbon / RNG MRV</option>
                      <option>Enterprise Multi-Plant Deployment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your digester capacity (MW), feedstock mix, or regional waste goals..."
                    className="w-full rounded-xl border border-emerald-950/15 dark:border-white/15 bg-slate-50 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  Send Inquiry
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
