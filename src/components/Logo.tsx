"use client";

import React from "react";

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 36, showText = true, className = "" }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(16,185,129,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="df-logo-grad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="55%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="df-logo-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F1915" />
            <stop offset="100%" stopColor="#090D0B" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#df-logo-bg)" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="url(#df-logo-grad)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M32 12C20.954 12 12 20.954 12 32C12 43.046 20.954 52 32 52C40.52 52 47.795 46.67 50.678 39.16"
          stroke="url(#df-logo-grad)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M32 20C32 20 40 27.2 40 33.5C40 37.918 36.418 41.5 32 41.5C27.582 41.5 24 37.918 24 33.5C24 29.8 26.5 26.3 29.1 23.7C29.3 26.4 30.8 28.2 32.5 29C31.8 25.9 32 20 32 20Z"
          fill="url(#df-logo-grad)"
        />
        <circle cx="49" cy="22" r="3.5" fill="#10B981" />
        <circle cx="49" cy="22" r="6" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Digesti<span className="text-emerald-500">Flow</span>{" "}
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              AI
            </span>
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Bio-Energy OS
          </span>
        </div>
      )}
    </div>
  );
}
