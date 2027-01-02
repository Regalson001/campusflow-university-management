export const RESEARCH_ROUTES = {
  dashboard: "/admin/research",
  projects: "/admin/research/projects",
  proposals: "/admin/research/proposals",
  createProposal: "/admin/research/proposals/create",
  ethics: "/admin/research/ethics",
  ethicsReview: "/admin/research/ethics/review",
  grants: "/admin/research/grants",
  opportunities: "/admin/research/funding-opportunities",
  budgets: "/admin/research/budgets",
  publications: "/admin/research/publications",
  intellectualProperty: "/admin/research/intellectual-property",
  collaborations: "/admin/research/collaborations",
  laboratories: "/admin/research/laboratories",
  reports: "/admin/research/progress-reports",
  conferences: "/admin/research/conferences",
  analytics: "/admin/research/analytics",
  researchers: "/admin/research/researchers",
};

export const RESEARCH_STATUS_LABELS: Record<string, string> = {
  active: "Active",
  completed: "Completed",
  pending: "Pending",
  under_review: "Under review",
  approved: "Approved",
  rejected: "Rejected",
  draft: "Draft",
  on_hold: "On hold",
  submitted: "Submitted",
};

export const RESEARCH_CATEGORIES = [
  "Computer Science",
  "Engineering",
  "Business",
  "Agriculture",
  "Health Sciences",
  "Education",
  "Environmental Science",
  "Social Sciences",
];

export const RESEARCH_CURRENCY = "KES";
