import { Download } from "lucide-react";
import {
  libraryBooks,
  libraryLoans,
  libraryMembers,
  reservations,
  digitalResources,
} from "../library.data";
import { exportLibraryCsv } from "../library.utils";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function LibraryReportsPage() {
  const totalCopies = libraryBooks.reduce((sum, book) => sum + book.totalCopies, 0);
  const availableCopies = libraryBooks.reduce((sum, book) => sum + book.availableCopies, 0);
  const overdue = libraryLoans.filter((loan) => loan.status === "overdue").length;
  const fineTotal = libraryLoans.reduce((sum, loan) => sum + loan.fineAmount, 0);

  const stats = [
    ["Catalogue titles", libraryBooks.length],
    ["Total physical copies", totalCopies],
    ["Available copies", availableCopies],
    ["Registered members", libraryMembers.length],
    ["Overdue loans", overdue],
    ["Reservations", reservations.length],
    ["Digital resources", digitalResources.length],
    ["Outstanding fines", `KES ${fineTotal.toLocaleString("en-KE")}`],
  ];

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Library reports"
        description="View collection, circulation, membership and resource statistics."
        action={
          <button
            onClick={() => exportLibraryCsv("library-summary.csv", stats.map(([metric, value]) => ({ metric: String(metric), value: String(value) })))}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"
          >
            <Download size={16} /> Export summary
          </button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <article key={String(label)} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Catalogue availability by category</h2>
        <div className="mt-5 space-y-4">
          {[...new Set(libraryBooks.map((book) => book.category))].map((category) => {
            const books = libraryBooks.filter((book) => book.category === category);
            const copies = books.reduce((sum, book) => sum + book.totalCopies, 0);
            const available = books.reduce((sum, book) => sum + book.availableCopies, 0);
            const percent = copies ? Math.round((available / copies) * 100) : 0;

            return (
              <div key={category}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{category}</span>
                  <span className="text-slate-500">{available}/{copies} available</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <p className="text-xs text-slate-500">All report values are derived from the demonstration dataset, not live library activity.</p>
    </main>
  );
}
