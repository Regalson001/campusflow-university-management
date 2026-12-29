import type {
  StaffMember,
  LeaveRequest,
  PayrollRecord,
} from "./hr.types";

export function formatKES(value: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(value);
}

export function fullName(staff: StaffMember): string {
  return `${staff.firstName} ${staff.lastName}`;
}

export function filterStaff(
  staff: StaffMember[],
  search: string,
  department = "all",
  status = "all",
): StaffMember[] {
  const query = search.trim().toLowerCase();

  return staff.filter((item) => {
    const matchesSearch =
      !query ||
      fullName(item).toLowerCase().includes(query) ||
      item.staffNumber.toLowerCase().includes(query) ||
      item.email.toLowerCase().includes(query) ||
      item.position.toLowerCase().includes(query);

    const matchesDepartment =
      department === "all" || item.department === department;

    const matchesStatus =
      status === "all" || item.status === status;

    return matchesSearch && matchesDepartment && matchesStatus;
  });
}

export function getLeaveDays(start: string, end: string): number {
  if (!start || !end || end < start) return 0;

  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  const difference = endDate.getTime() - startDate.getTime();

  return Math.floor(difference / 86400000) + 1;
}

export function calculateNetSalary(
  basic: number,
  allowances: number,
  deductions: number,
): number {
  return Math.max(0, basic + allowances - deductions);
}

export function calculatePayrollTotals(records: PayrollRecord[]) {
  return records.reduce(
    (totals, record) => ({
      basic: totals.basic + record.basicSalary,
      allowances: totals.allowances + record.allowances,
      deductions: totals.deductions + record.deductions,
      net: totals.net + record.netSalary,
    }),
    { basic: 0, allowances: 0, deductions: 0, net: 0 },
  );
}

export function getLeaveStatusCounts(requests: LeaveRequest[]) {
  return {
    pending: requests.filter((item) => item.status === "pending").length,
    approved: requests.filter((item) => item.status === "approved").length,
    rejected: requests.filter((item) => item.status === "rejected").length,
  };
}
