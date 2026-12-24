import { LockKeyhole, ShieldCheck, ShieldX } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import { demoAccessRecords } from "../security.data";

export default function AccessControlPage() {
  return (
    <div>
      <SecuritySectionHeader title="Access Control Records" description="Review sample campus access events and authorization results." />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <ShieldCheck className="text-emerald-700" />
          <p className="mt-3 text-sm text-slate-500">Granted events</p>
          <p className="mt-1 text-2xl font-bold">{demoAccessRecords.filter((record) => record.result === "granted").length}</p>
        </div>
        <div className="rounded-2xl border bg-white p-5">
          <ShieldX className="text-red-700" />
          <p className="mt-3 text-sm text-slate-500">Denied events</p>
          <p className="mt-1 text-2xl font-bold">{demoAccessRecords.filter((record) => record.result === "denied").length}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Person</th>
              <th className="px-5 py-4">Access point</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Time</th>
              <th className="px-5 py-4">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {demoAccessRecords.map((record) => (
              <tr key={record.id}>
                <td className="px-5 py-4"><p className="font-semibold">{record.personName}</p><p className="text-xs text-slate-400">{record.personReference}</p></td>
                <td className="px-5 py-4">{record.accessPoint}</td>
                <td className="px-5 py-4 capitalize">{record.accessType}</td>
                <td className="px-5 py-4">{record.accessTime}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${record.result === "granted" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                    {record.result === "granted" ? <ShieldCheck size={13} /> : <LockKeyhole size={13} />}
                    {record.result}
                  </span>
                  {record.reason && <p className="mt-1 text-xs text-slate-400">{record.reason}</p>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">These are example records only. They do not connect to gates, biometric readers, cards or physical access systems.</p>
    </div>
  );
}
