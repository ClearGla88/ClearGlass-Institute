import { Check } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeader } from "@/components/ui";
import { updates } from "@/content/home";
import { site } from "@/lib/site";

export function Updates() {
  return (
    <Section id="updates" labelledBy="updates-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <SectionHeader id="updates-title" label={updates.label} title={updates.title} />
          <ul className="mt-6 space-y-3">
            {updates.topics.map((topic) => (
              <li key={topic} className="flex items-center gap-3 text-muted">
                <Check aria-hidden="true" className="h-4 w-4 text-aqua-300" />
                {topic}
              </li>
            ))}
          </ul>
          <a href={site.repository} className="btn btn-secondary mt-8">
            Follow progress on GitHub
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <NewsletterForm />
        </Reveal>
      </div>
    </Section>
  );
}
