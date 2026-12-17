import { BookOpen, Bookmark, Clock, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import {
  libraryBooks,
  libraryLoans,
  reservations,
  digitalResources,
} from "../library.data";
import LibraryStatCard from "../components/LibraryStatCard";
import LoanTable from "../components/LoanTable";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

const STUDENT_ID = "student-001";

export default function LibraryDashboardPage() {
  const myLoans = libraryLoans.filter((loan) => loan.studentId === STUDENT_ID);
  const myReservations = reservations.filter((item) => item.studentId === STUDENT_ID);
  const overdue = myLoans.filter((loan) => loan.status === "overdue").length;

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        eyebrow="STUDENT SERVICES"
        title="Library dashboard"
        description="Discover resources, manage borrowing and access digital learning materials."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <LibraryStatCard label="Library books" value={libraryBooks.length} description="Sample catalogue titles" icon={<BookOpen />} />
        <LibraryStatCard label="My loans" value={myLoans.length} description="Current loan records" icon={<Clock />} />
        <LibraryStatCard label="Reservations" value={myReservations.length} description="Your sample reservations" icon={<Bookmark />} />
        <LibraryStatCard label="Overdue items" value={overdue} description="Requires attention" icon={<AlertCircle />} />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Link to="/student/library/catalogue" className="rounded-2xl bg-indigo-700 p-6 text-white transition hover:bg-indigo-800">
          <BookOpen size={28} />
          <h2 className="mt-4 text-xl font-bold">Explore library catalogue</h2>
          <p className="mt-2 text-sm text-indigo-100">Search books by title, author, category or ISBN.</p>
        </Link>
        <Link to="/student/library/digital-resources" className="rounded-2xl bg-slate-900 p-6 text-white transition hover:bg-slate-800">
          <Bookmark size={28} />
          <h2 className="mt-4 text-xl font-bold">Digital learning resources</h2>
          <p className="mt-2 text-sm text-slate-300">{digitalResources.length} sample digital resource listings.</p>
        </Link>
      </section>

      <section className="space-y-3">
        <h2 className="font-bold text-slate-900">My recent borrowing activity</h2>
        <LoanTable loans={myLoans} />
      </section>
    </main>
  );
}
