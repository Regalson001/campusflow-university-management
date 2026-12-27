import { Download, HeartHandshake, Users, Wallet } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import WelfareStatCard from "../components/WelfareStatCard";
import {
  demoAccessibilityRequests,
  demoAppointments,
  demoFinancialAid,
  demoSupportRequests,
} from "../welfare.data";

export default function WelfareReportsPage() {
  const supportTotal = demoSupportRequests.length;
  const appointmentTotal = demoAppointments.length;
  const accessibilityTotal = demoAccessibilityRequests.length;
  const aidTotal = demoFinancialAid.length;

  function exportReport() {
    const rows = [
      ["Metric", "Value"],
      ["Support requests", String(supportTotal)],
      ["Appointment records", String(appointmentTotal)],
      ["Accessibility requests", String(accessibilityTotal)],
      ["Financial aid applications", String(aidTotal)],
    ];

    const csv = rows
      .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "campusflow-welfare-summary.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <WelfarePageHeader
        title="Welfare reports"
        description="Review high-level service activity and operational reporting metrics."
        eyebrow="AUTHORIZED WELFARE ADMINISTRATION"
        action={
          <button onClick={exportReport} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
            <Download size={16} /> Export summary
          </button>
        }
      />

      <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        This report uses fictional demonstration data. Production reports should
        use aggregated, access-controlled information and must not expose
        identifiable counselling or medical details to unauthorized users.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <WelfareStatCard label="Support requests" value={supportTotal} description="Sample records" icon={HeartHandshake} />
        <WelfareStatCard label="Appointments" value={appointmentTotal} description="Sample appointment records" icon={Users} tone="blue" />
        <WelfareStatCard label="Accessibility requests" value={accessibilityTotal} description="Sample records" icon={HeartHandshake} tone="emerald" />
        <WelfareStatCard label="Financial aid applications" value={aidTotal} description="Sample records" icon={Wallet} tone="amber" />
      </div>

      <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-slate-900">Support request status distribution</h2>
        <div className="mt-5 space-y-4">
          {(["submitted", "under_review", "in_progress", "resolved", "closed"] as const).map((status) => {
            const count = demoSupportRequests.filter((item) => item.status === status).length;
            const percentage = supportTotal ? (count / supportTotal) * 100 : 0;

            return (
              <div key={status}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="capitalize text-slate-600">{status.replaceAll("_", " ")}</span>
                  <strong className="text-slate-900">{count}</strong>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
