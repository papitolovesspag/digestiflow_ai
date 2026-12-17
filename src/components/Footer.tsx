"use client";

import React from "react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-emerald-950/10 dark:border-white/10 bg-[#EEF4F0]/80 dark:bg-[#070B09] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo size={32} />

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <a href="#home" className="hover:text-emerald-500 transition-colors">
            Home
          </a>
          <a href="#how-it-works" className="hover:text-emerald-500 transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-emerald-500 transition-colors">
            Pricing
          </a>
          <a href="#about" className="hover:text-emerald-500 transition-colors">
            About Us
          </a>
          <a href="#contact" className="hover:text-emerald-500 transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          © 2026 DigestiFlow AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
