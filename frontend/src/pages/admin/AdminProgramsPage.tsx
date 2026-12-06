
import { useMemo, useState, type FormEvent } from "react";
import { BookOpen, Plus, Search, X } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminPrograms,
  type AcademicProgram,
  type RecordStatus,
} from "@/features/admin/admin.data";

function statusTone(status: RecordStatus): "green" | "amber" | "red" {
  if (status === "Active") return "green";
  if (status === "Pending") return "amber";
  return "red";
}

export default function AdminProgramsPage() {
  const [programs, setPrograms] = useState(initialAdminPrograms);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    code: "",
    name: "",
    department: "",
    level: "Undergraduate" as AcademicProgram["level"],
    durationYears: "4",
  });

  const filteredPrograms = useMemo(() => {
    const term = search.toLowerCase().trim();

    return programs.filter((program) => {
      const matchesSearch =
        !term ||
        program.name.toLowerCase().includes(term) ||
        program.code.toLowerCase().includes(term) ||
        program.department.toLowerCase().includes(term);

      const matchesLevel =
        levelFilter === "All" || program.level === levelFilter;

      return matchesSearch && matchesLevel;
    });
  }, [programs, search, levelFilter]);

  function createProgram(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newProgram: AcademicProgram = {
      id: `PRG-${Date.now()}`,
      code: form.code.trim().toUpperCase(),
      name: form.name.trim(),
      department: form.department.trim(),
      level: form.level,
      durationYears: Number(form.durationYears),
      enrolledStudents: 0,
      status: "Pending",
    };

    setPrograms((current) => [newProgram, ...current]);
    setForm({
      code: "",
      name: "",
      department: "",
      level: "Undergraduate",
      durationYears: "4",
    });
    setShowForm(false);
  }

  function updateStatus(id: string, status: RecordStatus) {
    setPrograms((current) =>
      current.map((program) =>
        program.id === id ? { ...program, status } : program,
      ),
    );
  }

  const totalStudents = programs.reduce(
    (total, program) => total + program.enrolledStudents,
    0,
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            ACADEMIC MANAGEMENT
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Academic Programmes
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create, review and maintain academic programme records.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={17} />
          Create programme
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card padding="md">
          <p className="text-sm text-slate-500">Total programmes</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {programs.length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Active programmes</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {programs.filter((item) => item.status === "Active").length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Sample enrolments</p>
          <p className="mt-2 text-2xl font-bold text-blue-600">
            {totalStudents.toLocaleString()}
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
              placeholder="Search programme, code or department..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={levelFilter}
            onChange={(event) => setLevelFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All qualification levels</option>
            <option value="Certificate">Certificate</option>
            <option value="Diploma">Diploma</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
          </select>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {filteredPrograms.map((program) => (
            <article
              key={program.id}
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BookOpen size={21} />
                </div>
                <Badge tone={statusTone(program.status)}>
                  {program.status}
                </Badge>
              </div>

              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {program.code}
                </p>
                <h2 className="mt-2 font-bold leading-6 text-slate-900">
                  {program.name}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  {program.department}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs text-slate-400">Level</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {program.level}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Duration</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {program.durationYears} years
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Enrolment</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {program.enrolledStudents.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  Update programme status
                </span>
                <select
                  value={program.status}
                  onChange={(event) =>
                    updateStatus(
                      program.id,
                      event.target.value as RecordStatus,
                    )
                  }
                  aria-label={`Update status for ${program.name}`}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs outline-none focus:border-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </article>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="py-12 text-center">
            <BookOpen className="mx-auto text-slate-300" size={32} />
            <p className="mt-3 font-semibold text-slate-700">
              No programmes found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search or qualification level.
            </p>
          </div>
        )}
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Create academic programme
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add a programme record to the demo catalogue.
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

            <form onSubmit={createProgram} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Programme code
                </label>
                <input
                  required
                  value={form.code}
                  onChange={(event) =>
                    setForm({ ...form, code: event.target.value })
                  }
                  placeholder="e.g. BCS"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Programme name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter full programme name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Department
                </label>
                <input
                  required
                  value={form.department}
                  onChange={(event) =>
                    setForm({ ...form, department: event.target.value })
                  }
                  placeholder="Enter department"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Qualification level
                  </label>
                  <select
                    value={form.level}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        level: event.target.value as AcademicProgram["level"],
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Certificate</option>
                    <option>Diploma</option>
                    <option>Undergraduate</option>
                    <option>Postgraduate</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Duration in years
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="10"
                    value={form.durationYears}
                    onChange={(event) =>
                      setForm({ ...form, durationYears: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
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
                  Create programme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
