// HR dashboard
export { default as HRDashboardPage } from "./pages/HRDashboardPage";

// Staff management
export { default as StaffDirectoryPage } from "./pages/StaffDirectoryPage";
export { default as StaffProfilePage } from "./pages/StaffProfilePage";
export { default as RecruitmentPage } from "./pages/RecruitmentPage";
export { default as StaffOnboardingPage } from "./pages/StaffOnboardingPage";
export { default as DepartmentManagementPage } from "./pages/DepartmentManagementPage";
export { default as StaffContractsPage } from "./pages/StaffContractsPage";

// Attendance, leave and performance
export { default as StaffAttendancePage } from "./pages/StaffAttendancePage";
export { default as LeaveManagementPage } from "./pages/LeaveManagementPage";
export { default as PerformanceManagementPage } from "./pages/PerformanceManagementPage";

// Payroll
export { default as PayrollDashboardPage } from "./pages/PayrollDashboardPage";
export { default as SalaryStructuresPage } from "./pages/SalaryStructuresPage";
export { default as PayslipsPage } from "./pages/PayslipsPage";
export { default as BenefitsAndReimbursementsPage } from "./pages/BenefitsAndReimbursementsPage";

// Staff development and HR communication
export { default as StaffTrainingPage } from "./pages/StaffTrainingPage";
export { default as DisciplinaryManagementPage } from "./pages/DisciplinaryManagementPage";
export { default as HRAnnouncementsPage } from "./pages/HRAnnouncementsPage";
export { default as HRReportsPage } from "./pages/HRReportsPage";

// Types
export type {
  StaffMember,
  Department,
  LeaveRequest,
  StaffContract,
  RecruitmentApplication,
  PayrollRecord,
  SalaryStructure,
  PerformanceReview,
  StaffBenefit,
  TrainingProgramme,
  HRAnnouncement,
  AttendanceRecord,
  DisciplinaryRecord,
  StaffStatus,
  EmploymentType,
  LeaveStatus,
  PayrollStatus,
} from "./hr.types";
