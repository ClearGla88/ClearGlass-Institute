/**
 * Homepage copy. Sources for every factual statement are noted beside it.
 * Rules (enforced on the built pages by scripts/check_site.py):
 * - nothing claims the Institute is incorporated, operating, a registered charity,
 *   or has partners, sponsors or clients, unless the formation record says so;
 * - no counted reach figures: targets are labelled as targets;
 * - every program and resource carries its real status.
 */

export type Status = "Planned" | "In preparation" | "Draft" | "Not open yet";

export const hero = {
  eyebrow: "Proposed Ontario not-for-profit · being formed",
  title: "Responsible technology for safer communities.",
  // The brief's wording, put in the future tense: the record shows no incorporation yet.
  lead:
    "ClearGlass Institute is a proposed Ontario not-for-profit that will advance AI literacy, cybersecurity resilience, digital safety and transparent technology through education, research and community programs.",
  ctas: [
    { href: "/#programs", label: "Explore programs", kind: "primary" },
    { href: "/#support", label: "Support the mission", kind: "secondary" },
    { href: "/#updates", label: "Get updates", kind: "tertiary" },
  ],
  consoleModules: [
    { name: "AI Literacy", code: "AIL" },
    { name: "Cyber Resilience", code: "CYR" },
    { name: "Digital Safety", code: "DSF" },
    { name: "Community Programs", code: "CMP" },
    { name: "Research", code: "RSC" },
    { name: "Transparency", code: "TRN" },
  ],
} as const;

export const mission = {
  label: "Mission",
  title: "Make advanced technology understandable, accountable, and useful.",
  body:
    "ClearGlass Institute is being formed to help people and organizations navigate AI, automation, cybersecurity and digital risk with clarity. It will translate complex systems into practical knowledge, safer practices and accessible public resources.",
  statement:
    "To advance public understanding and safe adoption of AI, cybersecurity, automation and emerging technology through accessible education, open research, community programs and practical public-interest resources.",
  promise: "Clear systems. Safer communities. Responsible technology.",
  pillars: [
    { icon: "Eye", title: "Clarity", text: "Make complex technology understandable and actionable." },
    { icon: "ShieldCheck", title: "Safety", text: "Help communities reduce digital risk and strengthen resilience." },
    { icon: "Scale", title: "Accountability", text: "Promote transparency, responsible AI practices and meaningful human oversight." },
  ],
} as const;

export const focus = {
  label: "Public interest focus",
  title: "Six areas where clear explanations protect people.",
  intro:
    "Every area is public education: how a risk works, how to recognize it, and how to reduce it. The Institute will not test, assess or advise on any organization's systems.",
  areas: [
    { icon: "BrainCircuit", title: "AI literacy and responsible AI", text: "Practical education on how AI systems operate, where they can fail, and how to use them responsibly." },
    { icon: "ShieldCheck", title: "Cybersecurity resilience", text: "Plain-language security education for small organizations." },
    { icon: "ShieldAlert", title: "Digital safety and fraud prevention", text: "Protection against scams, phishing, fraud and online threats." },
    { icon: "Scale", title: "AI governance and oversight", text: "Human approval, documentation, accountability, privacy and evaluation practices." },
    { icon: "ScanSearch", title: "Responsible OSINT and verification", text: "Ethical investigation, source validation, privacy and evidence-based analysis." },
    { icon: "HeartHandshake", title: "Technology for public good", text: "Technology education and capacity-building for nonprofits and communities." },
  ],
} as const;

export type Program = {
  title: string;
  description: string;
  audience: string;
  format: string;
  status: Status;
  note?: string;
  cta: { href: string; label: string };
};

