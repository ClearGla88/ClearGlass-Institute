import type { ReactNode } from "react";
import {
  Building2,
  BrainCircuit,
  Eye,
  GraduationCap,
  HandCoins,
  Handshake,
  HeartHandshake,
  Landmark,
  Scale,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Status } from "@/content/home";

const ICONS: Record<string, LucideIcon> = {
  Building2,
  BrainCircuit,
  Eye,
  GraduationCap,
  HandCoins,
  Handshake,
  HeartHandshake,
  Landmark,
  Scale,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Store,
  Users,
};

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Component = ICONS[name] ?? Eye;
  return <Component aria-hidden="true" className={className} strokeWidth={1.6} />;
}

const STATUS_STYLE: Record<string, string> = {
  Planned: "border-amber-300/40 text-amber-300 bg-amber-300/10",
  "In preparation": "border-signal-300/45 text-signal-200 bg-signal-400/10",
  Draft: "border-violet-300/40 text-violet-300 bg-violet-300/10",
  "Not open yet": "border-slate-line text-muted bg-white/5",
  "Planned metric": "border-amber-300/40 text-amber-300 bg-amber-300/10",
  "Target set": "border-signal-300/45 text-signal-200 bg-signal-400/10",
  "Coming later": "border-slate-line text-muted bg-white/5",
  Open: "border-aqua-300/40 text-aqua-300 bg-aqua-300/10",
};

/** A visible status label. Every program, resource and offer carries one. */
export function StatusPill({ status }: { status: Status | string }) {
  return (
    <span
      className={`label-mono inline-flex w-fit shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.66rem] ${
        STATUS_STYLE[status] ?? STATUS_STYLE["Not open yet"]
      }`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      <span>
        <span className="sr-only">Status: </span>
        {status}
      </span>
    </span>
  );
}

export function SectionHeader({
  label,
  title,
  intro,
  id,
}: {
  label: string;
  title: string;
  intro?: ReactNode;
  id: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="label-mono flex items-center gap-3 text-signal-300">
        <span aria-hidden="true" className="h-px w-8 bg-signal-400/70" />
        {label}
      </p>
      <h2 id={id} className="mt-4 font-display text-3xl leading-tight text-text sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p> : null}
    </header>
  );
}

export function Section({
  id,
  labelledBy,
  children,
  className = "",
}: {
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
