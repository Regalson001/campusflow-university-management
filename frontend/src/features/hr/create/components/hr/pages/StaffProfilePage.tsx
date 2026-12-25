import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, Mail, MapPin, Phone, Wallet } from "lucide-react";
import HRStatusBadge from "../components/HRStatusBadge";
import HRPageHeader from "../components/HRPageHeader";
import StaffAvatar from "../components/StaffAvatar";
import { demoStaff } from "../hr.data";
import { formatHRDate, formatKES, getStaffFullName } from "../hr.utils";

export default function StaffProfilePage() {
  const { staffId } = useParams();
  const staff = demoStaff.find((member) => member.id === staffId);

  if (!staff) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-xl font-bold text-slate-900">Employee not found</h2>
        <Link to="/admin/hr/staff" className="mt-4 inline-block text-indigo-600">Back to staff directory</Link>
      </div>
    );
  }

  const name = getStaffFullName(staff);

  return (
    <div>
      <Link to="/admin/hr/staff" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600">
        <ArrowLeft size={16} /> Back to directory
      </Link>
      <HRPageHeader title="Employee profile" description="Review employee identity and employment information." />
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center gap-5">
          <StaffAvatar name={name} size="lg" />
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-slate-900">{name}</h2>
            <p className="mt-1 text-slate-500">{staff.position}</p>
            <p className="mt-2 text-sm text-slate-500">{staff.employeeNumber}</p>
          </div>
          <HRStatusBadge status={staff.status} />
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-bold text-slate-900">Contact information</h3>
          <div className="mt-5 space-y-4 text-sm">
            <p className="flex items-center gap-3 text-slate-600"><Mail size={17} /> {staff.email}</p>
            <p className="flex items-center gap-3 text-slate-600"><Phone size={17} /> {staff.phone}</p>
            <p className="flex items-center gap-3 text-slate-600"><MapPin size={17} /> {staff.location}</p>
          </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-bold text-slate-900">Employment information</h3>
          <div className="mt-5 space-y-4 text-sm">
            <p className="flex items-center gap-3 text-slate-600"><BriefcaseBusiness size={17} /> {staff.departmentName}</p>
            <p className="text-slate-600">Employment type: <strong className="text-slate-800">{staff.employmentType.replaceAll("_", " ")}</strong></p>
            <p className="text-slate-600">Hire date: <strong className="text-slate-800">{formatHRDate(staff.hireDate)}</strong></p>
            <p className="flex items-center gap-3 text-slate-600"><Wallet size={17} /> {formatKES(staff.salary)} monthly (demo)</p>
          </div>
        </section>
      </div>
      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        Salary and contact information shown here are sample records. Restrict access to actual employee personal and compensation records.
      </p>
    </div>
  );
}
