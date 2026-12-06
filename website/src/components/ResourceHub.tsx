"use client";

import { useId, useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { knowledge, resourceTypes, topics, type ResourceType, type Topic } from "@/content/home";
import { repoFile } from "@/lib/site";
import { StatusPill } from "@/components/ui";

const ALL = "All";

/** Searchable, filterable list of the Institute's public working material. */
export function ResourceHub() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic | typeof ALL>(ALL);
  const [type, setType] = useState<ResourceType | typeof ALL>(ALL);
  const searchId = useId();
  const typeId = useId();

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return knowledge.items.filter(
      (item) =>
        (topic === ALL || item.topics.includes(topic)) &&
        (type === ALL || item.type === type) &&
        (!needle || `${item.title} ${item.summary} ${item.type} ${item.topics.join(" ")}`.toLowerCase().includes(needle)),
    );
  }, [query, topic, type]);

  return (
    <div className="mt-10">
      <p className="mb-5">
        <a
          href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/library/index.html`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-300 hover:text-signal-200"
        >
          Explore these education resources in the topic map
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </p>
      <div className="glass grid gap-4 p-4 sm:p-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <label htmlFor={searchId} className="label-mono text-subtle">
            Search the library
          </label>
          <div className="relative mt-2">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “privacy” or “checklist”"
              className="h-11 w-full rounded-xl border border-slate-line bg-ink-950/70 pl-9 pr-3 text-text placeholder:text-subtle focus:border-signal-400/60"
            />
          </div>
        </div>
        <div>
          <label htmlFor={typeId} className="label-mono text-subtle">
            Resource type
          </label>
          <select
            id={typeId}
            value={type}
            onChange={(event) => setType(event.target.value as ResourceType | typeof ALL)}
            className="mt-2 h-11 w-full rounded-xl border border-slate-line bg-ink-950/70 px-3 text-text md:w-48"
          >
            <option value={ALL}>All types</option>
            {resourceTypes.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="md:col-span-2">
          <legend className="label-mono text-subtle">Topic</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[ALL, ...topics].map((value) => {
              const pressed = topic === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setTopic(value as Topic | typeof ALL)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                    pressed
                      ? "border-signal-400/70 bg-signal-400/15 text-signal-200"
                      : "border-slate-line text-muted hover:border-signal-400/40 hover:text-text"
                  }`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? "item" : "items"} shown
      </p>

      {results.length ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {results.map((item) => (
            <li key={item.title} className="glass lift flex flex-col p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="label-mono text-[0.62rem] text-signal-300">{item.type}</span>
                <span aria-hidden="true" className="text-subtle">
                  ·
                </span>
                <span className="text-xs text-subtle">{item.topics.join(", ")}</span>
                <span className="ml-auto">
                  <StatusPill status={item.status} />
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-text">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
              <a
                href={item.href ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${item.href}` : repoFile(item.path, item.anchor)}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-signal-300 hover:text-signal-200"
              >
                {item.href ? "Open the draft briefing" : `Read the ${item.status === "Draft" ? "draft" : "outline"} on GitHub`}
                <span className="sr-only">: {item.title}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="glass mt-6 p-6 text-muted">
          <p className="font-medium text-text">Nothing in this view yet.</p>
          <p className="mt-2 text-sm">
            No working material has been written for this combination. The planned programs above show what is coming.
          </p>
        </div>
      )}
    </div>
  );
}
