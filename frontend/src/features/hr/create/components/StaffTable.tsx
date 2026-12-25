import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import type { StaffMember } from "../hr.types";
import { getStaffFullName } from "../hr.utils";
import HRStatusBadge from "./HRStatusBadge";
import StaffAvatar from "./StaffAvatar";

interface StaffTableProps {
  staff: StaffMember[];
}

export default function StaffTable({ staff }: StaffTableProps) {
  if (!staff.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
        No staff records match your search.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Position</th>
              <th className="px-5 py-4">Employment</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {staff.map((member) => {
              const name = getStaffFullName(member);

              return (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <StaffAvatar name={name} size="sm" />
                      <div>
                        <p className="font-semibold text-slate-800">{name}</p>
                        <p className="text-xs text-slate-500">
                          {member.employeeNumber}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {member.departmentName}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {member.position}
                  </td>
                  <td className="px-5 py-4 capitalize text-slate-600">
                    {member.employmentType.replaceAll("_", " ")}
                  </td>
                  <td className="px-5 py-4">
                    <HRStatusBadge status={member.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/admin/hr/staff/${member.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      <Eye size={15} /> View
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
