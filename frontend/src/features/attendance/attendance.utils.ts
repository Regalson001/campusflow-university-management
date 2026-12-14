import type {
  AttendanceRecord,
  AttendanceStatus,
  StudentAttendanceSummary,
  TimetableClass,
} from "./attendance.types";

export function calculateAttendanceSummary(
  records: AttendanceRecord[],
): StudentAttendanceSummary {
  const present = records.filter(
    (record) => record.status === "present",
  ).length;

  const absent = records.filter(
    (record) => record.status === "absent",
  ).length;

  const late = records.filter(
    (record) => record.status === "late",
  ).length;

  const excused = records.filter(
    (record) => record.status === "excused",
  ).length;

  const countableSessions = records.length - excused;
  const attendanceRate =
    countableSessions > 0
      ? Math.round(((present + late) / countableSessions) * 100)
      : 0;

  return {
    totalSessions: records.length,
    present,
    absent,
    late,
    excused,
    attendanceRate,
  };
}

export function formatAttendanceDate(date: string): string {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function formatTime(time: string): string {
  if (!time) return "—";

  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const formattedHour = hours % 12 || 12;

  return `${formattedHour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function filterAttendanceRecords(
  records: AttendanceRecord[],
  filters: {
    search: string;
    course: string;
    status: string;
    startDate: string;
    endDate: string;
  },
): AttendanceRecord[] {
  return records.filter((record) => {
    const search = filters.search.toLowerCase();

    const matchesSearch =
      !search ||
      record.courseCode.toLowerCase().includes(search) ||
      record.courseName.toLowerCase().includes(search) ||
      record.studentName.toLowerCase().includes(search) ||
      record.studentId.toLowerCase().includes(search);

    const matchesCourse =
      filters.course === "all" ||
      record.courseCode === filters.course;

    const matchesStatus =
      filters.status === "all" ||
      record.status === filters.status;

    const matchesStart =
      !filters.startDate || record.date >= filters.startDate;

    const matchesEnd =
      !filters.endDate || record.date <= filters.endDate;

    return (
      matchesSearch &&
      matchesCourse &&
      matchesStatus &&
      matchesStart &&
      matchesEnd
    );
  });
}

export function getStatusLabel(status: AttendanceStatus): string {
  const labels: Record<AttendanceStatus, string> = {
    present: "Present",
    absent: "Absent",
    late: "Late",
    excused: "Excused",
  };

  return labels[status];
}

export function checkTimetableConflict(
  candidate: TimetableClass,
  classes: TimetableClass[],
): TimetableClass[] {
  return classes.filter((existing) => {
    if (existing.id === candidate.id) return false;
    if (existing.day !== candidate.day) return false;

    const overlaps =
      candidate.startTime < existing.endTime &&
      candidate.endTime > existing.startTime;

    const sameRoom = existing.room === candidate.room;
    const sameLecturer =
      existing.lecturerName === candidate.lecturerName;
    const sameGroup = existing.classGroup === candidate.classGroup;

    return overlaps && (sameRoom || sameLecturer || sameGroup);
  });
}

export function exportAttendanceCsv(
  records: AttendanceRecord[],
  filename = "campusflow-attendance.csv",
): void {
  const headers = [
    "Student ID",
    "Student Name",
    "Course Code",
    "Course Name",
    "Date",
    "Check-in",
    "Status",
    "Lecturer",
  ];

  const rows = records.map((record) => [
    record.studentId,
    record.studentName,
    record.courseCode,
    record.courseName,
    record.date,
    record.checkInTime ?? "",
    record.status,
    record.lecturerName,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

export function getAttendanceStatusCounts(
  records: AttendanceRecord[],
): Record<AttendanceStatus, number> {
  return {
    present: records.filter((item) => item.status === "present").length,
    absent: records.filter((item) => item.status === "absent").length,
    late: records.filter((item) => item.status === "late").length,
    excused: records.filter((item) => item.status === "excused").length,
  };
}
