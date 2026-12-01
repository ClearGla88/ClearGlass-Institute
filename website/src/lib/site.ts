import { status } from "@/lib/status";

/**
 * Site settings. Anything that would put a real-world claim on the page (a
 * contact address, a donation link, a sign-up endpoint) stays empty until the
 * owner supplies a real value, and the page says so instead of inventing one.
 */
export const site = {
  name: "ClearGlass Institute",
  promise: "Clear systems. Safer communities. Responsible technology.",
  // Placeholder domain until the Institute registers its own (audit decision D-03).
  url: (process.env.NEXT_PUBLIC_SITE_URL || status.publicSite.url || "https://clearglassinstitute.org").replace(/\/$/, ""),
  locale: "en_CA",
  repository: "https://github.com/ClearGla88/ClearGlass-Institute",
  // Opens the sign-up form. Leave unset until the Institute is incorporated and
  // its privacy policy is adopted.
  newsletterEndpoint: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT || "",
  // Shown only once the record shows a bank account in the Institute's name.
  donationUrl: process.env.NEXT_PUBLIC_DONATION_URL || "",
  // A role address on the Institute's own domain. Never a personal or ClearGlass Inc. address.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
} as const;

export const repoFile = (path: string, anchor = "") =>
  `${site.repository}/blob/main/${path}${anchor ? `#${anchor}` : ""}`;

/** Search engines may index the site only once the record says it is live. */
export const allowIndexing = status.publicSite.live;

/** Donations open only when there is somewhere lawful to put them. */
export const donationsOpen = Boolean(site.donationUrl) && status.incorporated && status.bankAccountOpen;

export const signupOpen = Boolean(site.newsletterEndpoint) && status.incorporated;

export const nav = [
  { href: "/#mission", label: "Mission" },
  { href: "/#programs", label: "Programs" },
  { href: "/#knowledge", label: "Open knowledge" },
  { href: "/#impact", label: "Impact" },
  { href: "/governance/", label: "Governance" },
  { href: "/#support", label: "Support" },
] as const;
