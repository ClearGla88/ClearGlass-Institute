"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { hero } from "@/content/home";
import { status } from "@/lib/status";

/**
 * The hero "command console". The animated traces are decoration only. The
 * figures in the record panel are real: they are read from the formation record.
 */
export function HeroConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [36, -36]);

  return (
    <motion.div ref={ref} style={{ y }} className="relative">
      <div className="glass-strong relative overflow-hidden p-5 sm:p-6">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-signal-400/10 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-6 top-16 h-px bg-signal-300/40 motion-safe:animate-scan" />

        <div className="relative flex items-center justify-between">
          <p className="label-mono text-signal-300">Public-interest console</p>
          <p className="label-mono flex items-center gap-2 text-subtle">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-300 motion-safe:animate-pulse-soft" />
            Standby
          </p>
        </div>

        <ul className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3" aria-label="Areas of work, all planned">
          {hero.consoleModules.map((module, index) => (
            <li key={module.code} className="rounded-xl border border-slate-line bg-ink-900/60 p-3">
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="label-mono text-[0.6rem] text-subtle">
                  {module.code}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-signal-400 motion-safe:animate-pulse-soft"
                  style={{ animationDelay: `${index * 0.35}s` }}
                />
              </div>
              <p className="mt-2 text-sm font-medium leading-tight text-text">{module.name}</p>
              <p className="label-mono mt-1 text-[0.6rem] text-amber-300">Planned</p>
              <svg aria-hidden="true" viewBox="0 0 120 24" className="mt-2 h-5 w-full">
                <polyline
                  points="0,16 14,12 24,18 36,8 50,14 62,6 76,15 90,10 104,17 120,9"
                  fill="none"
                  stroke="#64abff"
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                  className="motion-safe:animate-trace"
                  style={{ animationDelay: `${index * 0.5}s` }}
                />
              </svg>
            </li>
          ))}
        </ul>

        <div className="relative mt-4 rounded-xl border border-signal-400/25 bg-ink-950/70 p-4">
          <p className="label-mono text-[0.62rem] text-signal-300">Formation record · as of {status.asOf}</p>
          <dl className="mt-3 grid grid-cols-3 gap-3 text-center">
            <div>
              <dt className="label-mono text-[0.58rem] text-subtle">Conditions</dt>
              <dd className="mt-1 font-mono text-lg text-text">
                {status.conditionsMet}/{status.conditionsTotal}
              </dd>
            </div>
            <div>
              <dt className="label-mono text-[0.58rem] text-subtle">Published</dt>
              <dd className="mt-1 font-mono text-lg text-text">{status.firstBriefPublished ? "Yes" : "None yet"}</dd>
            </div>
            <div>
              <dt className="label-mono text-[0.58rem] text-subtle">Stage</dt>
              <dd className="mt-1 font-mono text-lg text-text">{status.incorporated ? "Inc." : "Proposed"}</dd>
            </div>
          </dl>
          <div aria-hidden="true" className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-signal-500 to-aqua-300"
              style={{ width: `${Math.max(2, (status.conditionsMet / status.conditionsTotal) * 100)}%` }}
            />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute -inset-px -z-10 rounded-[1.4rem] bg-gradient-to-br from-signal-400/30 via-transparent to-aqua-300/20 blur-xl" />
    </motion.div>
  );
}
