import type { ReactNode } from "react";

export function PageShell({ label, title, intro, children }: { label: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24">
      <header>
        <p className="label-mono flex items-center gap-3 text-signal-300">
          <span aria-hidden="true" className="h-px w-8 bg-signal-400/70" />
          {label}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-text sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>
      </header>
      <div className="prose-site mt-10">{children}</div>
    </article>
  );
}
