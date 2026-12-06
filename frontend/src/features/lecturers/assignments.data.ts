
export type AssignmentStatus = "Draft" | "Published" | "Closed";

export type Assignment = {
  id: string;
  courseCode: string;
  title: string;
  description: string;
  dueDate: string;
  totalMarks: number;
  status: AssignmentStatus;
  submissions: number;
  createdAt: string;
};

export type SubmissionStatus = "Submitted" | "Pending" | "Late";

export type AssignmentSubmission = {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  admissionNumber: string;
  submittedAt: string | null;
  status: SubmissionStatus;
  marks: number | null;
  feedback: string;
};

export const initialAssignments: Assignment[] = [
  {
    id: "asg-001",
    courseCode: "CSC 301",
    title: "Binary Search Tree Implementation",
    description:
      "Implement a binary search tree with insertion, deletion, traversal and search operations. Include a brief explanation of your time complexity analysis.",
    dueDate: "2026-12-15",
    totalMarks: 30,
    status: "Published",
    submissions: 5,
    createdAt: "2026-12-01",
  },
  {
    id: "asg-002",
    courseCode: "CSC 305",
    title: "Relational Database Design",
    description:
      "Design a normalized relational database schema for a university registration system. Provide an ER diagram and SQL table definitions.",
    dueDate: "2026-12-18",
    totalMarks: 40,
    status: "Published",
    submissions: 3,
    createdAt: "2026-12-02",
  },
  {
    id: "asg-003",
    courseCode: "SWE 310",
    title: "Software Requirements Specification",
    description:
      "Prepare a software requirements specification for a proposed student service application.",
    dueDate: "2026-12-20",
    totalMarks: 25,
    status: "Draft",
    submissions: 0,
    createdAt: "2026-12-04",
  },
];

export const initialSubmissions: AssignmentSubmission[] = [
  {
    id: "sub-001",
    assignmentId: "asg-001",
    studentId: "student-001",
    studentName: "Daniel Mwangi",
    admissionNumber: "CF/2024/001",
    submittedAt: "2026-12-08T10:30:00",
    status: "Submitted",
    marks: 26,
    feedback: "Good implementation and clear traversal logic.",
  },
  {
    id: "sub-002",
    assignmentId: "asg-001",
    studentId: "student-002",
    studentName: "Mary Wanjiku",
    admissionNumber: "CF/2024/002",
    submittedAt: "2026-12-09T13:10:00",
    status: "Submitted",
    marks: null,
    feedback: "",
  },
  {
    id: "sub-003",
    assignmentId: "asg-001",
    studentId: "student-003",
    studentName: "Brian Otieno",
    admissionNumber: "CF/2024/003",
    submittedAt: null,
    status: "Pending",
    marks: null,
    feedback: "",
  },
  {
    id: "sub-004",
    assignmentId: "asg-001",
    studentId: "student-005",
    studentName: "Kevin Kiptoo",
    admissionNumber: "CF/2024/005",
    submittedAt: "2026-12-10T09:15:00",
    status: "Submitted",
    marks: 22,
    feedback: "Review deletion cases and edge conditions.",
  },
  {
    id: "sub-005",
    assignmentId: "asg-001",
    studentId: "student-006",
    studentName: "Esther Njeri",
    admissionNumber: "CF/2024/006",
    submittedAt: "2026-12-11T16:20:00",
    status: "Late",
    marks: null,
    feedback: "",
  },
  {
    id: "sub-006",
    assignmentId: "asg-002",
    studentId: "student-001",
    studentName: "Daniel Mwangi",
    admissionNumber: "CF/2024/001",
    submittedAt: "2026-12-10T11:00:00",
    status: "Submitted",
    marks: null,
    feedback: "",
  },
  {
    id: "sub-007",
    assignmentId: "asg-002",
    studentId: "student-002",
    studentName: "Mary Wanjiku",
    admissionNumber: "CF/2024/002",
    submittedAt: null,
    status: "Pending",
    marks: null,
    feedback: "",
  },
];
