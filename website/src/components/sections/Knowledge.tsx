import { Info } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ResourceHub } from "@/components/ResourceHub";
import { Section, SectionHeader } from "@/components/ui";
import { knowledge } from "@/content/home";

export function Knowledge() {
  return (
    <Section id="knowledge" labelledBy="knowledge-title">
      <Reveal>
        <SectionHeader id="knowledge-title" label={knowledge.label} title={knowledge.title} intro={knowledge.intro} />
      </Reveal>
      <ResourceHub />
      <p className="mt-8 flex max-w-3xl items-start gap-3 rounded-xl border border-slate-line bg-white/[0.03] p-4 text-sm leading-relaxed text-muted">
        <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-signal-300" />
        <span>{knowledge.disclaimer}</span>
      </p>
    </Section>
  );
}
