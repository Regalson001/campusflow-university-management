import { useState } from "react";
import { reservations as initialReservations } from "../library.data";
import type { BookReservation } from "../library.types";
import ReservationCard from "../components/ReservationCard";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function MyReservationsPage() {
  const [items, setItems] = useState<BookReservation[]>(
    initialReservations.filter((item) => item.studentId === "student-001"),
  );

  function cancel(id: string) {
    setItems((current) =>
      current.map((item) => item.id === id ? { ...item, status: "cancelled" } : item),
    );
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="My reservations"
        description="Track books you have reserved for future collection."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <ReservationCard key={item.id} reservation={item} onCancel={cancel} />
        ))}
      </div>
      {!items.length && <p className="text-sm text-slate-500">You have no reservations.</p>}
    </main>
  );
}
