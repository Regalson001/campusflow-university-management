import { BookOpen, Users, Clock, AlertTriangle } from "lucide-react";
import {
  libraryBooks,
  libraryLoans,
  libraryMembers,
  reservations,
} from "../library.data";
import LibraryStatCard from "../components/LibraryStatCard";
import LoanTable from "../components/LoanTable";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function LibrarianDashboardPage() {
  const overdue = libraryLoans.filter((loan) => loan.status === "overdue");

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        eyebrow="LIBRARY OPERATIONS"
        title="Librarian dashboard"
        description="Monitor collection activity, circulation, reservations and member services."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <LibraryStatCard label="Catalogue titles" value={libraryBooks.length} description="Registered sample titles" icon={<BookOpen />} />
        <LibraryStatCard label="Library members" value={libraryMembers.length} description="Sample registered members" icon={<Users />} />
        <LibraryStatCard label="Loan records" value={libraryLoans.length} description="All sample transactions" icon={<Clock />} />
        <LibraryStatCard label="Overdue loans" value={overdue.length} description="Require follow-up" icon={<AlertTriangle />} />
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Available copies</p>
          <p className="mt-2 text-3xl font-bold">{libraryBooks.reduce((sum, book) => sum + book.availableCopies, 0)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Reserved books</p>
          <p className="mt-2 text-3xl font-bold">{reservations.filter((item) => item.status === "pending" || item.status === "ready").length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Outstanding fines</p>
          <p className="mt-2 text-3xl font-bold">KES {libraryLoans.reduce((sum, loan) => sum + loan.fineAmount, 0).toLocaleString("en-KE")}</p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-bold text-slate-900">Recent circulation activity</h2>
        <LoanTable loans={libraryLoans} showMember />
      </section>
    </main>
  );
}
