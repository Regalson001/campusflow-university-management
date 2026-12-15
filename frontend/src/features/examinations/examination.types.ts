export type GradeLetter =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F";

export type GradeStatus =
  | "draft"
  | "submitted"
  | "approved"
  | "published";

export type ExamStatus =
  | "scheduled"
  | "ongoing"
  | "completed"
  | "cancelled";

export type AppealStatus =
  | "pending"
  | "under_review"
  | "approved"
  | "rejected";

export interface ExamSession {
  id: string;
  courseCode: string;
  courseName: string;
  examDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  building: string;
  seatNumber: string;
  examType: "Main Exam" | "Supplementary" | "Special Exam";
  status: ExamStatus;
  lecturerName: string;
}

export interface AssessmentRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  catScore: number;
  assignmentScore: number;
  practicalScore: number;
  examScore: number;
  totalScore: number;
  grade: GradeLetter;
  gradePoints: number;
  status: GradeStatus;
}

export interface CourseGrade {
  courseCode: string;
  courseName: string;
  creditHours: number;
  score: number;
  grade: GradeLetter;
  gradePoints: number;
  semester: string;
  academicYear: string;
}

export interface ExamEligibility {
  eligible: boolean;
  studentId: string;
  studentName: string;
  courseCode: string;
  feeClearance: boolean;
  registrationComplete: boolean;
  attendanceRequirementMet: boolean;
  outstandingRequirements: string[];
}

export interface GradeAppeal {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  currentGrade: GradeLetter;
  reason: string;
  submittedAt: string;
  status: AppealStatus;
  response?: string;
}

export interface GradeScale {
  minScore: number;
  maxScore: number;
  grade: GradeLetter;
  points: number;
  description: string;
}

export interface ExaminationSummary {
  totalExams: number;
  completedExams: number;
  upcomingExams: number;
  averageScore: number;
  gpa: number;
}
