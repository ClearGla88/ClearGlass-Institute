import { Reveal } from "@/components/Reveal";
import { Icon, Section, SectionHeader } from "@/components/ui";
import { mission } from "@/content/home";

export function Mission() {
  return (
    <Section id="mission" labelledBy="mission-title">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <Reveal>
          <SectionHeader id="mission-title" label={mission.label} title={mission.title} intro={mission.body} />
        </Reveal>
        <Reveal delay={0.1}>
          <figure className="glass p-6">
            <p className="label-mono text-signal-300">Our mission</p>
            <blockquote className="mt-3 text-lg leading-relaxed text-text">{mission.statement}</blockquote>
            <figcaption className="mt-5 border-t border-slate-line pt-4 font-display text-xl text-signal-200">{mission.promise}</figcaption>
          </figure>
        </Reveal>
      </div>
      <ul className="mt-14 grid gap-4 md:grid-cols-3">
        {mission.pillars.map((pillar, index) => (
          <Reveal as="li" key={pillar.title} delay={index * 0.08} className="glass lift h-full p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-signal-400/30 bg-signal-400/10 text-signal-300">
                <Icon name={pillar.icon} />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-text">{pillar.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{pillar.text}</p>
            </Reveal>
        ))}
      </ul>
    </Section>
  );
}
