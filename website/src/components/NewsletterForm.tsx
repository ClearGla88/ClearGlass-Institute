"use client";

import { useId, useState, type FormEvent } from "react";
import { site, signupOpen } from "@/lib/site";
import { updates } from "@/content/home";

type State = "idle" | "sending" | "done" | "error";

/**
 * Sign-up form. It stays disabled, and says why, until the owner sets
 * NEXT_PUBLIC_NEWSLETTER_ENDPOINT and the record shows incorporation.
 */
export function NewsletterForm() {
  const emailId = useId();
  const consentId = useId();
  const noteId = useId();
  const [state, setState] = useState<State>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!signupOpen) return;
    setState("sending");
    try {
      const response = await fetch(site.newsletterEndpoint, {
        method: "POST",
        body: new FormData(event.currentTarget),
        headers: { Accept: "application/json" },
      });
      setState(response.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} aria-describedby={noteId} className="glass-strong p-5 sm:p-6" noValidate={false}>
      <fieldset disabled={!signupOpen || state === "sending"} className="space-y-4 disabled:opacity-80">
        <legend className="sr-only">Email updates</legend>
        <div>
          <label htmlFor={emailId} className="text-sm font-medium text-text">
            Email address
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2 h-11 w-full rounded-xl border border-slate-line bg-ink-950/70 px-3 text-text placeholder:text-subtle disabled:cursor-not-allowed"
            placeholder={signupOpen ? "you@example.org" : "Sign-up not open yet"}
          />
        </div>
        <div className="flex items-start gap-3">
          <input
            id={consentId}
            name="consent"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 accent-signal-400 disabled:cursor-not-allowed"
          />
          <label htmlFor={consentId} className="text-sm leading-relaxed text-muted">
            I agree to receive these updates and can unsubscribe at any time.
          </label>
        </div>
        <button type="submit" className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
          {state === "sending" ? "Sending…" : signupOpen ? "Subscribe" : "Sign-up opens after incorporation"}
        </button>
      </fieldset>
      <div id={noteId} className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
        {!signupOpen ? <p>{updates.closedNotice}</p> : null}
        <p>{updates.privacy}</p>
      </div>
      <p role="status" aria-live="polite" className="mt-3 text-sm text-signal-200">
        {state === "done" ? "Thank you. Please check your inbox to confirm." : null}
        {state === "error" ? "Something went wrong. Please try again later." : null}
      </p>
    </form>
  );
}
