
import { useMemo, useState, type FormEvent } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminTimetable,
  type AdminTimetableEntry,
  type TimetableStatus,
} from "@/features/admin/timetable.data";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const emptyForm = {
  courseCode: "",
  courseTitle: "",
  lecturer: "",
  day: "Monday",
  startTime: "08:00",
  endTime: "10:00",
  room: "",
  programme: "",
};

function statusTone(status: TimetableStatus): "green" | "amber" | "red" {
  if (status === "Scheduled") return "green";
  if (status === "Pending") return "amber";
  return "red";
}

export default function AdminTimetablesPage() {
  const [entries, setEntries] = useState(initialAdminTimetable);
  const [search, setSearch] = useState("");
  const [dayFilter, setDayFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredEntries = useMemo(() => {
    const term = search.toLowerCase().trim();

    return entries.filter((entry) => {
      const matchesSearch =
        !term ||
        entry.courseCode.toLowerCase().includes(term) ||
        entry.courseTitle.toLowerCase().includes(term) ||
        entry.lecturer.toLowerCase().includes(term) ||
        entry.room.toLowerCase().includes(term);

      const matchesDay = dayFilter === "All" || entry.day === dayFilter;

      return matchesSearch && matchesDay;
    });
  }, [entries, search, dayFilter]);

  function createSchedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (form.startTime >= form.endTime) {
      setError("The end time must be later than the start time.");
      return;
    }

    const hasConflict = entries.some(
      (entry) =>
        entry.day === form.day &&
        entry.status !== "Cancelled" &&
        (
          entry.room.trim().toLowerCase() === form.room.trim().toLowerCase() ||
          entry.lecturer.trim().toLowerCase() ===
            form.lecturer.trim().toLowerCase()
        ) &&
        form.startTime < entry.endTime &&
        form.endTime > entry.startTime,
    );

    if (hasConflict) {
      setError(
        "This room or lecturer already has a schedule during that time.",
      );
      return;
    }

    const newEntry: AdminTimetableEntry = {
      ...form,
      id: `TT-${Date.now()}`,
      status: "Scheduled",
    };

    setEntries((current) => [newEntry, ...current]);
    setForm(emptyForm);
    setShowForm(false);
  }

  function updateStatus(id: string, status: TimetableStatus) {
    setEntries((current) =>
      current.map((entry) =>
        entry.id === id ? { ...entry, status } : entry,
      ),
    );
  }

  function deleteEntry(id: string) {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            ACADEMIC OPERATIONS
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Timetable Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Schedule lectures, allocate teaching rooms and manage academic
            sessions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setError("");
            setShowForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={17} />
          Create schedule
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card padding="md">
          <p className="text-sm text-slate-500">Total sessions</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {entries.length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Scheduled</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {entries.filter((entry) => entry.status === "Scheduled").length}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Pending review</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {entries.filter((entry) => entry.status === "Pending").length}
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
              placeholder="Search course, lecturer or room..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={dayFilter}
            onChange={(event) => setDayFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
          >
            <option value="All">All days</option>
            {weekdays.map((day) => (
              <option key={day}>{day}</option>
            ))}
          </select>
        </div>

        <div className="mt-6 space-y-3">
          {filteredEntries
            .slice()
            .sort(
              (a, b) =>
                weekdays.indexOf(a.day) - weekdays.indexOf(b.day) ||
                a.startTime.localeCompare(b.startTime),
            )
            .map((entry) => (
              <article
                key={entry.id}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-200"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="flex min-w-0 gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <CalendarDays size={22} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-blue-700">
                          {entry.courseCode}
                        </span>
                        <Badge tone={statusTone(entry.status)}>
                          {entry.status}
                        </Badge>
                      </div>
                      <h2 className="mt-1 font-semibold text-slate-900">
                        {entry.courseTitle}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        {entry.programme} · {entry.lecturer}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={14} />
                      {entry.day}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 size={14} />
                      {entry.startTime}–{entry.endTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} />
                      {entry.room}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={entry.status}
                      onChange={(event) =>
                        updateStatus(
                          entry.id,
                          event.target.value as TimetableStatus,
                        )
                      }
                      aria-label={`Update status for ${entry.courseCode}`}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs"
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      aria-label={`Delete ${entry.courseCode} schedule`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}

          {filteredEntries.length === 0 && (
            <div className="py-12 text-center">
              <CalendarDays className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 font-semibold text-slate-700">
                No timetable entries found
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
                  Create timetable entry
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the academic session details.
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

            <form onSubmit={createSchedule} className="mt-6 space-y-4">
              {error && (
                <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              {[
                ["courseCode", "Course code", "CSC301"],
                ["courseTitle", "Course title", "Software Engineering"],
                ["lecturer", "Lecturer", "Lecturer name"],
                ["programme", "Programme", "BSc Computer Science"],
                ["room", "Room or venue", "Lecture Hall A"],
              ].map(([key, label, placeholder]) => (
                <div key={key}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {label}
                  </label>
                  <input
                    required
                    value={form[key as keyof typeof form]}
                    onChange={(event) =>
                      setForm({ ...form, [key]: event.target.value })
                    }
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              ))}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Day
                </label>
                <select
                  value={form.day}
                  onChange={(event) =>
                    setForm({ ...form, day: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                  {weekdays.map((day) => (
                    <option key={day}>{day}</option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Start time
                  </label>
                  <input
                    required
                    type="time"
                    value={form.startTime}
                    onChange={(event) =>
                      setForm({ ...form, startTime: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    End time
                  </label>
                  <input
                    required
                    type="time"
                    value={form.endTime}
                    onChange={(event) =>
                      setForm({ ...form, endTime: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
