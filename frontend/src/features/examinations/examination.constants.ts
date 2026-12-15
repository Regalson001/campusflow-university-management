import type {
  GradeScale,
  GradeStatus,
  ExamStatus,
  AppealStatus,
} from "./examination.types";

export const GRADE_SCALE: GradeScale[] = [
  {
    minScore: 70,
    maxScore: 100,
    grade: "A",
    points: 4,
    description: "Excellent",
  },
  {
    minScore: 60,
    maxScore: 69,
    grade: "B",
    points: 3,
    description: "Very Good",
  },
  {
    minScore: 50,
    maxScore: 59,
    grade: "C",
    points: 2,
    description: "Good",
  },
  {
    minScore: 40,
    maxScore: 49,
    grade: "D",
    points: 1,
    description: "Pass",
  },
  {
    minScore: 30,
    maxScore: 39,
    grade: "E",
    points: 0.5,
    description: "Marginal",
  },
  {
    minScore: 0,
    maxScore: 29,
    grade: "F",
    points: 0,
    description: "Fail",
  },
];

export const GRADE_STATUS_LABELS: Record<GradeStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  approved: "Approved",
  published: "Published",
};

export const EXAM_STATUS_LABELS: Record<ExamStatus, string> = {
  scheduled: "Scheduled",
  ongoing: "Ongoing",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const APPEAL_STATUS_LABELS: Record<AppealStatus, string> = {
  pending: "Pending",
  under_review: "Under review",
  approved: "Approved",
  rejected: "Rejected",
};

export const GRADE_STATUS_STYLES: Record<GradeStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  submitted: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  published: "bg-blue-50 text-blue-700",
};

export const EXAM_STATUS_STYLES: Record<ExamStatus, string> = {
  scheduled: "bg-blue-50 text-blue-700",
  ongoing: "bg-amber-50 text-amber-700",
  completed: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
};

export const APPEAL_STATUS_STYLES: Record<AppealStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  under_review: "bg-blue-50 text-blue-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-700",
};

export const DEMO_STUDENT_ID = "CS/2026/001";
export const DEMO_STUDENT_NAME = "Stephen Nyarangi";

export const ACADEMIC_YEAR = "2026/2027";
export const CURRENT_SEMESTER = "Semester 1";