export const programs: { label: string; title: string; intro: string; items: Program[] } = {
  label: "Programs",
  title: "A program catalogue, published before anything runs.",
  intro:
    "No program has run yet. Each one below is planned, and its status changes only when there is something real to show. A session is announced only after its host has agreed in writing.",
  items: [
    {
      // The package's first program and first brief (doc 07: "the first brief is in preparation").
      title: "Public AI and Cyber Literacy Briefs",
      description: "Short, plain-language explainers. Free to read, no sign-up, and every factual claim sourced. The first brief explains what AI systems do, where they fail and what that means for personal and community safety.",
      audience: "General public, students, community organizations",
      format: "Written briefs, free online",
      status: "In preparation",
      cta: { href: "/#knowledge", label: "See the first brief's outline" },
    },
    {
      title: "AI Literacy Essentials",
      description: "An introduction to how AI systems work, where they fail, and how to use them with care.",
      audience: "Students, educators, general public",
      format: "Workshop and self-paced guide",
      status: "Planned",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "Small Organization Cyber Resilience",
      description: "Security basics in plain language: accounts, backups, updates, and what to do when something goes wrong.",
      audience: "Small organizations and nonprofits",
      format: "Workshop series",
      status: "Planned",
      note: "Education only. Participants learn to protect their own systems; the Institute does not test or assess them.",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "Digital Safety for Communities",
      description: "Recognizing scams, phishing and fraud, and knowing where to report them.",
      audience: "Community organizations, general public",
      format: "Community sessions and printable guides",
      status: "Planned",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "Responsible AI for Nonprofits",
      description: "Adopting AI tools with privacy, human review and clear accountability.",
      audience: "Nonprofit staff and boards",
      format: "Workshop and template pack",
      status: "Planned",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "Secure Automation Workshop",
      description: "Automating routine work without exposing data or removing human approval.",
      audience: "Small organizations, technology practitioners",
      format: "Hands-on workshop",
      status: "Planned",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "OSINT Ethics and Verification",
      description: "Checking sources and claims ethically, with respect for privacy and the law.",
      audience: "Students, educators, practitioners",
      format: "Workshop and briefing",
      status: "Planned",
      note: "Defensive and educational. No instructions for tracking or profiling people.",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "AI Governance Briefing Series",
      description: "Short briefings on human oversight, documentation, evaluation and privacy in AI use.",
      audience: "Civic leaders, nonprofit boards, public-sector staff",
      format: "Briefing series",
      status: "Planned",
      cta: { href: "/#updates", label: "Follow progress" },
    },
    {
      title: "Volunteer Cyber Corps",
      description: "Trained volunteers who would deliver digital-safety education sessions in their own communities.",
      audience: "Technology and security practitioners who volunteer",
      format: "Volunteer program",
      status: "Planned",
      note: "Scope to be decided by the board. Volunteers would teach; they would not assess anyone's systems.",
      cta: { href: "/#support", label: "How to help now" },
    },
  ],
};

export const topics = [
  "AI Literacy",
  "Cybersecurity",
  "Privacy",
  "AI Governance",
  "Digital Safety",
  "Nonprofit Operations",
  "Responsible OSINT",
] as const;

export const resourceTypes = [
  "Guide",
  "Checklist",
  "Framework",
  "Workshop",
  "Briefing",
  "Template",
  "Research Note",
] as const;

export type Topic = (typeof topics)[number];
export type ResourceType = (typeof resourceTypes)[number];

export type Resource = {
  title: string;
  summary: string;
  type: ResourceType;
  topics: Topic[];
  status: Status;
  path: string;
  anchor?: string;
  href?: string;
};

