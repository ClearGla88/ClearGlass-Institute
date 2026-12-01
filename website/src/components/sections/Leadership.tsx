import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FormationRecord } from "@/components/FormationRecord";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeader, StatusPill } from "@/components/ui";
import { founder, governance } from "@/content/home";
import { repoFile } from "@/lib/site";
import { status } from "@/lib/status";

export function Leadership() {
  return (
    <Section id="governance" labelledBy="governance-title">
      <Reveal>
        <SectionHeader id="governance-title" label={governance.label} title={governance.title} intro={governance.intro} />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="glass-strong h-full p-6">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-2xl border border-signal-400/40 bg-signal-400/10 font-display text-2xl text-signal-200">
              DO
            </span>
            <div>
              <h3 className="text-xl font-semibold text-text">{founder.name}</h3>
              <p className="text-signal-200">{founder.role}</p>
              <p className="text-sm text-subtle">{founder.roleNote}</p>
            </div>
          </div>
          <p className="mt-5 leading-relaxed text-muted">{founder.bio}</p>
          <p className="mt-4 rounded-xl border border-amber-300/30 bg-amber-300/5 p-3 text-sm leading-relaxed text-muted">{founder.disclosure}</p>
        </Reveal>

        <Reveal delay={0.08} className="glass h-full p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl text-text">Formation record</h3>
            <p className="label-mono text-subtle">
              {status.conditionsMet} of {status.conditionsTotal} conditions · as of {status.asOf}
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The Institute may describe itself as an operating not-for-profit only when all ten are recorded, each with its date and where the evidence is kept.
          </p>
          <FormationRecord />
          <Link href="/governance/#record" className="mt-4 inline-block text-sm font-medium text-signal-300 hover:text-signal-200">
            Full record and milestones
          </Link>
        </Reveal>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {governance.items.map((item, index) => {
          const href = "path" in item && item.path ? repoFile(item.path, "anchor" in item ? item.anchor : undefined) : "href" in item ? item.href : undefined;
          return (
            <Reveal as="li" key={item.title} delay={(index % 4) * 0.05} className="glass flex h-full flex-col p-5">
              <StatusPill status={item.status} />
              <h3 className="mt-3 font-semibold text-text">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.text}</p>
              {href ? (
                <a href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-signal-300 hover:text-signal-200">
                  Read it
                  <span className="sr-only">: {item.title}</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              ) : null}
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
