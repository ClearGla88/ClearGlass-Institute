import { Reveal } from "@/components/Reveal";
import { Icon, Section, SectionHeader } from "@/components/ui";
import { audiences } from "@/content/home";

export function Audiences() {
  return (
    <Section id="community" labelledBy="community-title">
      <Reveal>
        <SectionHeader id="community-title" label={audiences.label} title={audiences.title} />
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {audiences.items.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 0.05} className="glass lift h-full p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-signal-400/30 bg-signal-400/10 text-signal-300">
              <Icon name={item.icon} />
            </span>
            <h3 className="mt-4 font-semibold text-text">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
