import record from "@/generated/status.json";

/** One go/no-go condition or milestone from the formation record. */
export type Step = { key: string; label: string; met: boolean; date: string | null };

export type FormationStatus = {
  asOf: string;
  name: string;
  statute: string;
  municipality: string;
  incorporated: boolean;
  operating: boolean;
  charityRegistered: boolean;
  bankAccountOpen: boolean;
  firstBriefPublished: boolean;
  entityStatement: string;
  charityDisclaimer: string;
  separationDisclaimer: string;
  conditionsMet: number;
  conditionsTotal: number;
  conditions: Step[];
  milestones: Step[];
  publicSite: { live: boolean; url: string | null };
  namedPartners: string[];
};

/**
 * The formation record, exported from clearglass-institute/data/status.json by
 * scripts/export_status.py. Every status statement on the site comes from here.
 */
export const status: FormationStatus = record as FormationStatus;

/** A short label for the Institute's current stage, derived from the record. */
export function stageLabel(s: FormationStatus = status): string {
  if (s.operating) return "Operating";
  if (s.incorporated) return "Incorporated, being organized";
  return "Proposed, not yet incorporated";
}
