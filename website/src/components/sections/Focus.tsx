import { Reveal } from "@/components/Reveal";
import { Icon, Section, SectionHeader } from "@/components/ui";
import { focus } from "@/content/home";

export function Focus() {
  return (
    <Section id="focus" labelledBy="focus-title">
      <Reveal>
        <SectionHeader id="focus-title" label={focus.label} title={focus.title} intro={focus.intro} />
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {focus.areas.map((area, index) => (
          <Reveal as="li" key={area.title} delay={(index % 3) * 0.06} className="glass lift group relative h-full overflow-hidden p-6">
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-signal-400/10 blur-2xl transition-opacity group-hover:opacity-100 sm:opacity-60" />
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-signal-400/30 bg-signal-400/10 text-signal-300">
                  <Icon name={area.icon} />
                </span>
                <span aria-hidden="true" className="label-mono text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-text">{area.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{area.text}</p>
            </Reveal>
        ))}
      </ul>
    </Section>
  );
}
