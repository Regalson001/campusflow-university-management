import { useState } from "react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import { demoOfficers } from "../security.data";
import type { SecurityOfficer } from "../security.types";

export default function SecurityOfficerManagementPage() {
  const [officers, setOfficers] = useState<SecurityOfficer[]>(demoOfficers);

  function changeStatus(id: string, status: SecurityOfficer["status"]) {
    setOfficers((current) =>
      current.map((officer) =>
        officer.id === id ? { ...officer, status } : officer,
      ),
    );
  }

  return (
    <div>
      <SecuritySectionHeader title="Security Officer Management" description="Review officer profiles, assignments and duty status." />

      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Officer</th>
              <th className="px-5 py-4">Employee ID</th>
              <th className="px-5 py-4">Zone</th>
              <th className="px-5 py-4">Shift</th>
              <th className="px-5 py-4">Incidents handled</th>
              <th className="px-5 py-4">Duty status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {officers.map((officer) => (
              <tr key={officer.id}>
                <td className="px-5 py-4"><p className="font-semibold">{officer.name}</p><p className="text-xs text-slate-400">{officer.email}</p></td>
                <td className="px-5 py-4">{officer.employeeNumber}</td>
                <td className="px-5 py-4">{officer.assignedZone}</td>
                <td className="px-5 py-4">{officer.shift}</td>
                <td className="px-5 py-4">{officer.incidentsHandled}</td>
                <td className="px-5 py-4">
                  <select value={officer.status} onChange={(e) => changeStatus(officer.id, e.target.value as SecurityOfficer["status"])} className="rounded-lg border px-2 py-2 text-xs">
                    <option value="available">Available</option>
                    <option value="on_duty">On duty</option>
                    <option value="off_duty">Off duty</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">Duty changes are local demonstrations, not official staff scheduling records.</p>
    </div>
  );
}
