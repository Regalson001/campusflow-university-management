import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Building2, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { demoStaff } from "../hr.data";
import StaffStatusBadge from "../components/StaffStatusBadge";
import HRPageHeader from "../components/HRPageHeader";
import { formatKES } from "../hr.utils";

export default function StaffProfilePage() {
  const { staffId } = useParams();
  const navigate = useNavigate();
  const staff = demoStaff.find((item) => item.id === staffId);

  if (!staff) {
    return <div className="rounded-2xl border bg-white p-10 text-center">Staff record not found in the demonstration dataset.</div>;
  }

  const details = [
    ["Staff number", staff.staffNumber],
    ["Employment type", staff.employmentType.replace("_", " ")],
    ["Department", staff.department],
    ["Position", staff.position],
    ["Joining date", staff.joiningDate],
    ["Manager", staff.manager],
    ["Work location", staff.location],
    ["Salary (demo)", formatKES(staff.salary)],
  ];

  return (
    <div className="space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-semibold text-slate-600"><ArrowLeft size={16} /> Back to directory</button>
      <HRPageHeader title="Staff Profile" description="Employee information and employment details." />

      <div className="rounded-2xl border bg-white p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-2xl font-bold text-indigo-700">
            {staff.firstName[0]}{staff.lastName[0]}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900">{staff.firstName} {staff.lastName}</h2>
            <p className="mt-1 text-sm text-slate-500">{staff.position}</p>
            <p className="mt-1 text-xs text-slate-400">{staff.staffNumber}</p>
          </div>
          <StaffStatusBadge status={staff.status} />
        </div>

        <div className="mt-6 grid gap-4 border-t pt-6 sm:grid-cols-2">
          <p className="flex items-center gap-2 text-sm text-slate-600"><Mail size={17} /> {staff.email}</p>
          <p className="flex items-center gap-2 text-sm text-slate-600"><Phone size={17} /> {staff.phone}</p>
          <p className="flex items-center gap-2 text-sm text-slate-600"><Building2 size={17} /> {staff.department}</p>
          <p className="flex items-center gap-2 text-sm text-slate-600"><BriefcaseBusiness size={17} /> {staff.employmentType}</p>
          <p className="flex items-center gap-2 text-sm text-slate-600"><CalendarDays size={17} /> Joined {staff.joiningDate}</p>
          <p className="flex items-center gap-2 text-sm text-slate-600"><MapPin size={17} /> {staff.location}</p>
        </div>
      </div>

      <div className="rounded-2xl border bg-white p-6">
        <h2 className="font-bold text-slate-900">Employment information</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-1 font-semibold capitalize text-slate-800">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
