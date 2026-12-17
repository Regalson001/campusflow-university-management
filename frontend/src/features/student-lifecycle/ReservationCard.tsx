import type { BookReservation } from "../library.types";
import { libraryBooks } from "../library.data";
import { formatLibraryDate, getReservationLabel } from "../library.utils";

export default function ReservationCard({
  reservation,
  onCancel,
}: {
  reservation: BookReservation;
  onCancel?: (id: string) => void;
}) {
  const book = libraryBooks.find((item) => item.id === reservation.bookId);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900">{book?.title ?? "Unknown book"}</h3>
          <p className="mt-1 text-sm text-slate-500">{book?.author}</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {getReservationLabel(reservation.status)}
        </span>
      </div>
      <div className="mt-4 space-y-1 text-xs text-slate-500">
        <p>Reserved: {formatLibraryDate(reservation.reservedAt)}</p>
        <p>Expires: {formatLibraryDate(reservation.expiresAt)}</p>
      </div>
      {reservation.status === "pending" && onCancel && (
        <button
          onClick={() => onCancel(reservation.id)}
          className="mt-4 rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
        >
          Cancel reservation
        </button>
      )}
    </article>
  );
}
