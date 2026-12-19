import { useState } from "react";
import { libraryLoans } from "../library.data";
import { exportLibraryCsv } from "../library.utils";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function LibraryFinesPage() {
  const [filter, setFilter] = useState("all");
  const records = libraryLoans.filter((loan) => loan.fineAmount > 0);
  const visible = records.filter((loan) =>
    filter === "all" || loan.status === filter,
  );
  const total = visible.reduce((sum, loan) => sum + loan.fineAmount, 0);

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Library fines"
        description="Review sample overdue charges and outstanding library balances."
        action={
          <button
            onClick={() => exportLibraryCsv("library-fines.csv", visible.map((loan) => ({
              member: loan.studentName,
              admissionNumber: loan.admissionNumber,
              loanId: loan.id,
              fineKES: loan.fineAmount,
              status: loan.status,
            })))}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
          >
            Export fines
          </button>
        }
      />

      <div className="rounded-2xl border border-rose-100 bg-rose-50 p-6">
        <p className="text-sm font-medium text-rose-700">Displayed outstanding fines</p>
        <p className="mt-2 text-3xl font-bold text-rose-900">KES {total.toLocaleString("en-KE")}</p>
      </div>

      <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <option value="all">All fine records</option>
        <option value="overdue">Overdue</option>
        <option value="returned">Returned</option>
      </select>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-5 py-4">Member</th><th className="px-5 py-4">Admission number</th><th className="px-5 py-4">Loan ID</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Fine</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((loan) => (
              <tr key={loan.id}>
                <td className="px-5 py-4 font-semibold">{loan.studentName}</td>
                <td className="px-5 py-4 text-slate-500">{loan.admissionNumber}</td>
                <td className="px-5 py-4">{loan.id}</td>
                <td className="px-5 py-4 capitalize">{loan.status}</td>
                <td className="px-5 py-4 font-semibold">KES {loan.fineAmount.toLocaleString("en-KE")}</td>
              </tr>
            ))}
            {!visible.length && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No fine records found.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Fine amounts are sample values. Real fines should be calculated by the backend using institutional policy and verified return timestamps.</p>
    </main>
  );
}
