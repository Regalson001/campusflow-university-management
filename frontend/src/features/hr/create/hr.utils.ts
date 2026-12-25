import type {
  PayrollRecord,
  StaffMember,
} from "./hr.types";

export function formatKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStaffFullName(staff: StaffMember): string {
  return `${staff.firstName} ${staff.lastName}`;
}

export function calculateGrossPay(
  basicSalary: number,
  allowances: number,
): number {
  return basicSalary + allowances;
}

export function calculateNetPay(
  grossPay: number,
  deductions: number,
): number {
  return Math.max(0, grossPay - deductions);
}

export function getPayrollTotals(records: PayrollRecord[]) {
  return records.reduce(
    (totals, record) => ({
      gross: totals.gross + record.grossPay,
      net: totals.net + record.netPay,
      deductions: totals.deductions + record.deductions,
    }),
    { gross: 0, net: 0, deductions: 0 },
  );
}

export function formatHRDate(date: string): string {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
