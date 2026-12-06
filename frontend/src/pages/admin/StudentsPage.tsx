
import { useMemo, useState, type FormEvent } from "react";
import {
  Download,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminStudents,
  type AdminStudent,
  type RecordStatus,
} from "@/features/admin/admin.data";

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

function statusTone(status: RecordStatus): "green" | "amber" | "red" {
  if (status === "Active") return "green";
  if (status === "Pending") return "amber";
  return "red";
}

export default function AdminStudentsPage() {
  const [students, setStudents] = useState(initialAdminStudents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    programme: "",
    year: "1",
  });

  const filteredStudents = useMemo(() => {
    const term = search.toLowerCase().trim();

    return students.filter((student) => {
      const matchesSearch =
        !term ||
        student.name.toLowerCase().includes(term) ||
        student.admissionNo.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student.programme.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  function handleCreateStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextNumber = students.length + 1;
    const newStudent: AdminStudent = {
      id: `STU-${String(Date.now())}`,
      admissionNo: `CF/2026/${String(nextNumber).padStart(3, "0")}`,
      name: form.name.trim(),
      email: form.email.trim(),
      programme: form.programme.trim(),
      year: Number(form.year),
      status: "Pending",
    };

    setStudents((current) => [newStudent, ...current]);
    setForm({ name: "", email: "", programme: "", year: "1" });
    setShowForm(false);
  }

  function updateStatus(id: string, status: RecordStatus) {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, status } : student,
      ),
    );
  }

  function exportStudents() {
    downloadCsv("campusflow-students.csv", [
      ["Admission Number", "Name", "Email", "Programme", "Year", "Status"],
      ...filteredStudents.map((student) => [
        student.admissionNo,
        student.name,
        student.email,
        student.programme,
        String(student.year),
        student.status,
      ]),
    ]);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            ADMINISTRATION
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Student Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage student profiles, admission records and enrolment status.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportStudents}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={17} />
            Add student
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card padding="md">
          <p className="text-sm text-slate-500">Total records</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {students.length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Active students</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {students.filter((student) => student.status === "Active").length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Pending approval</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {students.filter((student) => student.status === "Pending").length}
          </p>
        </Card>
      </section>

      <Card padding="lg">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, admission number, email or programme..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-3 py-4 font-semibold">Student</th>
                <th className="px-3 py-4 font-semibold">Admission no.</th>
                <th className="px-3 py-4 font-semibold">Programme</th>
                <th className="px-3 py-4 font-semibold">Year</th>
                <th className="px-3 py-4 font-semibold">Status</th>
                <th className="px-3 py-4 font-semibold">Update status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-3 py-4">
                    <p className="font-semibold text-slate-800">
                      {student.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {student.email}
                    </p>
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {student.admissionNo}
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {student.programme}
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    Year {student.year}
                  </td>
                  <td className="px-3 py-4">
                    <Badge tone={statusTone(student.status)}>
                      {student.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-4">
                    <select
                      value={student.status}
                      onChange={(event) =>
                        updateStatus(
                          student.id,
                          event.target.value as RecordStatus,
                        )
                      }
                      aria-label={`Update status for ${student.name}`}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs outline-none focus:border-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="py-12 text-center">
              <Users className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 font-semibold text-slate-700">
                No students found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search term or status filter.
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
          Showing {filteredStudents.length} of {students.length} student records
        </div>
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Add student
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Create a student record in this demo session.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateStudent} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  placeholder="student@example.com"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Programme
                </label>
                <input
                  required
                  value={form.programme}
                  onChange={(event) =>
                    setForm({ ...form, programme: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  placeholder="Enter academic programme"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Year of study
                </label>
                <select
                  value={form.year}
                  onChange={(event) =>
                    setForm({ ...form, year: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {[1, 2, 3, 4, 5, 6].map((year) => (
                    <option key={year} value={year}>
                      Year {year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Create student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
