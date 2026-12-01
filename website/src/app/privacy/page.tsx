import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { pageJsonLd } from "@/lib/jsonld";
import { repoFile, signupOpen } from "@/lib/site";

const description = "What this website collects, and what it does not.";

export const metadata: Metadata = {
  title: "Privacy",
  description,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <PageShell label="Privacy" title="Privacy on this site" intro={description}>
      <h2>What this site collects</h2>
      <ul>
        <li>No cookies, no analytics and no tracking scripts.</li>
        <li>No third-party fonts, scripts or embeds: everything is served from this site.</li>
        <li>
          {signupOpen
            ? "The updates form sends your email address to the mailing service named in the form's notice, and nowhere else."
            : "No forms that collect information. The updates form stays closed until the Institute is incorporated and its privacy policy is adopted."}
        </li>
      </ul>
      <p>
        The service that hosts these pages may keep standard server logs, such as the address a request came from and the page asked for. The host will be named here when the site is published.
      </p>

      <h2>The Institute&apos;s privacy policy</h2>
      <p>
        The Institute&apos;s privacy policy is a draft, to be adopted by its board before any personal information is collected. In short: collect only what a stated purpose needs, use it only for that purpose, never share it with ClearGlass Inc. or anyone else for their own use, and delete it on a set schedule.{" "}
        <a href={repoFile("clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md", "181-privacy-policy")}>Read the draft policy</a>.
      </p>

      <h2>Questions</h2>
      <p>
        Raise a privacy concern privately, as described in the{" "}
        <a href={repoFile("SECURITY.md")}>security policy</a>. Do not post personal information in a public issue.
      </p>
      <JsonLd data={pageJsonLd("/privacy/", "Privacy on this site", description)} />
    </PageShell>
  );
}
