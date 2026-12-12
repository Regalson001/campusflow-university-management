export type CourseStatus =
  | "enrolled"
  | "available"
  | "completed"
  | "in-progress";

export type AssessmentStatus =
  | "upcoming"
  | "submitted"
  | "graded"
  | "overdue";

export interface Course {
  id: string;
  code: string;
  title: string;
  description: string;
  department: string;
  lecturer: string;
  credits: number;
  semester: string;
  academicYear: string;
  capacity: number;
  enrolled: number;
  status: CourseStatus;
  progress: number;
  image?: string;
  prerequisites?: string[];
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  title: string;
  description: string;
  fileName: string;
  fileType: "PDF" | "DOCX" | "PPTX" | "VIDEO" | "LINK";
  uploadedAt: string;
  size?: string;
  url?: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  description: string;
  dueDate: string;
  totalMarks: number;
  status: AssessmentStatus;
  submittedAt?: string;
  score?: number;
}

export interface StudentResult {
  id: string;
  courseCode: string;
  courseTitle: string;
  credits: number;
  marks: number;
  grade: string;
  gradePoint: number;
  semester: string;
}

export interface Announcement {
  id: string;
  courseId?: string;
  courseCode?: string;
  title: string;
  message: string;
  author: string;
  publishedAt: string;
  priority: "normal" | "important" | "urgent";
}

export interface EnrollmentRecord {
  courseId: string;
  studentId: string;
  enrolledAt: string;
  status: "pending" | "approved" | "rejected";
}

export interface AcademicFilter {
  search: string;
  department: string;
  semester: string;
  status: string;
}
