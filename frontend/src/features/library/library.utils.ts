import type {
  LibraryBook,
  LibraryLoan,
  ReservationStatus,
} from "./library.types";

export function formatLibraryDate(value: string): string {
  return new Intl.DateTimeFormat("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export function getBookById(
  bookId: string,
  books: LibraryBook[],
): LibraryBook | undefined {
  return books.find((book) => book.id === bookId);
}

export function getLoanStatus(loan: LibraryLoan): LibraryLoan["status"] {
  if (loan.returnedAt) return "returned";

  const dueDate = new Date(`${loan.dueAt}T23:59:59`);
  return dueDate.getTime() < Date.now() ? "overdue" : "active";
}

export function calculateFine(
  dueDate: string,
  dailyRate = 20,
): number {
  const due = new Date(`${dueDate}T23:59:59`);
  const now = new Date();

  const overdueDays = Math.max(
    0,
    Math.ceil((now.getTime() - due.getTime()) / 86_400_000),
  );

  return overdueDays * dailyRate;
}

export function filterBooks(
  books: LibraryBook[],
  search: string,
  category: string,
  availability: string,
): LibraryBook[] {
  const term = search.trim().toLowerCase();

  return books.filter((book) => {
    const matchesSearch =
      !term ||
      `${book.title} ${book.author} ${book.isbn} ${book.tags.join(" ")}`
        .toLowerCase()
        .includes(term);

    const matchesCategory =
      category === "All categories" || book.category === category;

    const matchesAvailability =
      availability === "all" ||
      (availability === "available" && book.availableCopies > 0) ||
      (availability === "unavailable" && book.availableCopies === 0);

    return matchesSearch && matchesCategory && matchesAvailability;
  });
}

export function getReservationLabel(status: ReservationStatus): string {
  const labels: Record<ReservationStatus, string> = {
    pending: "Pending",
    ready: "Ready for collection",
    cancelled: "Cancelled",
    fulfilled: "Fulfilled",
  };

  return labels[status];
}

export function exportLibraryCsv(
  filename: string,
  rows: Array<Record<string, string | number>>,
): void {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]);
  const quote = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const content = [
    headers.map(quote).join(","),
    ...rows.map((row) =>
      headers.map((header) => quote(row[header] ?? "")).join(","),
    ),
  ].join("\n");

  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
