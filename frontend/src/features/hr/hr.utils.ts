import type {
  StaffMember,
  LeaveRequest,
  AttendanceStatus,
} from "./hr.types";

export function formatHRKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatHRDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getStaffFullName(staff: StaffMember): string {
  return `${staff.firstName} ${staff.lastName}`;
}

export function filterStaff(
  staff: StaffMember[],
  search: string,
  department: string,
  status: string,
): StaffMember[] {
  const query = search.toLowerCase().trim();

  return staff.filter((person) => {
    const name = getStaffFullName(person).toLowerCase();
    const matchesSearch =
      !query ||
      name.includes(query) ||
      person.employeeNumber.toLowerCase().includes(query) ||
      person.email.toLowerCase().includes(query) ||
      person.jobTitle.toLowerCase().includes(query);

    const matchesDepartment =
      department === "all" || person.departmentId === department;

    const matchesStatus =
      status === "all" || person.employmentStatus === status;

    return matchesSearch && matchesDepartment && matchesStatus;
  });
}

export function getLeaveDays(request: LeaveRequest): number {
  return Math.max(request.days, 0);
}

export function getAttendanceCounts(
  statuses: AttendanceStatus[],
): Record<AttendanceStatus, number> {
  return {
    present: statuses.filter((status) => status === "present").length,
    late: statuses.filter((status) => status === "late").length,
    absent: statuses.filter((status) => status === "absent").length,
    on_leave: statuses.filter((status) => status === "on_leave").length,
  };
}

export function exportHRCSV(
  filename: string,
  rows: Array<Record<string, string | number>>,
): void {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers.map((header) =>
        `"${String(row[header] ?? "").replace(/"/g, '""')}"`,
      ).join(","),
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
