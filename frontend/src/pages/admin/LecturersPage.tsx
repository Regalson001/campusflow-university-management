
import { useMemo, useState, type FormEvent } from "react";
import {
  Download,
  Plus,
  Search,
  UserCheck,
  X,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminLecturers,
  type AdminLecturer,
  type RecordStatus,
} from "@/features/admin/admin.data";

function exportCsv(rows: string[][]) {
  const csv = rows
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "campusflow-lecturers.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function toneForStatus(status: RecordStatus): "green" | "amber" | "red" {
  if (status === "Active") return "green";
  if (status === "Pending") return "amber";
  return "red";
}

export default function AdminLecturersPage() {
  const [lecturers, setLecturers] = useState(initialAdminLecturers);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    title: "Lecturer",
  });

  const departments = Array.from(
    new Set(lecturers.map((lecturer) => lecturer.department)),
  );

  const filteredLecturers = useMemo(() => {
    const term = search.toLowerCase().trim();

    return lecturers.filter((lecturer) => {
      const matchesSearch =
        !term ||
        lecturer.name.toLowerCase().includes(term) ||
        lecturer.staffNo.toLowerCase().includes(term) ||
        lecturer.email.toLowerCase().includes(term);

      const matchesDepartment =
        departmentFilter === "All" ||
        lecturer.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [lecturers, search, departmentFilter]);

  function addLecturer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const lecturer: AdminLecturer = {
      id: `LEC-${Date.now()}`,
      staffNo: `CF/STAFF/${String(lecturers.length + 1).padStart(3, "0")}`,
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
      title: form.title,
      status: "Pending",
    };

    setLecturers((current) => [lecturer, ...current]);
    setForm({
      name: "",
      email: "",
      department: "",
      title: "Lecturer",
    });
    setShowForm(false);
  }

  function updateStatus(id: string, status: RecordStatus) {
    setLecturers((current) =>
      current.map((lecturer) =>
        lecturer.id === id ? { ...lecturer, status } : lecturer,
      ),
    );
  }

  function handleExport() {
    exportCsv([
      ["Staff Number", "Name", "Email", "Department", "Title", "Status"],
      ...filteredLecturers.map((lecturer) => [
        lecturer.staffNo,
        lecturer.name,
        lecturer.email,
        lecturer.department,
        lecturer.title,
        lecturer.status,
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
            Lecturer Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Maintain academic staff profiles, departments and account status.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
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
            Add lecturer
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card padding="md">
          <p className="text-sm text-slate-500">Total lecturers</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {lecturers.length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Active accounts</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {lecturers.filter((item) => item.status === "Active").length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Departments represented</p>
          <p className="mt-2 text-2xl font-bold text-blue-600">
            {departments.length}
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
              placeholder="Search lecturer name, staff number or email..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-3 py-4 font-semibold">Lecturer</th>
                <th className="px-3 py-4 font-semibold">Staff number</th>
                <th className="px-3 py-4 font-semibold">Department</th>
                <th className="px-3 py-4 font-semibold">Position</th>
                <th className="px-3 py-4 font-semibold">Status</th>
                <th className="px-3 py-4 font-semibold">Update status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLecturers.map((lecturer) => (
                <tr
                  key={lecturer.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-3 py-4">
                    <p className="font-semibold text-slate-800">
                      {lecturer.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {lecturer.email}
                    </p>
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {lecturer.staffNo}
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {lecturer.department}
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {lecturer.title}
                  </td>
                  <td className="px-3 py-4">
                    <Badge tone={toneForStatus(lecturer.status)}>
                      {lecturer.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-4">
                    <select
                      value={lecturer.status}
                      onChange={(event) =>
                        updateStatus(
                          lecturer.id,
                          event.target.value as RecordStatus,
                        )
                      }
                      aria-label={`Update status for ${lecturer.name}`}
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

          {filteredLecturers.length === 0 && (
            <div className="py-12 text-center">
              <UserCheck className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 font-semibold text-slate-700">
                No lecturers found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Change your search or department filter.
              </p>
            </div>
          )}
        </div>
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Add lecturer
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Create an academic staff record.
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

            <form onSubmit={addLecturer} className="mt-6 space-y-4">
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
                  placeholder="Enter lecturer name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="lecturer@example.com"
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

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Academic position
                </label>
                <select
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option>Lecturer</option>
                  <option>Senior Lecturer</option>
                  <option>Assistant Lecturer</option>
                  <option>Professor</option>
                  <option>Head of Department</option>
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
                  Create lecturer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
