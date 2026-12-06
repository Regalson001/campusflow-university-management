
export type LecturerCourse = {
  id: string;
  code: string;
  title: string;
  department: string;
  semester: string;
  students: number;
  credits: number;
  schedule: string;
  room: string;
  description: string;
};

export type LecturerStudent = {
  id: string;
  admissionNumber: string;
  name: string;
  email: string;
  program: string;
  year: number;
  courseCodes: string[];
};

export type LecturerAttendance = {
  id: string;
  studentId: string;
  courseCode: string;
  date: string;
  status: "Present" | "Absent" | "Late" | "Excused";
};

export const lecturerCourses: LecturerCourse[] = [
  {
    id: "lec-course-001",
    code: "CSC 301",
    title: "Data Structures and Algorithms",
    department: "Computer Science",
    semester: "Semester 1 · 2026",
    students: 48,
    credits: 3,
    schedule: "Monday · 9:00 AM",
    room: "Science Block · Room 204",
    description:
      "Fundamental data structures, algorithm design, complexity analysis and practical problem-solving.",
  },
  {
    id: "lec-course-002",
    code: "CSC 305",
    title: "Database Management Systems",
    department: "Computer Science",
    semester: "Semester 1 · 2026",
    students: 42,
    credits: 3,
    schedule: "Tuesday · 11:00 AM",
    room: "Science Block · Room 108",
    description:
      "Relational database design, SQL, normalization, transactions and database administration.",
  },
  {
    id: "lec-course-003",
    code: "SWE 310",
    title: "Software Engineering",
    department: "Software Engineering",
    semester: "Semester 1 · 2026",
    students: 36,
    credits: 4,
    schedule: "Wednesday · 2:00 PM",
    room: "Engineering Block · Room 301",
    description:
      "Software requirements, development life cycles, architecture, quality assurance and project delivery.",
  },
];

export const lecturerStudents: LecturerStudent[] = [
  {
    id: "student-001",
    admissionNumber: "CF/2024/001",
    name: "Daniel Mwangi",
    email: "daniel.mwangi@example.edu",
    program: "BSc Computer Science",
    year: 2,
    courseCodes: ["CSC 301", "CSC 305"],
  },
  {
    id: "student-002",
    admissionNumber: "CF/2024/002",
    name: "Mary Wanjiku",
    email: "mary.wanjiku@example.edu",
    program: "BSc Computer Science",
    year: 2,
    courseCodes: ["CSC 301", "CSC 305", "SWE 310"],
  },
  {
    id: "student-003",
    admissionNumber: "CF/2024/003",
    name: "Brian Otieno",
    email: "brian.otieno@example.edu",
    program: "BSc Software Engineering",
    year: 2,
    courseCodes: ["CSC 301", "SWE 310"],
  },
  {
    id: "student-004",
    admissionNumber: "CF/2024/004",
    name: "Faith Achieng",
    email: "faith.achieng@example.edu",
    program: "BSc Computer Science",
    year: 3,
    courseCodes: ["CSC 305", "SWE 310"],
  },
  {
    id: "student-005",
    admissionNumber: "CF/2024/005",
    name: "Kevin Kiptoo",
    email: "kevin.kiptoo@example.edu",
    program: "BSc Information Technology",
    year: 2,
    courseCodes: ["CSC 301", "CSC 305"],
  },
  {
    id: "student-006",
    admissionNumber: "CF/2024/006",
    name: "Esther Njeri",
    email: "esther.njeri@example.edu",
    program: "BSc Software Engineering",
    year: 3,
    courseCodes: ["CSC 301", "SWE 310"],
  },
  {
    id: "student-007",
    admissionNumber: "CF/2024/007",
    name: "Samuel Kamau",
    email: "samuel.kamau@example.edu",
    program: "BSc Computer Science",
    year: 2,
    courseCodes: ["CSC 305", "SWE 310"],
  },
  {
    id: "student-008",
    admissionNumber: "CF/2024/008",
    name: "Lydia Atieno",
    email: "lydia.atieno@example.edu",
    program: "BSc Information Technology",
    year: 3,
    courseCodes: ["CSC 301", "CSC 305", "SWE 310"],
  },
];

export const initialLecturerAttendance: LecturerAttendance[] = [
  { id: "la-001", studentId: "student-001", courseCode: "CSC 301", date: "2026-12-01", status: "Present" },
  { id: "la-002", studentId: "student-002", courseCode: "CSC 301", date: "2026-12-01", status: "Present" },
  { id: "la-003", studentId: "student-003", courseCode: "CSC 301", date: "2026-12-01", status: "Late" },
  { id: "la-004", studentId: "student-005", courseCode: "CSC 301", date: "2026-12-01", status: "Absent" },
  { id: "la-005", studentId: "student-006", courseCode: "CSC 301", date: "2026-12-01", status: "Present" },
  { id: "la-006", studentId: "student-001", courseCode: "CSC 305", date: "2026-12-02", status: "Present" },
  { id: "la-007", studentId: "student-002", courseCode: "CSC 305", date: "2026-12-02", status: "Late" },
  { id: "la-008", studentId: "student-004", courseCode: "CSC 305", date: "2026-12-02", status: "Present" },
];