// Every entry is a real file in the public repository, shown with its real status.
export const knowledge: { label: string; title: string; intro: string; disclaimer: string; items: Resource[] } = {
  label: "Open knowledge",
  title: "Practical resources, not abstract theory.",
  intro:
    "Nothing has been published as a final resource yet. What exists today is the Institute's working material: the outline of its first brief, and the draft policies and controls it is being built on, all public so anyone can reuse or challenge them.",
  disclaimer:
    "Educational resources are provided for general information and capacity-building purposes. They do not constitute legal, financial, cybersecurity, or professional advice.",
  items: [
    {
      title: "How Reality Becomes Delusion",
      summary: "A draft media-literacy illustration tracing an event through framing, fabrication, bias, and divergent narratives. Includes an interactive text equivalent. Its cumulative bars are conceptual.",
      type: "Briefing",
      topics: ["AI Literacy", "Digital Safety"],
      status: "Draft",
      path: "site/media/how-reality-becomes-delusion.png",
      href: "/briefings/how-reality-becomes-delusion.html",
    },
    {
      title: "AI Systems, Digital Risk, and Public Safety: A Practical Literacy Brief",
      summary: "The first public brief: what AI systems do, where they fail, and what readers can do about it. Outline, learning outcomes and source checklist.",
      type: "Briefing",
      topics: ["AI Literacy", "Digital Safety"],
      status: "In preparation",
      path: "clearglass-institute/package/08_FIRST_PUBLIC_BRIEF_OUTLINE.md",
    },
    {
      title: "AI use and transparency policy",
      summary: "A named human is responsible for every published sentence; no source, no sentence; teaching material stays defensive.",
      type: "Framework",
      topics: ["AI Governance"],
      status: "Draft",
      path: "clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md",
      anchor: "183-ai-use-and-transparency-policy",
    },
    {
      title: "Privacy policy",
      summary: "Collect only what a stated purpose needs, use it only for that purpose, never share it with ClearGlass Inc., delete it on a schedule.",
      type: "Template",
      topics: ["Privacy", "Nonprofit Operations"],
      status: "Draft",
      path: "clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md",
      anchor: "181-privacy-policy",
    },
    {
      title: "Gift acceptance and donation policy",
      summary: "Which gifts are accepted or refused, how they are acknowledged, and how gifts from related parties are handled.",
      type: "Template",
      topics: ["Nonprofit Operations"],
      status: "Draft",
      path: "clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md",
      anchor: "182-gift-acceptance-and-donation-policy",
    },
    {
      title: "Conflict-of-interest and related-party policy",
      summary: "Disclosure, recusal and fair-market rules for every dealing between the Institute and ClearGlass Inc.",
      type: "Template",
      topics: ["Nonprofit Operations", "AI Governance"],
      status: "Draft",
      path: "clearglass-institute/package/04_CONFLICT_AND_RELATED_PARTY_POLICY.md",
    },
    {
      title: "Banking and financial controls",
      summary: "Banking resolutions, dual authorization, expense rules and prohibited transactions for a small not-for-profit.",
      type: "Checklist",
      topics: ["Nonprofit Operations"],
      status: "Draft",
      path: "clearglass-institute/package/06_BANKING_AND_FINANCIAL_CONTROLS.md",
    },
    {
      title: "Risk and compliance register",
      summary: "Risks across identity, formation, governance, filings, content and funding, each with mitigation and evidence.",
      type: "Framework",
      topics: ["Nonprofit Operations"],
      status: "Draft",
      path: "clearglass-institute/package/11_RISK_AND_COMPLIANCE_REGISTER.md",
    },
    {
      title: "Go / no-go validation checklist",
      summary: "The ten conditions that must be recorded before the Institute may describe itself as operating.",
      type: "Checklist",
      topics: ["Nonprofit Operations"],
      status: "Draft",
      path: "clearglass-institute/package/12_VALIDATION_CHECKLIST.md",
    },
    {
      title: "Legal source register",
      summary: "How far each legal rule the package relies on was verified, from read on the official page to unverified.",
      type: "Research Note",
      topics: ["Nonprofit Operations"],
      status: "Draft",
      path: "clearglass-institute/LEGAL_VERIFICATION.md",
    },
    {
      title: "Formation status checker",
      summary: "Open-source checker that refuses unsupported claims in the Institute's own documents and on this site.",
      type: "Framework",
      topics: ["Nonprofit Operations", "AI Governance"],
      status: "Draft",
      path: "clearglass-institute/tools/institute_kit.py",
    },
  ],
};

export const impact = {
  label: "Measured public value",
  title: "Public value, reported honestly.",
  intro:
    "No program has run, so there is nothing to count yet. These are the measures the Institute plans to report, and where its draft operating plan already sets a target.",
  indicators: [
    {
      name: "People educated",
      current: "Not yet measured",
      target: "Not set",
      method: "Counted from attendance records of sessions that actually ran.",
      status: "Planned metric",
    },
    {
      name: "Organizations supported",
      current: "Not yet measured",
      target: "Not set",
      method: "Counted from written host agreements, never from contacts or sign-ups.",
      status: "Planned metric",
    },
    {
      name: "Public resources published",
      current: "None yet",
      target: "Target: three public briefs in the first 90 days after incorporation, each with a completed source checklist",
      method: "Counted from published pages with their checklists (draft operating plan, outcome 7).",
      status: "Target set",
    },
    {
      name: "Annual public report",
      current: "Not due yet",
      target: "After the first financial year",
      method: "Financial statements and program outputs, published for members and the public.",
      status: "Coming later",
    },
  ],
} as const;

export const audiences = {
  label: "Community impact",
  title: "Who the Institute is being built to serve.",
  items: [
    { icon: "HeartHandshake", title: "Nonprofits", text: "Strengthen digital resilience and responsible AI adoption." },
    { icon: "Store", title: "Small businesses", text: "Reduce cyber risk and operational complexity." },
    { icon: "GraduationCap", title: "Educators and students", text: "Build AI literacy and cybersecurity knowledge." },
    { icon: "Users", title: "Community organizations", text: "Access practical digital-safety resources." },
    { icon: "Landmark", title: "Public-sector organizations", text: "Future collaboration on education, awareness and capacity-building." },
  ],
} as const;

