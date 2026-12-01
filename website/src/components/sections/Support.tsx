import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Icon, Section, SectionHeader, StatusPill } from "@/components/ui";
import { support } from "@/content/home";
import { donationsOpen, site } from "@/lib/site";
import { status } from "@/lib/status";

export function Support() {
  return (
    <Section id="support" labelledBy="support-title">
      <Reveal>
        <SectionHeader id="support-title" label={support.label} title={support.title} intro={support.intro} />
      </Reveal>
      <p className="mt-6 max-w-3xl rounded-xl border border-amber-300/30 bg-amber-300/5 p-4 text-sm leading-relaxed text-text">
        {status.charityDisclaimer}
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {support.options.map((option, index) => (
          <Reveal as="li" key={option.title} delay={index * 0.06} className="glass lift flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-signal-400/30 bg-signal-400/10 text-signal-300">
                <Icon name={option.icon} />
              </span>
              <StatusPill status={option.title === "Make a donation" && donationsOpen ? "Open" : option.status} />
            </div>
            <h3 className="mt-4 font-semibold text-text">{option.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{option.text}</p>
            {option.title === "Make a donation" && donationsOpen ? (
              <a href={site.donationUrl} className="btn btn-primary mt-4">
                Donate
              </a>
            ) : null}
            {"cta" in option && option.cta ? (
              <a href={option.cta.href} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-signal-300 hover:text-signal-200">
                {option.cta.label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            ) : null}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
