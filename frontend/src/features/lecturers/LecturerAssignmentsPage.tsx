
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  ClipboardList,
  CalendarDays,
  Users,
  Trash2,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  initialAssignments,
  type Assignment,
  type AssignmentStatus,
} from "@/features/lecturer/assignments.data";
import { lecturerCourses } from "@/features/lecturer/lecturer.data";

const statusTone: Record<
  AssignmentStatus,
  "blue" | "green" | "amber"
> = {
  Draft: "amber",
  Published: "green",
  Closed: "blue",
};

const emptyForm = {
  courseCode: lecturerCourses[0]?.code ?? "",
  title: "",
  description: "",
  dueDate: "",
  totalMarks: "100",
};

export default function LecturerAssignmentsPage() {
  const [assignments, setAssignments] =
    useState<Assignment[]>(initialAssignments);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return assignments.filter((assignment) => {
      const matchesSearch = [
        assignment.title,
        assignment.courseCode,
        assignment.description,
      ].some((value) => value.toLowerCase().includes(query));

      const matchesFilter =
        filter === "All" || assignment.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [assignments, search, filter]);

  const createAssignment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const marks = Number(form.totalMarks);

    if (!form.title.trim() || !form.description.trim() || !form.dueDate) {
      setError("Complete all required fields before creating the assignment.");
      return;
    }

    if (!Number.isFinite(marks) || marks <= 0) {
      setError("Total marks must be a positive number.");
      return;
    }

    const newAssignment: Assignment = {
      id: `asg-${Date.now()}`,
      courseCode: form.courseCode,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate,
      totalMarks: marks,
      status: "Draft",
      submissions: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setAssignments((current) => [newAssignment, ...current]);
    setForm(emptyForm);
    setShowForm(false);
  };

  const updateStatus = (id: string, status: AssignmentStatus) => {
    setAssignments((current) =>
      current.map((assignment) =>
        assignment.id === id ? { ...assignment, status } : assignment,
      ),
    );
  };

  const deleteAssignment = (id: string) => {
    if (!window.confirm("Delete this assignment from the demo workspace?")) {
      return;
    }

    setAssignments((current) =>
      current.filter((assignment) => assignment.id !== id),
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-700">Assessment centre</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Assignments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create coursework, manage deadlines and monitor submissions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={17} /> Create assignment
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <ClipboardList className="text-blue-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Total assignments</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {assignments.length}
          </p>
        </Card>
        <Card className="p-5">
          <Users className="text-emerald-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Recorded submissions</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {assignments.reduce((sum, item) => sum + item.submissions, 0)}
          </p>
        </Card>
        <Card className="p-5">
          <CalendarDays className="text-amber-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Draft assignments</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {assignments.filter((item) => item.status === "Draft").length}
          </p>
        </Card>
      </div>

      <Card className="p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_200px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search assignments..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option>All</option>
            <option>Draft</option>
            <option>Published</option>
            <option>Closed</option>
          </select>
        </div>
      </Card>

      <div className="space-y-4">
        {filtered.map((assignment) => (
          <Card key={assignment.id} className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="blue">{assignment.courseCode}</Badge>
                  <Badge tone={statusTone[assignment.status]}>
                    {assignment.status}
                  </Badge>
                </div>
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  {assignment.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                  {assignment.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                  <span>Due: {assignment.dueDate}</span>
                  <span>{assignment.totalMarks} marks</span>
                  <span>{assignment.submissions} submissions</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={assignment.status}
                  onChange={(event) =>
                    updateStatus(
                      assignment.id,
                      event.target.value as AssignmentStatus,
                    )
                  }
                  aria-label={`Status for ${assignment.title}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
                >
                  <option>Draft</option>
                  <option>Published</option>
                  <option>Closed</option>
                </select>
                <button
                  type="button"
                  onClick={() => deleteAssignment(assignment.id)}
                  aria-label={`Delete ${assignment.title}`}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </Card>
        ))}

        {filtered.length === 0 && (
          <Card className="p-10 text-center">
            <ClipboardList className="mx-auto text-slate-400" size={30} />
            <p className="mt-3 font-semibold text-slate-800">
              No assignments found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search or create a new assignment.
            </p>
          </Card>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Create assignment
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  New assignments are saved as drafts in this demo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close assignment form"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={createAssignment} className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Course
                </span>
                <select
                  value={form.courseCode}
                  onChange={(event) =>
                    setForm({ ...form, courseCode: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                >
                  {lecturerCourses.map((course) => (
                    <option key={course.id} value={course.code}>
                      {course.code} — {course.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Assignment title
                </span>
                <input
                  required
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="Enter assignment title"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Instructions
                </span>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Describe the assignment requirements..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Due date
                  </span>
                  <input
                    required
                    type="date"
                    value={form.dueDate}
                    onChange={(event) =>
                      setForm({ ...form, dueDate: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Total marks
                  </span>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.totalMarks}
                    onChange={(event) =>
                      setForm({ ...form, totalMarks: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                  />
                </label>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Save assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