export const founder = {
  name: "Desmond Otieno Odhiambo",
  role: "Founder",
  roleNote: "Proposed Executive Director, pending appointment by the board",
  // Owner-supplied biography, put in the present continuous: the Institute is being founded.
  bio: "Desmond Otieno Odhiambo is founding ClearGlass Institute to make complex technology safer, clearer and more accessible to the communities that need it most. His work focuses on responsible AI, cybersecurity education, automation, and systems that preserve human oversight and accountability.",
  // Standing disclosure required by the draft conflict policy (doc 04, section 3).
  disclosure:
    "Disclosure: the founder also controls ClearGlass Inc., a commercial company. Every dealing between the two is governed by the Institute's draft conflict-of-interest policy, with conflicted directors out of the room.",
} as const;

export const governance = {
  label: "Accountability",
  title: "Accountability starts before incorporation.",
  intro:
    "The Institute's founding documents, its risk register and the record of what has and has not happened are public while they are still drafts.",
  items: [
    { title: "Leadership", status: "Draft" as Status, text: "One founder today. Officers are appointed by the board once it exists." },
    { title: "Board of directors", status: "Planned" as Status, text: "Three directors required, not yet appointed. At least one will have no interest in ClearGlass Inc." },
    { title: "Conflict-of-interest policy", status: "Draft" as Status, text: "Disclosure, recusal and fair-market terms for every related-party dealing.", path: "clearglass-institute/package/04_CONFLICT_AND_RELATED_PARTY_POLICY.md" },
    { title: "Annual report", status: "Planned" as Status, text: "Published after the first financial year." },
    { title: "Privacy policy", status: "Draft" as Status, text: "Adopted by the board before any personal information is collected.", href: "/privacy/" },
    { title: "Ethical-use principles", status: "Draft" as Status, text: "Named human authors, no source no sentence, defensive teaching only.", path: "clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md", anchor: "183-ai-use-and-transparency-policy" },
    { title: "Donor transparency", status: "Draft" as Status, text: "No money accepted before a bank account exists in the Institute's name; related-party gifts documented and approved.", path: "clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md", anchor: "182-gift-acceptance-and-donation-policy" },
    { title: "Community engagement", status: "Draft" as Status, text: "Corrections, accessibility reports and questions through the public issue tracker today.", href: "https://github.com/ClearGla88/ClearGlass-Institute/issues/new/choose" },
  ],
};

export const support = {
  label: "Support the mission",
  title: "Ways to help, opening in the right order.",
  intro:
    "The Institute cannot accept money yet: it is not incorporated and has no bank account in its own name. Each way to help opens only when the record shows it can be handled properly.",
  options: [
    {
      icon: "HandCoins",
      title: "Make a donation",
      status: "Not open yet" as Status,
      text: "Opens after incorporation and a bank account in the Institute's name. Gifts will be handled under a gift acceptance policy adopted by the board.",
    },
    {
      icon: "Building2",
      title: "Program funding (planned)",
      status: "Planned" as Status,
      text: "Organizations will be able to fund specific programs after incorporation. Any arrangement will be in writing, disclosed, and will buy no say over content.",
    },
    {
      icon: "Handshake",
      title: "Partner with us (after incorporation)",
      status: "Planned" as Status,
      text: "Schools, libraries and community groups will be able to host sessions. A session is announced only after its host has agreed in writing.",
    },
    {
      icon: "Users",
      title: "Volunteer",
      status: "Planned" as Status,
      text: "Volunteer roles open once a board can supervise them. You can help today by suggesting sourced corrections to the draft documents.",
      cta: { href: "https://github.com/ClearGla88/ClearGlass-Institute/blob/main/CONTRIBUTING.md", label: "How to contribute" },
    },
  ],
};

export const updates = {
  label: "Updates",
  title: "Stay informed about responsible technology.",
  topics: ["Upcoming programs", "Research releases", "Community events"],
  closedNotice:
    "Sign-up is not open yet. It opens once the Institute is incorporated and its privacy policy is adopted. Until then, you can follow progress in the public repository.",
  privacy:
    "When sign-up opens, this form will collect only your email address, use it only to send these updates, and never share it with ClearGlass Inc. or anyone else.",
} as const;

export const contactNotice = "Contact details will be posted here when the Institute has its own domain.";
