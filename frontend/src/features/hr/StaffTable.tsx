import { Link } from "react-router-dom";
import type { StaffMember } from "../hr.types";
import { getStaffFullName } from "../hr.utils";
import EmploymentStatusBadge from "./EmploymentStatusBadge";

export default function StaffTable({ staff }: { staff: StaffMember[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-4">Employee</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Position</th>
            <th className="px-5 py-4">Employment</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Profile</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {staff.map((person) => (
            <tr key={person.id}>
              <td className="whitespace-nowrap px-5 py-4">
                <p className="font-semibold text-slate-900">{getStaffFullName(person)}</p>
                <p className="mt-1 text-xs text-slate-500">{person.employeeNumber}</p>
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-slate-600">{person.departmentName}</td>
              <td className="whitespace-nowrap px-5 py-4 text-slate-600">{person.jobTitle}</td>
              <td className="whitespace-nowrap px-5 py-4 capitalize text-slate-600">{person.employmentType.replace("_", " ")}</td>
              <td className="px-5 py-4"><EmploymentStatusBadge status={person.employmentStatus} /></td>
              <td className="px-5 py-4"><Link to={`/admin/hr/staff/${person.id}`} className="font-semibold text-blue-700 hover:underline">View</Link></td>
            </tr>
          ))}
          {staff.length === 0 && <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-500">No staff records found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
