
import { useMemo, useState, type FormEvent } from "react";
import {
  BookOpen,
  Plus,
  Search,
  X,
  Download,
  GraduationCap,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminCourses,
  type AdminCourse,
  type CourseStatus,
} from "@/features/admin/courses.data";

function statusTone(status: CourseStatus): "green" | "amber" | "red" {
  if (status === "Active") return "green";
  if (status === "Pending") return "amber";
  return "red";
}

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState(initialAdminCourses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    code: "",
    title: "",
    department: "",
    programme: "",
    lecturer: "",
    semester: "Semester 1",
    credits: "3",
  });

  const filteredCourses = useMemo(() => {
    const term = search.toLowerCase().trim();

    return courses.filter((course) => {
      const matchesSearch =
        !term ||
        course.code.toLowerCase().includes(term) ||
        course.title.toLowerCase().includes(term) ||
        course.department.toLowerCase().includes(term) ||
        course.programme.toLowerCase().includes(term) ||
        course.lecturer.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || course.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [courses, search, statusFilter]);

  function createCourse(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newCourse: AdminCourse = {
      id: `CRS-${Date.now()}`,
      code: form.code.trim().toUpperCase(),
      title: form.title.trim(),
      department: form.department.trim(),
      programme: form.programme.trim(),
      lecturer: form.lecturer.trim(),
      semester: form.semester,
      credits: Number(form.credits),
      status: "Pending",
    };

    setCourses((current) => [newCourse, ...current]);

    setForm({
      code: "",
      title: "",
      department: "",
      programme: "",
      lecturer: "",
      semester: "Semester 1",
      credits: "3",
    });

    setShowForm(false);
  }

  function updateCourseStatus(id: string, status: CourseStatus) {
    setCourses((current) =>
      current.map((course) =>
        course.id === id ? { ...course, status } : course,
      ),
    );
  }

  function exportCourses() {
    const rows = [
      [
        "Course Code",
        "Course Title",
        "Department",
        "Programme",
        "Lecturer",
        "Semester",
        "Credits",
        "Status",
      ],
      ...filteredCourses.map((course) => [
        course.code,
        course.title,
        course.department,
        course.programme,
        course.lecturer,
        course.semester,
        String(course.credits),
        course.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "campusflow-course-catalogue.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            ACADEMIC MANAGEMENT
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Course Catalogue
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage course units, academic departments, credit values and
            teaching assignments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportCourses}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download size={17} />
            Export
          </button>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={17} />
            Add course
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card padding="md">
          <p className="text-sm text-slate-500">Total courses</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {courses.length}
          </p>
        </Card>

        <Card padding="md">
          <p className="text-sm text-slate-500">Active courses</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {courses.filter((course) => course.status === "Active").length}
          </p>
        </Card>

        <Card padding="md">
          <p className="text-sm text-slate-500">Pending review</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {courses.filter((course) => course.status === "Pending").length}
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
              placeholder="Search course code, title, lecturer or programme..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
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
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-3 py-4 font-semibold">Course</th>
                <th className="px-3 py-4 font-semibold">Department</th>
                <th className="px-3 py-4 font-semibold">Programme</th>
                <th className="px-3 py-4 font-semibold">Lecturer</th>
                <th className="px-3 py-4 font-semibold">Credits</th>
                <th className="px-3 py-4 font-semibold">Status</th>
                <th className="px-3 py-4 font-semibold">Update</th>
              </tr>
            </thead>

            <tbody>
              {filteredCourses.map((course) => (
                <tr
                  key={course.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-3 py-4">
                    <p className="font-bold text-blue-700">{course.code}</p>
                    <p className="mt-1 text-xs text-slate-600">
                      {course.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {course.semester}
                    </p>
                  </td>

                  <td className="px-3 py-4 text-slate-600">
                    {course.department}
                  </td>

                  <td className="px-3 py-4 text-slate-600">
                    {course.programme}
                  </td>

                  <td className="px-3 py-4 text-slate-600">
                    {course.lecturer}
                  </td>

                  <td className="px-3 py-4 font-semibold text-slate-700">
                    {course.credits}
                  </td>

                  <td className="px-3 py-4">
                    <Badge tone={statusTone(course.status)}>
                      {course.status}
                    </Badge>
                  </td>

                  <td className="px-3 py-4">
                    <select
                      value={course.status}
                      onChange={(event) =>
                        updateCourseStatus(
                          course.id,
                          event.target.value as CourseStatus,
                        )
                      }
                      aria-label={`Update status for ${course.code}`}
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

          {filteredCourses.length === 0 && (
            <div className="py-12 text-center">
              <BookOpen className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 font-semibold text-slate-700">
                No courses found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Adjust your search or status filter.
              </p>
            </div>
          )}
        </div>
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Add course
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Create a new course catalogue entry.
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

            <form onSubmit={createCourse} className="mt-6 space-y-4">
              {[
                { label: "Course code", key: "code", placeholder: "CSC301" },
                {
                  label: "Course title",
                  key: "title",
                  placeholder: "Advanced Software Engineering",
                },
                {
                  label: "Department",
                  key: "department",
                  placeholder: "Computing and Informatics",
                },
                {
                  label: "Programme",
                  key: "programme",
                  placeholder: "BSc Computer Science",
                },
                {
                  label: "Assigned lecturer",
                  key: "lecturer",
                  placeholder: "Lecturer name",
                },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>
                  <input
                    required
                    value={form[field.key as keyof typeof form]}
                    onChange={(event) =>
                      setForm({ ...form, [field.key]: event.target.value })
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              ))}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Semester
                  </label>
                  <select
                    value={form.semester}
                    onChange={(event) =>
                      setForm({ ...form, semester: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"
                  >
                    <option>Semester 1</option>
                    <option>Semester 2</option>
                    <option>Semester 3</option>
                    <option>Summer Semester</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Credit units
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="20"
                    value={form.credits}
                    onChange={(event) =>
                      setForm({ ...form, credits: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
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
                  Save course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
