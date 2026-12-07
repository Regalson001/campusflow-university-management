
export type TimetableStatus = "Scheduled" | "Pending" | "Cancelled";

export interface AdminTimetableEntry {
  id: string;
  courseCode: string;
  courseTitle: string;
  lecturer: string;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  programme: string;
  status: TimetableStatus;
}

export const initialAdminTimetable: AdminTimetableEntry[] = [
  {
    id: "TT-001",
    courseCode: "CSC101",
    courseTitle: "Introduction to Computer Science",
    lecturer: "Dr. Peter Kamau",
    day: "Monday",
    startTime: "08:00",
    endTime: "10:00",
    room: "Lecture Hall A",
    programme: "BSc Computer Science",
    status: "Scheduled",
  },
  {
    id: "TT-002",
    courseCode: "BIT105",
    courseTitle: "Database Management Systems",
    lecturer: "Dr. Peter Kamau",
    day: "Monday",
    startTime: "10:00",
    endTime: "12:00",
    room: "Lab 2",
    programme: "BSc Information Technology",
    status: "Scheduled",
  },
  {
    id: "TT-003",
    courseCode: "BUS201",
    courseTitle: "Principles of Management",
    lecturer: "Mary Atieno",
    day: "Tuesday",
    startTime: "09:00",
    endTime: "11:00",
    room: "Room B12",
    programme: "Diploma in Business Management",
    status: "Scheduled",
  },
  {
    id: "TT-004",
    courseCode: "CSC202",
    courseTitle: "Data Structures and Algorithms",
    lecturer: "Lucy Wambui",
    day: "Wednesday",
    startTime: "13:00",
    endTime: "15:00",
    room: "Lecture Hall B",
    programme: "BSc Computer Science",
    status: "Pending",
  },
  {
    id: "TT-005",
    courseCode: "ENG301",
    courseTitle: "Engineering Mathematics",
    lecturer: "James Mwangi",
    day: "Thursday",
    startTime: "08:00",
    endTime: "10:00",
    room: "Engineering Lab 1",
    programme: "Engineering",
    status: "Scheduled",
  },
];
