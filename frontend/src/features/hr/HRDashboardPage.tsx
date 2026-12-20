import { Link } from "react-router-dom";
import { Users, Building2, CalendarDays, BriefcaseBusiness, Wallet, ArrowRight } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import HRStatCard from "../components/HRStatCard";
import StaffTable from "../components/StaffTable";
import { staffMembers, departments, leaveRequests, jobVacancies, payrollRecords } from "../hr.data";
import { HR_ROUTES } from "../hr.constants";

export default function HRDashboardPage() {
  const activeStaff = staffMembers.filter((item) => item.employmentStatus === "active").length;
  const pendingLeave = leaveRequests.filter((item) => item.status === "pending").length;
  const openJobs = jobVacancies.filter((item) => item.status === "open").length;

  return (
    <div className="space-y-7">
      <HRSectionHeader title="HR Dashboard" description="Manage institutional employees, workforce operations and staff services." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HRStatCard title="Total staff" value={staffMembers.length} description="Sample employee records" icon={Users} />
        <HRStatCard title="Active employees" value={activeStaff} description="Currently active records" icon={BriefcaseBusiness} color="bg-emerald-50 text-emerald-700" />
        <HRStatCard title="Departments" value={departments.length} description="Organisational units" icon={Building2} color="bg-violet-50 text-violet-700" />
        <HRStatCard title="Pending leave" value={pendingLeave} description="Requests awaiting review" icon={CalendarDays} color="bg-amber-50 text-amber-700" />
      </div>

      <section className="rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-900 p-7 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Human Resources Management</p>
        <h2 className="mt-3 max-w-2xl text-2xl font-bold sm:text-3xl">Build a more connected and effective campus workforce.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">Centralise staff information, recruitment, leave administration, attendance and payroll oversight.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={HR_ROUTES.staff} className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-950">View staff directory</Link>
          <Link to={HR_ROUTES.recruitment} className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white">Recruitment</Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div><h2 className="font-bold text-slate-900">Staff overview</h2><p className="text-sm text-slate-500">Recently listed employee records.</p></div>
          <Link to={HR_ROUTES.staff} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">All staff <ArrowRight size={15} /></Link>
        </div>
        <StaffTable staff={staffMembers.slice(0, 5)} />
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Link to={HR_ROUTES.leaveApprovals} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300">
          <CalendarDays className="text-blue-600" size={22} /><h3 className="mt-3 font-bold text-slate-900">Leave approvals</h3><p className="mt-1 text-sm text-slate-500">{pendingLeave} requests awaiting review.</p>
        </Link>
        <Link to={HR_ROUTES.payroll} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300">
          <Wallet className="text-emerald-600" size={22} /><h3 className="mt-3 font-bold text-slate-900">Payroll administration</h3><p className="mt-1 text-sm text-slate-500">{payrollRecords.length} sample payroll records.</p>
        </Link>
        <Link to={HR_ROUTES.recruitment} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300">
          <BriefcaseBusiness className="text-violet-600" size={22} /><h3 className="mt-3 font-bold text-slate-900">Recruitment</h3><p className="mt-1 text-sm text-slate-500">{openJobs} open sample vacancies.</p>
        </Link>
      </div>
    </div>
  );
}
