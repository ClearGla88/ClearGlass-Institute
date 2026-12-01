import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroConsole } from "@/components/HeroConsole";
import { Reveal } from "@/components/Reveal";
import { hero } from "@/content/home";
import { status, stageLabel } from "@/lib/status";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-14 sm:pt-20 lg:pb-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:px-8">
        <div>
          <Reveal>
            <p className="label-mono inline-flex items-center gap-2 rounded-full border border-signal-400/30 bg-signal-400/10 px-3 py-1.5 text-signal-200">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-300 motion-safe:animate-pulse-soft" />
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 id="hero-title" className="mt-6 font-display text-[2.6rem] leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-[4.2rem]">
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{hero.lead}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {hero.ctas.map((cta) => (
                <Link key={cta.href} href={cta.href} className={`btn btn-${cta.kind}`}>
                  {cta.label}
                  {cta.kind === "primary" ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 max-w-xl rounded-2xl border border-slate-line bg-white/[0.03] p-4">
              <p className="label-mono text-subtle">
                Status · {stageLabel()} · record as of {status.asOf}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{status.entityStatement}</p>
              <Link href="/governance/#record" className="mt-2 inline-block text-sm font-medium text-signal-300 hover:text-signal-200">
                See the formation record
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <HeroConsole />
        </Reveal>
      </div>
    </section>
  );
}
