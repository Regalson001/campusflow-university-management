import { useState } from "react";
import type { AttendanceStatus } from "../attendance.types";
import { Check, Save } from "lucide-react";

interface StudentEntry {
  id: string;
  name: string;
  studentId: string;
  status: AttendanceStatus;
}

interface Props {
  onSave: (entries: StudentEntry[]) => void;
}

const initialStudents: StudentEntry[] = [
  {
    id: "ST-001",
    name: "Grace Akinyi",
    studentId: "CS/2026/002",
    status: "present",
  },
  {
    id: "ST-002",
    name: "Brian Mwangi",
    studentId: "CS/2026/003",
    status: "present",
  },
  {
    id: "ST-003",
    name: "Faith Chebet",
    studentId: "CS/2026/004",
    status: "late",
  },
  {
    id: "ST-004",
    name: "Kevin Kiptoo",
    studentId: "CS/2026/005",
    status: "present",
  },
  {
    id: "ST-005",
    name: "Mary Wambui",
    studentId: "CS/2026/006",
    status: "absent",
  },
];

export default function AttendanceMarkingForm({ onSave }: Props) {
  const [students, setStudents] = useState(initialStudents);
  const [saved, setSaved] = useState(false);

  const updateStatus = (id: string, status: AttendanceStatus) => {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, status } : student,
      ),
    );
    setSaved(false);
  };

  const markAllPresent = () => {
    setStudents((current) =>
      current.map((student) => ({ ...student, status: "present" })),
    );
    setSaved(false);
  };

  const handleSave = () => {
    onSave(students);
    setSaved(true);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h3 className="font-semibold text-slate-900">
            Student attendance register
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Review each student's attendance status.
          </p>
        </div>
        <button
          type="button"
          onClick={markAllPresent}
          className="rounded-xl border border-indigo-200 px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Mark all present
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {students.map((student) => (
          <div
            key={student.id}
            className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium text-slate-900">
                {student.name}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {student.studentId}
              </p>
            </div>

            <select
              value={student.status}
              onChange={(event) =>
                updateStatus(
                  student.id,
                  event.target.value as AttendanceStatus,
                )
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm sm:w-44"
            >
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="absent">Absent</option>
              <option value="excused">Excused</option>
            </select>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4">
        <p className="text-xs text-slate-500">
          {students.length} students in this demonstration register.
        </p>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? "Saved in demo session" : "Save attendance"}
        </button>
      </div>
    </div>
  );
}
