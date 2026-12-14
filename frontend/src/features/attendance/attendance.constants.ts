import type {
  AttendanceStatus,
  AttendanceMode,
} from "./attendance.types";

export const ATTENDANCE_STATUSES: AttendanceStatus[] = [
  "present",
  "absent",
  "late",
  "excused",
];

export const ATTENDANCE_MODES: AttendanceMode[] = [
  "lecture",
  "tutorial",
  "laboratory",
  "practical",
];

export const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const TIMETABLE_TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

export const ATTENDANCE_STATUS_LABELS: Record<
  AttendanceStatus,
  string
> = {
  present: "Present",
  absent: "Absent",
  late: "Late",
  excused: "Excused",
};

export const ATTENDANCE_STATUS_STYLES: Record<
  AttendanceStatus,
  string
> = {
  present: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  absent: "bg-red-50 text-red-700 ring-red-600/20",
  late: "bg-amber-50 text-amber-700 ring-amber-600/20",
  excused: "bg-blue-50 text-blue-700 ring-blue-600/20",
};

export const ATTENDANCE_MODE_LABELS: Record<
  AttendanceMode,
  string
> = {
  lecture: "Lecture",
  tutorial: "Tutorial",
  laboratory: "Laboratory",
  practical: "Practical",
};

export const DEFAULT_ATTENDANCE_FILTERS = {
  search: "",
  course: "all",
  status: "all",
  startDate: "",
  endDate: "",
};
