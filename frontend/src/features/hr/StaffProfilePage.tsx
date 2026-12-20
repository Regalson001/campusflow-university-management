import { useParams, Link } from "react-router-dom";
import { Mail, Phone, MapPin, BriefcaseBusiness, CalendarDays, ArrowLeft } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import EmploymentStatusBadge from "../components/EmploymentStatusBadge";
import { staffMembers } from "../hr.data";
import { formatHRDate, getStaffFullName } from "../hr.utils";

export default function StaffProfilePage() {
  const { staffId } = useParams();
  const staff = staffMembers.find((person) => person.id === staffId);

  if (!staff) {
    return <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center"><h2 className="font-bold text-slate-900">Employee not found</h2><Link to="/admin/hr/staff" className="mt-3 inline-block text-sm font-semibold text-blue-700">Return to staff directory</Link></div>;
  }

  return (
    <div>
      <HRSectionHeader title="Employee Profile" description="Review employee information and employment details." action={<Link to="/admin/hr/staff" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"><ArrowLeft size={16} /> Staff directory</Link>} />

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="bg-gradient-to-r from-slate-950 to-blue-900 p-7 text-white">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold">{staff.firstName[0]}{staff.lastName[0]}</div>
            <div><h2 className="text-2xl font-bold">{getStaffFullName(staff)}</h2><p className="mt-1 text-sm text-blue-100">{staff.jobTitle}</p><p className="mt-1 text-xs text-blue-200">{staff.employeeNumber}</p></div>
            <div className="sm:ml-auto"><EmploymentStatusBadge status={staff.employmentStatus} /></div>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900">Contact information</h3>
            <p className="flex items-center gap-3 text-sm text-slate-600"><Mail size={17} /> {staff.email}</p>
            <p className="flex items-center gap-3 text-sm text-slate-600"><Phone size={17} /> {staff.phone}</p>
            <p className="flex items-center gap-3 text-sm text-slate-600"><MapPin size={17} /> {staff.location}</p>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900">Employment details</h3>
            <p className="flex items-center gap-3 text-sm text-slate-600"><BriefcaseBusiness size={17} /> {staff.departmentName}</p>
            <p className="flex items-center gap-3 text-sm capitalize text-slate-600"><BriefcaseBusiness size={17} /> {staff.staffType} · {staff.employmentType.replace("_", " ")}</p>
            <p className="flex items-center gap-3 text-sm text-slate-600"><CalendarDays size={17} /> Started {formatHRDate(staff.employmentDate)}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
