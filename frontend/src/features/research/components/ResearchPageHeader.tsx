export type ResearchStatus =
  | "active"
  | "completed"
  | "pending"
  | "under_review"
  | "approved"
  | "rejected"
  | "draft"
  | "on_hold"
  | "submitted";

export interface Researcher {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  specialization: string;
  publications: number;
  projects: number;
}

export interface ResearchProject {
  id: string;
  title: string;
  code: string;
  principalInvestigator: string;
  department: string;
  category: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  progress: number;
  status: ResearchStatus;
  description: string;
}

export interface ResearchProposal {
  id: string;
  title: string;
  investigator: string;
  department: string;
  fundingAgency: string;
  requestedAmount: number;
  submittedDate: string;
  deadline: string;
  status: ResearchStatus;
}

export interface EthicsApplication {
  id: string;
  projectTitle: string;
  researcher: string;
  committee: string;
  riskLevel: "low" | "medium" | "high";
  submittedDate: string;
  status: ResearchStatus;
  referenceNumber: string;
}

export interface ResearchGrant {
  id: string;
  title: string;
  funder: string;
  principalInvestigator: string;
  awardAmount: number;
  releasedAmount: number;
  spentAmount: number;
  startDate: string;
  endDate: string;
  status: ResearchStatus;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi: string;
  type: string;
  status: ResearchStatus;
}

export interface IntellectualProperty {
  id: string;
  title: string;
  inventor: string;
  category: string;
  filingDate: string;
  reference: string;
  status: ResearchStatus;
}

export interface ResearchCollaboration {
  id: string;
  institution: string;
  project: string;
  country: string;
  leadResearcher: string;
  status: ResearchStatus;
}

export interface ResearchLaboratory {
  id: string;
  name: string;
  location: string;
  manager: string;
  equipmentCount: number;
  activeProjects: number;
  status: "available" | "in_use" | "maintenance";
}

export interface ResearchMilestone {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export interface FundingOpportunity {
  id: string;
  title: string;
  funder: string;
  amount: number;
  deadline: string;
  category: string;
  eligibility: string;
}
