import { useMemo, useState } from "react";
import { Wallet, Clock3, CheckCircle2 } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoMaintenanceExpenses } from "../facilities.data";
import { formatKES, formatFacilityDate } from "../facilities.utils";

export default function MaintenanceExpensesPage() {
  const [filter, setFilter] = useState("all");

  const expenses = useMemo(
    () =>
      demoMaintenanceExpenses.filter(
        (item) => filter === "all" || item.status === filter,
      ),
    [filter],
  );

  const total = demoMaintenanceExpenses.reduce((sum, item) => sum + item.amount, 0);

  const statusClass: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700",
    approved: "bg-blue-50 text-blue-700",
    rejected: "bg-rose-50 text-rose-700",
    paid: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div>
      <FacilitiesPageHeader
        title="Maintenance expenses"
        description="Review sample facility maintenance expenses, supplier charges and payment statuses."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wallet className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Recorded expenses</p>
          <p className="mt-1 text-xl font-bold">{formatKES(total)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Clock3 className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Pending approval</p>
          <p className="mt-1 text-2xl font-bold">
            {demoMaintenanceExpenses.filter((item) => item.status === "pending").length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <CheckCircle2 className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Paid expenses</p>
          <p className="mt-1 text-2xl font-bold">
            {demoMaintenanceExpenses.filter((item) => item.status === "paid").length}
          </p>
        </div>
      </div>

      <div className="mb-5">
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All expenses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="paid">Paid</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Reference", "Description", "Building", "Supplier", "Date", "Amount", "Status"].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td className="px-4 py-4 font-semibold">{expense.id}</td>
                <td className="px-4 py-4">{expense.description}</td>
                <td className="px-4 py-4">{expense.buildingName}</td>
                <td className="px-4 py-4">{expense.supplier}</td>
                <td className="px-4 py-4">{formatFacilityDate(expense.date)}</td>
                <td className="px-4 py-4 font-semibold">{formatKES(expense.amount)}</td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass[expense.status]}`}>
                    {expense.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
