import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
      <p className="label-mono text-signal-300">Error 404</p>
      <h1 id="nf-title" className="mt-4 font-display text-4xl text-text">This page does not exist.</h1>
      <p className="mt-4 text-muted">It may have moved, or it may not have been written yet.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to the home page
      </Link>
    </section>
  );
}
