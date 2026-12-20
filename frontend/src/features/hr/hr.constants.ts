export const HR_DEMO_EMPLOYEE = {
  id: "EMP-001",
  employeeNumber: "CF-EMP-001",
  name: "Stephen Nyarangi",
};

export const HR_PERIOD = "December 2026";

export const LEAVE_TYPES = [
  { label: "Annual leave", value: "annual" },
  { label: "Sick leave", value: "sick" },
  { label: "Compassionate leave", value: "compassionate" },
  { label: "Maternity leave", value: "maternity" },
  { label: "Paternity leave", value: "paternity" },
  { label: "Unpaid leave", value: "unpaid" },
];

export const EMPLOYMENT_STATUS_LABELS = {
  active: "Active",
  on_leave: "On leave",
  probation: "Probation",
  inactive: "Inactive",
};

export const HR_ROUTES = {
  dashboard: "/admin/hr",
  staff: "/admin/hr/staff",
  departments: "/admin/hr/departments",
  recruitment: "/admin/hr/recruitment",
  onboarding: "/admin/hr/onboarding",
  leave: "/admin/hr/leave",
  leaveApprovals: "/admin/hr/leave-approvals",
  attendance: "/admin/hr/attendance",
  payroll: "/admin/hr/payroll",
  payslips: "/admin/hr/payslips",
  performance: "/admin/hr/performance",
  reports: "/admin/hr/reports",
};
