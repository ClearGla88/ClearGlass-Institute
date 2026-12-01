import { Reveal } from "@/components/Reveal";
import { Section, SectionHeader, StatusPill } from "@/components/ui";
import { impact } from "@/content/home";

export function Impact() {
  return (
    <Section id="impact" labelledBy="impact-title">
      <Reveal>
        <SectionHeader id="impact-title" label={impact.label} title={impact.title} intro={impact.intro} />
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {impact.indicators.map((indicator, index) => (
          <Reveal as="li" key={indicator.name} delay={index * 0.06} className="glass flex h-full flex-col p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-text">{indicator.name}</h3>
            </div>
            <div className="mt-2">
              <StatusPill status={indicator.status} />
            </div>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="label-mono text-[0.6rem] text-subtle">Current</dt>
                <dd className="mt-1 font-mono text-xl text-text">{indicator.current}</dd>
              </div>
              <div>
                <dt className="label-mono text-[0.6rem] text-subtle">Year-one target</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{indicator.target}</dd>
              </div>
              <div>
                <dt className="label-mono text-[0.6rem] text-subtle">How it will be counted</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{indicator.method}</dd>
              </div>
            </dl>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
