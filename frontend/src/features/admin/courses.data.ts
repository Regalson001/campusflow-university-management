
export type CourseStatus = "Active" | "Inactive" | "Pending";

export interface AdminCourse {
  id: string;
  code: string;
  title: string;
  department: string;
  programme: string;
  lecturer: string;
  semester: string;
  credits: number;
  status: CourseStatus;
}

export const initialAdminCourses: AdminCourse[] = [
  {
    id: "CRS-001",
    code: "CSC101",
    title: "Introduction to Computer Science",
    department: "Computing and Informatics",
    programme: "BSc Computer Science",
    lecturer: "Dr. Peter Kamau",
    semester: "Semester 1",
    credits: 3,
    status: "Active",
  },
  {
    id: "CRS-002",
    code: "CSC202",
    title: "Data Structures and Algorithms",
    department: "Computing and Informatics",
    programme: "BSc Computer Science",
    lecturer: "Lucy Wambui",
    semester: "Semester 2",
    credits: 4,
    status: "Active",
  },
  {
    id: "CRS-003",
    code: "BIT105",
    title: "Database Management Systems",
    department: "Computing and Informatics",
    programme: "BSc Information Technology",
    lecturer: "Dr. Peter Kamau",
    semester: "Semester 1",
    credits: 3,
    status: "Active",
  },
  {
    id: "CRS-004",
    code: "BUS201",
    title: "Principles of Management",
    department: "Business and Economics",
    programme: "Diploma in Business Management",
    lecturer: "Mary Atieno",
    semester: "Semester 2",
    credits: 3,
    status: "Active",
  },
  {
    id: "CRS-005",
    code: "ENG301",
    title: "Engineering Mathematics",
    department: "Engineering",
    programme: "Engineering",
    lecturer: "James Mwangi",
    semester: "Semester 1",
    credits: 4,
    status: "Pending",
  },
];

export const courseDepartments = [
  "Computing and Informatics",
  "Business and Economics",
  "Engineering",
  "Applied Sciences",
];
