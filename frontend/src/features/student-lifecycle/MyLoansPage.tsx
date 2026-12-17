import { useState } from "react";
import { libraryLoans } from "../library.data";
import LoanTable from "../components/LoanTable";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function MyLoansPage() {
  const [filter, setFilter] = useState("all");
  const myLoans = libraryLoans.filter((loan) => loan.studentId === "student-001");
  const visible = myLoans.filter((loan) => filter === "all" || loan.status === filter);

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="My borrowed books"
        description="Track borrowed books, due dates and return activity."
      />
      <div className="flex flex-wrap gap-2">
        {["all", "active", "overdue", "returned"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize ${
              filter === item ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <LoanTable loans={visible} />
      <p className="text-xs text-slate-500">
        Renewal requests and returns are not processed by this frontend demonstration.
      </p>
    </main>
  );
}
