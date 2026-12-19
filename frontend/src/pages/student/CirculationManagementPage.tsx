import { useState } from "react";
import { libraryLoans as initialLoans } from "../library.data";
import type { LibraryLoan } from "../library.types";
import LoanTable from "../components/LoanTable";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function CirculationManagementPage() {
  const [loans, setLoans] = useState(initialLoans);
  const [selectedId, setSelectedId] = useState("");

  const selected = loans.find((loan) => loan.id === selectedId);

  function markReturned() {
    if (!selected) return;

    setLoans((current) =>
      current.map((loan) =>
        loan.id === selected.id
          ? { ...loan, status: "returned", returnedAt: new Date().toISOString().slice(0, 10) }
          : loan,
      ),
    );
    setSelectedId("");
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Circulation management"
        description="Review borrowing transactions and record sample returns."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Active</p><p className="mt-2 text-3xl font-bold">{loans.filter((item) => item.status === "active").length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Overdue</p><p className="mt-2 text-3xl font-bold text-rose-600">{loans.filter((item) => item.status === "overdue").length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Returned</p><p className="mt-2 text-3xl font-bold text-emerald-600">{loans.filter((item) => item.status === "returned").length}</p></div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <label className="block text-sm font-semibold text-slate-700">Select a loan to record a return</label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)} className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm">
            <option value="">Choose loan record</option>
            {loans.filter((loan) => loan.status !== "returned").map((loan) => (
              <option key={loan.id} value={loan.id}>{loan.id} — {loan.studentName}</option>
            ))}
          </select>
          <button disabled={!selected || selected.status === "returned"} onClick={markReturned} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white disabled:bg-slate-300">
            Record return
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-500">This updates only the current page state. It does not update the catalogue copy count or a central database.</p>
      </div>

      <LoanTable loans={loans} showMember />
    </main>
  );
}
