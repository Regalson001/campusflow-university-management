
export interface StudentCourse {
  id: string;
  code: string;
  title: string;
  lecturer: string;
  department: string;
  credits: number;
  progress: number;
  status: "In progress" | "Completed" | "Upcoming";
  nextClass: string;
  room: string;
  color: string;
}

export interface TimetableEntry {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  courseCode: string;
  courseTitle: string;
  lecturer: string;
  room: string;
  type: "Lecture" | "Tutorial" | "Practical";
}

export interface AttendanceRecord {
  id: string;
  date: string;
  courseCode: string;
  courseTitle: string;
  classType: string;
  status: "Present" | "Absent" | "Late" | "Excused";
}

export interface Invoice {
  id: string;
  reference: string;
  description: string;
  date: string;
  dueDate: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
}

export interface StudentMessage {
  id: string;
  sender: string;
  role: string;
  subject: string;
  preview: string;
  date: string;
  unread: boolean;
  category: "Academic" | "Finance" | "General";
}

export const studentCourses: StudentCourse[] = [
  {
    id: "course-001",
    code: "CSC 201",
    title: "Data Structures and Algorithms",
    lecturer: "Dr. James Mwangi",
    department: "Computer Science",
    credits: 3,
    progress: 68,
    status: "In progress",
    nextClass: "Monday, 9:00 AM",
    room: "ICT Lab 2",
    color: "indigo",
  },
  {
    id: "course-002",
    code: "CSC 203",
    title: "Database Management Systems",
    lecturer: "Ms. Grace Wanjiku",
    department: "Computer Science",
    credits: 3,
    progress: 82,
    status: "In progress",
    nextClass: "Tuesday, 11:00 AM",
    room: "Room B14",
    color: "blue",
  },
  {
    id: "course-003",
    code: "SWE 205",
    title: "Software Engineering",
    lecturer: "Mr. Daniel Otieno",
    department: "Software Engineering",
    credits: 4,
    progress: 45,
    status: "In progress",
    nextClass: "Wednesday, 2:00 PM",
    room: "Innovation Hub",
    color: "violet",
  },
  {
    id: "course-004",
    code: "MAT 202",
    title: "Discrete Mathematics",
    lecturer: "Dr. Peter Kamau",
    department: "Mathematics",
    credits: 3,
    progress: 100,
    status: "Completed",
    nextClass: "Completed",
    room: "—",
    color: "emerald",
  },
  {
    id: "course-005",
    code: "NET 210",
    title: "Computer Networks",
    lecturer: "Ms. Alice Njeri",
    department: "Computer Science",
    credits: 3,
    progress: 20,
    status: "Upcoming",
    nextClass: "Thursday, 10:00 AM",
    room: "Networking Lab",
    color: "cyan",
  },
  {
    id: "course-006",
    code: "ICT 208",
    title: "Human Computer Interaction",
    lecturer: "Mr. Brian Kiptoo",
    department: "Information Technology",
    credits: 3,
    progress: 56,
    status: "In progress",
    nextClass: "Friday, 8:00 AM",
    room: "Design Studio",
    color: "amber",
  },
];

export const timetableEntries: TimetableEntry[] = [
  {
    id: "schedule-001",
    day: "Monday",
    startTime: "09:00",
    endTime: "11:00",
    courseCode: "CSC 201",
    courseTitle: "Data Structures and Algorithms",
    lecturer: "Dr. James Mwangi",
    room: "ICT Lab 2",
    type: "Lecture",
  },
  {
    id: "schedule-002",
    day: "Monday",
    startTime: "13:00",
    endTime: "15:00",
    courseCode: "SWE 205",
    courseTitle: "Software Engineering",
    lecturer: "Mr. Daniel Otieno",
    room: "Innovation Hub",
    type: "Practical",
  },
  {
    id: "schedule-003",
    day: "Tuesday",
    startTime: "11:00",
    endTime: "13:00",
    courseCode: "CSC 203",
    courseTitle: "Database Management Systems",
    lecturer: "Ms. Grace Wanjiku",
    room: "Room B14",
    type: "Lecture",
  },
  {
    id: "schedule-004",
    day: "Wednesday",
    startTime: "14:00",
    endTime: "16:00",
    courseCode: "SWE 205",
    courseTitle: "Software Engineering",
    lecturer: "Mr. Daniel Otieno",
    room: "Innovation Hub",
    type: "Tutorial",
  },
  {
    id: "schedule-005",
    day: "Thursday",
    startTime: "10:00",
    endTime: "12:00",
    courseCode: "NET 210",
    courseTitle: "Computer Networks",
    lecturer: "Ms. Alice Njeri",
    room: "Networking Lab",
    type: "Practical",
  },
  {
    id: "schedule-006",
    day: "Friday",
    startTime: "08:00",
    endTime: "10:00",
    courseCode: "ICT 208",
    courseTitle: "Human Computer Interaction",
    lecturer: "Mr. Brian Kiptoo",
    room: "Design Studio",
    type: "Lecture",
  },
];

export const attendanceRecords: AttendanceRecord[] = [
  { id: "att-001", date: "2026-11-30", courseCode: "CSC 201", courseTitle: "Data Structures and Algorithms", classType: "Lecture", status: "Present" },
  { id: "att-002", date: "2026-11-30", courseCode: "SWE 205", courseTitle: "Software Engineering", classType: "Practical", status: "Present" },
  { id: "att-003", date: "2026-12-01", courseCode: "CSC 203", courseTitle: "Database Management Systems", classType: "Lecture", status: "Late" },
  { id: "att-004", date: "2026-12-02", courseCode: "SWE 205", courseTitle: "Software Engineering", classType: "Tutorial", status: "Present" },
  { id: "att-005", date: "2026-12-03", courseCode: "NET 210", courseTitle: "Computer Networks", classType: "Practical", status: "Absent" },
  { id: "att-006", date: "2026-12-04", courseCode: "ICT 208", courseTitle: "Human Computer Interaction", classType: "Lecture", status: "Present" },
];

export const invoices: Invoice[] = [
  {
    id: "invoice-001",
    reference: "CF-INV-2026-001",
    description: "Semester tuition fee",
    date: "2026-09-01",
    dueDate: "2026-09-30",
    amount: 45000,
    status: "Paid",
  },
  {
    id: "invoice-002",
    reference: "CF-INV-2026-002",
    description: "Student activity fee",
    date: "2026-09-01",
    dueDate: "2026-09-30",
    amount: 3500,
    status: "Paid",
  },
  {
    id: "invoice-003",
    reference: "CF-INV-2026-003",
    description: "Library and technology fee",
    date: "2026-11-15",
    dueDate: "2026-12-15",
    amount: 5000,
    status: "Pending",
  },
];

export const studentMessages: StudentMessage[] = [
  {
    id: "message-001",
    sender: "Academic Registrar",
    role: "University Administration",
    subject: "Semester examination preparation",
    preview: "Please review the examination timetable once it is published through the student portal.",
    date: "2026-12-04",
    unread: true,
    category: "Academic",
  },
  {
    id: "message-002",
    sender: "Dr. James Mwangi",
    role: "Course Lecturer",
    subject: "Data Structures assignment",
    preview: "Remember to submit your practical assignment through the course workspace.",
    date: "2026-12-03",
    unread: true,
    category: "Academic",
  },
  {
    id: "message-003",
    sender: "Finance Office",
    role: "Student Finance",
    subject: "Fee statement available",
    preview: "Your current student fee statement is available for review.",
    date: "2026-12-02",
    unread: false,
    category: "Finance",
  },
];
