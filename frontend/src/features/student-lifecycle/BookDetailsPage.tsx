import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, MapPin } from "lucide-react";
import { libraryBooks } from "../library.data";
import BookAvailabilityBadge from "../components/BookAvailabilityBadge";

export default function BookDetailsPage() {
  const { bookId } = useParams();
  const book = libraryBooks.find((item) => item.id === bookId);

  if (!book) {
    return (
      <main className="p-8">
        <h1 className="text-xl font-bold">Book not found</h1>
        <Link to="/student/library/catalogue" className="mt-3 inline-block text-indigo-600">Back to catalogue</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-8">
      <Link to="/student/library/catalogue" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
        <ArrowLeft size={16} /> Back to catalogue
      </Link>

      <section className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[260px_1fr] md:p-8">
        <div className={`flex min-h-72 items-center justify-center rounded-2xl ${book.coverColor} p-6 text-white`}>
          <div className="text-center">
            <BookOpen className="mx-auto" size={36} />
            <h2 className="mt-5 text-xl font-bold">{book.title}</h2>
            <p className="mt-3 text-sm opacity-80">{book.author}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">{book.category}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">{book.title}</h1>
          <p className="mt-2 text-slate-500">By {book.author}</p>
          <div className="mt-5"><BookAvailabilityBadge availableCopies={book.availableCopies} /></div>
          <p className="mt-6 leading-7 text-slate-600">{book.description}</p>

          <dl className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div><dt className="text-xs text-slate-500">ISBN</dt><dd className="mt-1 text-sm font-semibold">{book.isbn}</dd></div>
            <div><dt className="text-xs text-slate-500">Publisher</dt><dd className="mt-1 text-sm font-semibold">{book.publisher}</dd></div>
            <div><dt className="text-xs text-slate-500">Published</dt><dd className="mt-1 text-sm font-semibold">{book.publishedYear}</dd></div>
            <div><dt className="text-xs text-slate-500">Copies</dt><dd className="mt-1 text-sm font-semibold">{book.availableCopies}/{book.totalCopies} available</dd></div>
          </dl>

          <p className="mt-5 flex items-center gap-2 text-sm text-slate-600"><MapPin size={16} /> Shelf: {book.shelfLocation}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {book.tags.map((tag) => <span key={tag} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-600">{tag}</span>)}
          </div>

          <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            Borrowing and reservation actions will be connected to the library circulation API in the backend.
          </p>
        </div>
      </section>
    </main>
  );
}
