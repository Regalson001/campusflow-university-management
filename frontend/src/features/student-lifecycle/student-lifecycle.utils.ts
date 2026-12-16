import type {
  AdmissionApplication,
  ApplicationStatus,
  ClearanceItem,
  Programme,
  StudentRecord,
} from "./student-lifecycle.types";

export function formatLifecycleDate(value: string): string {
  return new Intl.DateTimeFormat("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function getProgrammeName(
  programmeId: string,
  programmeList: Programme[],
): string {
  return (
    programmeList.find((programme) => programme.id === programmeId)?.name ??
    "Unallocated programme"
  );
}

export function getStudentFullName(student: StudentRecord): string {
  return `${student.firstName} ${student.lastName}`;
}

export function filterApplications(
  records: AdmissionApplication[],
  search: string,
  status: ApplicationStatus | "all",
): AdmissionApplication[] {
  const term = search.trim().toLowerCase();

  return records.filter((record) => {
    const matchesSearch =
      !term ||
      `${record.firstName} ${record.lastName}`.toLowerCase().includes(term) ||
      record.reference.toLowerCase().includes(term) ||
      record.email.toLowerCase().includes(term);

    return matchesSearch && (status === "all" || record.status === status);
  });
}

export function getClearanceProgress(items: ClearanceItem[]): number {
  if (!items.length) return 0;

  const cleared = items.filter((item) => item.status === "cleared").length;
  return Math.round((cleared / items.length) * 100);
}

export function getApplicationCounts(records: AdmissionApplication[]) {
  return {
    total: records.length,
    submitted: records.filter((item) => item.status === "submitted").length,
    reviewing: records.filter((item) => item.status === "under_review").length,
    accepted: records.filter((item) => item.status === "accepted").length,
    incomplete: records.filter(
      (item) => item.status === "documents_required",
    ).length,
  };
}

export function downloadCsv(
  filename: string,
  rows: Array<Record<string, string | number>>,
): void {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]);
  const escapeCell = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const csv = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) =>
      headers.map((header) => escapeCell(row[header] ?? "")).join(","),
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}
