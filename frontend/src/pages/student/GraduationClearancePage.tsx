import { useState } from "react";
import { clearanceItems as initialItems } from "../student-lifecycle.data";
import type { ClearanceItem } from "../student-lifecycle.types";
import ClearanceChecklist from "../components/ClearanceChecklist";

export default function GraduationClearancePage() {
  const [items, setItems] = useState(initialItems);

  function updateStatus(id: string, status: ClearanceItem["status"]) {
    setItems((current) =>
      current.map((item) => item.id === id ? { ...item, status } : item),
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Graduation clearance</h1>
        <p className="mt-1 text-sm text-slate-500">Review outstanding clearance requirements before graduation.</p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-xs text-slate-500">Sample candidate</p>
        <h2 className="mt-1 font-bold text-slate-900">Lydia Chebet — EN/2022/012</h2>
      </section>
      <ClearanceChecklist items={items} onStatusChange={updateStatus} />
    </main>
  );
}
