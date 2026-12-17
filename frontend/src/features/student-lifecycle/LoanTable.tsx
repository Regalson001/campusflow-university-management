import type { LibraryLoan } from "../library.types";
import { libraryBooks } from "../library.data";
import { formatLibraryDate } from "../library.utils";

export default function LoanTable({
  loans,
  showMember = false,
}: {
  loans: LibraryLoan[];
  showMember?: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            {showMember && <th className="px-5 py-4">Member</th>}
            <th className="px-5 py-4">Book</th>
            <th className="px-5 py-4">Borrowed</th>
            <th className="px-5 py-4">Due date</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Fine</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {loans.map((loan) => {
            const book = libraryBooks.find((item) => item.id === loan.bookId);

            return (
              <tr key={loan.id}>
                {showMember && (
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{loan.studentName}</p>
                    <p className="text-xs text-slate-500">{loan.admissionNumber}</p>
                  </td>
                )}
                <td className="px-5 py-4 font-semibold text-slate-800">
                  {book?.title ?? "Unknown book"}
                </td>
                <td className="px-5 py-4 text-slate-600">{formatLibraryDate(loan.borrowedAt)}</td>
                <td className="px-5 py-4 text-slate-600">{formatLibraryDate(loan.dueAt)}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    loan.status === "returned"
                      ? "bg-emerald-50 text-emerald-700"
                      : loan.status === "overdue"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-sky-50 text-sky-700"
                  }`}>
                    {loan.status}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold text-slate-700">
                  KES {loan.fineAmount.toLocaleString("en-KE")}
                </td>
              </tr>
            );
          })}
          {!loans.length && (
            <tr><td colSpan={showMember ? 6 : 5} className="px-5 py-10 text-center text-slate-500">No loan records found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
