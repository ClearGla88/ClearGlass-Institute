import Link from "next/link";
import { Logo } from "@/components/Logo";
import { contactNotice, mission } from "@/content/home";
import { nav, repoFile, site } from "@/lib/site";
import { status } from "@/lib/status";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 border-t border-slate-line bg-ink-950/80">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{mission.statement}</p>
          <p className="mt-3 font-display text-signal-200">{site.promise}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="label-mono text-subtle">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#updates" className="text-muted hover:text-text">
                Updates
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="label-mono text-subtle">Governance</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/governance/" className="text-muted hover:text-text">Governance and formation record</Link>
            </li>
            <li>
              <a href={repoFile("clearglass-institute/package/04_CONFLICT_AND_RELATED_PARTY_POLICY.md")} className="text-muted hover:text-text">
                Conflict-of-interest policy (draft)
              </a>
            </li>
            <li>
              <Link href="/privacy/" className="text-muted hover:text-text">Privacy</Link>
            </li>
            <li>
              <Link href="/accessibility/" className="text-muted hover:text-text">Accessibility statement</Link>
            </li>
            <li>
              <a href={site.repository} className="text-muted hover:text-text">Public repository</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="label-mono text-subtle">Contact</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{contactNotice}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Questions and corrections:{" "}
            <a href={`${site.repository}/issues/new/choose`} className="text-signal-300 underline underline-offset-4 hover:text-signal-200">
              open an issue
            </a>
            .
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">Social media: none yet.</p>
        </div>
      </div>
      <div className="border-t border-slate-line">
        <div className="mx-auto w-full max-w-6xl space-y-3 px-4 py-8 text-xs leading-relaxed text-subtle sm:px-6 lg:px-8">
          <p>{status.charityDisclaimer}</p>
          <p>{status.separationDisclaimer}</p>
          <p>
            This site and parts of its text were drafted with AI assistance, as the Institute&apos;s draft AI-use policy requires it to say. Every status statement is generated from the public formation record.
          </p>
          <p>
            © {year} Desmond Otieno. Code released under the MIT License. The licence for written content is awaiting legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
