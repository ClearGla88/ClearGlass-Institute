import { CircleCheck, CircleDashed } from "lucide-react";
import type { Step } from "@/lib/status";
import { status } from "@/lib/status";

/** The ten go/no-go conditions, straight from the formation record. */
export function FormationRecord({ steps = status.conditions, title }: { steps?: Step[]; title?: string }) {
  return (
    <div>
      {title ? <h3 className="font-display text-xl text-text">{title}</h3> : null}
      <ol className="mt-4 grid gap-2 sm:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step.key} className="flex items-start gap-3 rounded-xl border border-slate-line bg-white/[0.02] px-3 py-2.5">
            {step.met ? (
              <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-aqua-300" />
            ) : (
              <CircleDashed aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
            )}
            <span className="text-sm leading-snug text-muted">
              <span className="label-mono mr-2 text-[0.62rem] text-subtle">{String(index + 1).padStart(2, "0")}</span>
              {step.label}
              <span className="sr-only">{step.met ? `: recorded on ${step.date}` : ": not yet recorded"}</span>
              {step.met && step.date ? <span className="ml-1 text-aqua-300"> · {step.date}</span> : null}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
