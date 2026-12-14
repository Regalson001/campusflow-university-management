export type AttendanceStatus =
  | "present"
  | "absent"
  | "late"
  | "excused";

export type AttendanceMode =
  | "lecture"
  | "tutorial"
  | "laboratory"
  | "practical";

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  lecturerName: string;
  date: string;
  checkInTime?: string;
  status: AttendanceStatus;
  mode: AttendanceMode;
  notes?: string;
}

export interface AttendanceSession {
  id: string;
  courseCode: string;
  courseName: string;
  lecturerName: string;
  date: string;
  startTime: string;
  endTime: string;
  room: string;
  mode: AttendanceMode;
  totalStudents: number;
  markedStudents: number;
}

export interface TimetableClass {
  id: string;
  courseCode: string;
  courseName: string;
  lecturerName: string;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  building: string;
  mode: AttendanceMode;
  color: string;
  classGroup: string;
}

export interface StudentAttendanceSummary {
  totalSessions: number;
  present: number;
  absent: number;
  late: number;
  excused: number;
  attendanceRate: number;
}

export interface RoomAllocation {
  id: string;
  room: string;
  building: string;
  capacity: number;
  roomType: "Lecture Hall" | "Laboratory" | "Tutorial Room" | "Conference Room";
  status: "Available" | "Occupied" | "Maintenance";
  facilities: string[];
}

export interface AttendanceFilterValues {
  search: string;
  course: string;
  status: string;
  startDate: string;
  endDate: string;
}
