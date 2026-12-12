import type { DashboardRole } from "../dashboard.types";
import StudentDashboard from "./StudentDashboard";
import LecturerDashboard from "./LecturerDashboard";
import AdminDashboard from "./AdminDashboard";

interface Props {
  role: DashboardRole;
  name?: string;
}

export default function DashboardPage({
  role,
  name,
}: Props) {
  switch (role) {
    case "student":
      return <StudentDashboard studentName={name} />;

    case "lecturer":
      return <LecturerDashboard lecturerName={name} />;

    case "admin":
      return <AdminDashboard administratorName={name} />;

    default:
      return (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="font-semibold text-slate-900">
            Dashboard unavailable
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Your account does not have a supported dashboard role.
          </p>
        </div>
      );
  }
}
