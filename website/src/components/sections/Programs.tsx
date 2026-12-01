import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeader, StatusPill } from "@/components/ui";
import { programs } from "@/content/home";

export function Programs() {
  return (
    <Section id="programs" labelledBy="programs-title">
      <Reveal>
        <SectionHeader id="programs-title" label={programs.label} title={programs.title} intro={programs.intro} />
      </Reveal>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {programs.items.map((program, index) => (
          <Reveal as="li" key={program.title} delay={(index % 3) * 0.06} className="glass lift flex h-full flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <span aria-hidden="true" className="label-mono pt-1 text-subtle">
                  P-{String(index + 1).padStart(2, "0")}
                </span>
                <StatusPill status={program.status} />
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-text">{program.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{program.description}</p>
              <dl className="mt-4 space-y-2 border-t border-slate-line pt-4 text-sm">
                <div className="flex gap-2">
                  <dt className="label-mono w-20 shrink-0 pt-0.5 text-[0.62rem] text-subtle">Audience</dt>
                  <dd className="text-muted">{program.audience}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="label-mono w-20 shrink-0 pt-0.5 text-[0.62rem] text-subtle">Format</dt>
                  <dd className="text-muted">{program.format}</dd>
                </div>
              </dl>
              {program.note ? <p className="mt-3 text-xs leading-relaxed text-subtle">{program.note}</p> : null}
              <div className="mt-auto pt-5">
                <Link href={program.cta.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-300 hover:text-signal-200">
                  {program.cta.label}
                  <span className="sr-only">: {program.title}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
        ))}
      </ul>
    </Section>
  );
}
