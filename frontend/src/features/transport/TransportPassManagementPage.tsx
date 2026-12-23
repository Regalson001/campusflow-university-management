import TransportSectionHeader from "../components/TransportSectionHeader";
import { demoPasses, demoRoutes } from "../transport.data";
import { formatKES } from "../transport.utils";

export default function TransportPassManagementPage() {
  return (
    <div>
      <TransportSectionHeader title="Transport Pass Management" description="Review student transport pass records and their status." />
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Student</th>
              <th className="px-5 py-4">Pass reference</th>
              <th className="px-5 py-4">Route</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {demoPasses.map((pass) => {
              const route = demoRoutes.find((item) => item.id === pass.routeId);
              const styles = {
                active: "bg-emerald-50 text-emerald-700",
                pending: "bg-amber-50 text-amber-700",
                expired: "bg-red-50 text-red-700",
              };
              return (
                <tr key={pass.id}>
                  <td className="px-5 py-4"><p className="font-semibold">{pass.studentName}</p><p className="text-xs text-slate-400">{pass.studentNumber}</p></td>
                  <td className="px-5 py-4 font-mono text-xs">{pass.id}</td>
                  <td className="px-5 py-4">{route?.name ?? "Unassigned"}</td>
                  <td className="px-5 py-4 capitalize">{pass.passType}</td>
                  <td className="px-5 py-4">{formatKES(pass.amount)}</td>
                  <td className="px-5 py-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[pass.status]}`}>{pass.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">This is a sample pass register. Real pass issuance and payment reconciliation must use the authenticated backend and Finance module.</p>
    </div>
  );
}
