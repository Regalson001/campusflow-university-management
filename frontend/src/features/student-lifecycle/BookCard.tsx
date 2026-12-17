import { Link } from "react-router-dom";
import type { LibraryBook } from "../library.types";
import BookAvailabilityBadge from "./BookAvailabilityBadge";

export default function BookCard({ book }: { book: LibraryBook }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className={`flex h-44 items-center justify-center ${book.coverColor} p-6`}>
        <div className="max-w-[190px] rounded-lg border border-white/30 bg-black/10 p-5 text-center text-white">
          <p className="text-xs uppercase tracking-widest opacity-75">CampusFlow Library</p>
          <h3 className="mt-3 text-lg font-bold">{book.title}</h3>
          <p className="mt-3 text-xs opacity-80">{book.author}</p>
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {book.category}
          </p>
          <h3 className="mt-1 font-bold text-slate-900">{book.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{book.author}</p>
        </div>

        <BookAvailabilityBadge availableCopies={book.availableCopies} />

        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs text-slate-500">{book.shelfLocation}</span>
          <Link
            to={`/student/library/books/${book.id}`}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
