import { useState } from "react";
import { programmes, students } from "../student-lifecycle.data";
import ProgrammeCard from "../components/ProgrammeCard";

export default function ProgrammeAllocationPage() {
  const [selectedProgramme, setSelectedProgramme] = useState("");

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Programme allocation</h1>
        <p className="mt-1 text-sm text-slate-500">Review programme capacity and sample student allocations.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {programmes.map((programme) => (
          <ProgrammeCard
            key={programme.id}
            programme={programme}
            onAllocate={(item) => setSelectedProgramme(item.id)}
          />
        ))}
      </div>

      {selectedProgramme && (
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
          <h2 className="font-bold text-indigo-900">
            Selected: {programmes.find((item) => item.id === selectedProgramme)?.name}
          </h2>
          <p className="mt-1 text-sm text-indigo-800">
            The following sample students are currently associated with this programme.
          </p>
          <ul className="mt-3 space-y-2">
            {students.filter((student) => student.programmeId === selectedProgramme).map((student) => (
              <li key={student.id} className="text-sm text-indigo-900">
                {student.admissionNumber} — {student.firstName} {student.lastName}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
