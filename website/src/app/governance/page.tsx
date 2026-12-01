import type { Metadata } from "next";
import { FormationRecord } from "@/components/FormationRecord";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { founder } from "@/content/home";
import { pageJsonLd } from "@/lib/jsonld";
import { repoFile } from "@/lib/site";
import { status } from "@/lib/status";

const description = "The formation record, founding documents and accountability commitments of ClearGlass Institute.";

export const metadata: Metadata = {
  title: "Governance",
  description,
  alternates: { canonical: "/governance/" },
};

const documents = [
  ["Executive brief", "clearglass-institute/package/01_EXECUTIVE_BRIEF.md"],
  ["Articles of incorporation (fill-in draft)", "clearglass-institute/articles/ARTICLES_DRAFT.md"],
  ["By-law No. 1 (draft)", "clearglass-institute/package/03_BYLAWS.md"],
  ["Conflict-of-interest and related-party policy (draft)", "clearglass-institute/package/04_CONFLICT_AND_RELATED_PARTY_POLICY.md"],
  ["Banking and financial controls (draft)", "clearglass-institute/package/06_BANKING_AND_FINANCIAL_CONTROLS.md"],
  ["Risk and compliance register (draft)", "clearglass-institute/package/11_RISK_AND_COMPLIANCE_REGISTER.md"],
  ["Privacy, gift acceptance and AI-use policies (drafts)", "clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md"],
  ["Open legal, tax and founder questions", "clearglass-institute/package/13_OPEN_QUESTIONS.md"],
] as const;

export default function GovernancePage() {
  return (
    <PageShell
      label="Accountability"
      title="Governance and formation record"
      intro="Who decides what, what has and has not happened, and the documents the Institute is being built on. All of it is public while it is still a draft."
    >
      <h2 id="record">Formation record</h2>
      <p>{status.entityStatement}</p>
      <p>
        Record as of {status.asOf}: {status.conditionsMet} of {status.conditionsTotal} go/no-go conditions recorded. The Institute may describe itself as an operating not-for-profit only when all ten are recorded, each with its date and where the evidence is kept.
      </p>
      <div className="not-prose">
        <FormationRecord />
        <FormationRecord steps={status.milestones} title="Other milestones" />
      </div>
      <p>
        Source: <a href={repoFile("clearglass-institute/STATUS.md")}>STATUS.md</a>, generated from{" "}
        <a href={repoFile("clearglass-institute/data/status.json")}>data/status.json</a>. This page is rebuilt from the same record.
      </p>

      <h2>Leadership</h2>
      <p>
        {founder.name}, {founder.role.toLowerCase()}. {founder.roleNote}.
      </p>
      <p>{founder.disclosure}</p>
      <p>
        The board is not yet in place. Three directors are required, and at least one will have no interest in ClearGlass Inc. Officers, including an executive director, are appointed by the board.
      </p>

      <h2>Founding documents</h2>
      <p>Drafts prepared without a lawyer, published so they can be checked. None is adopted until the board passes a resolution.</p>
      <ul>
        {documents.map(([name, path]) => (
          <li key={path}>
            <a href={repoFile(path)}>{name}</a>
          </li>
        ))}
      </ul>

      <h2>Commitments to donors and the public</h2>
      <ul>
        <li>No money is accepted until the Institute is incorporated and has a bank account in its own name.</li>
        <li>Every gift is handled under a gift acceptance policy adopted by the board; gifts from the founder or ClearGlass Inc. are documented and approved by directors with no interest.</li>
        <li>A donor&apos;s name is not published without consent.</li>
        <li>Annual financial statements and program outputs will be published after the first financial year.</li>
        <li>No program, result or collaborator is announced before it is real and on record.</li>
      </ul>

      <h2>Taking part</h2>
      <p>
        Corrections, accessibility reports and questions go through the{" "}
        <a href="https://github.com/ClearGla88/ClearGlass-Institute/issues/new/choose">public issue tracker</a>. Security or privacy concerns are reported privately, as described in the{" "}
        <a href={repoFile("SECURITY.md")}>security policy</a>.
      </p>
      <JsonLd data={pageJsonLd("/governance/", "Governance and formation record", description)} />
    </PageShell>
  );
}
