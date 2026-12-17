import type { BookStatus } from "../library.types";

export default function BookAvailabilityBadge({
  availableCopies,
}: {
  availableCopies: number;
}) {
  const available = availableCopies > 0;

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        available
          ? "bg-emerald-50 text-emerald-700"
          : "bg-rose-50 text-rose-700"
      }`}
    >
      {available ? `${availableCopies} available` : "Currently unavailable"}
    </span>
  );
}
