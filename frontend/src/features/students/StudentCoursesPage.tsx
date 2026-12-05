
import { useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Search,
  Users,
  X,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { studentCourses, type StudentCourse } from "@/features/student/student.data";

type CourseFilter = "All" | "In progress" | "Completed" | "Upcoming";

const filters: CourseFilter[] = [
  "All",
  "In progress",
  "Completed",
  "Upcoming",
];

const statusTone = {
  "In progress": "blue",
  Completed: "green",
  Upcoming: "amber",
} as const;

export default function StudentCoursesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<CourseFilter>("All");
  const [selectedCourse, setSelectedCourse] = useState<StudentCourse | null>(
    null,
  );

  const filteredCourses = useMemo(() => {
    const query = search.toLowerCase().trim();

    return studentCourses.filter((course) => {
      const matchesFilter = filter === "All" || course.status === filter;
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.lecturer.toLowerCase().includes(query) ||
        course.department.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [search, filter]);

  return (
    <div className="space-y-7">
      <div>
        <Badge tone="blue">Academic workspace</Badge>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          My courses
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Explore your registered courses, course progress and learning details.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">All courses</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {studentCourses.length}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">In progress</p>
          <p className="mt-2 text-2xl font-extrabold text-indigo-600">
            {studentCourses.filter((course) => course.status === "In progress").length}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Completed</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-600">
            {studentCourses.filter((course) => course.status === "Completed").length}
          </p>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:max-w-sm">
            <Input
              aria-label="Search courses"
              placeholder="Search course, code or lecturer..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={[
                  "rounded-lg px-3 py-2 text-xs font-semibold transition",
                  filter === item
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                ].join(" ")}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {filteredCourses.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <Card key={course.id} hover className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <BookOpen className="h-5 w-5" />
                </span>
                <Badge tone={statusTone[course.status]}>
                  {course.status}
                </Badge>
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                {course.code}
              </p>
              <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900">
                {course.title}
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                {course.department}
              </p>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Users className="h-4 w-4 text-slate-400" />
                  {course.lecturer}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays className="h-4 w-4 text-slate-400" />
                  {course.nextClass}
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-slate-500">
                    Course progress
                  </span>
                  <span className="font-bold text-slate-800">
                    {course.progress}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(course)}
                className="mt-6 w-full rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                View course details
              </button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="py-12 text-center">
          <Search className="mx-auto h-9 w-9 text-slate-300" />
          <h2 className="mt-4 font-bold text-slate-800">No courses found</h2>
          <p className="mt-2 text-sm text-slate-500">
            Try another search term or select a different course status.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            className="mt-4 text-sm font-bold text-indigo-600"
          >
            Clear filters
          </button>
        </Card>
      )}

      <Modal
        open={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse?.title ?? "Course details"}
        description={selectedCourse?.code}
      >
        {selectedCourse && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Course status</span>
              <Badge tone={statusTone[selectedCourse.status]}>
                {selectedCourse.status}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Credit units</p>
                <p className="mt-1 font-bold text-slate-900">
                  {selectedCourse.credits}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Progress</p>
                <p className="mt-1 font-bold text-slate-900">
                  {selectedCourse.progress}%
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Lecturer</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selectedCourse.lecturer}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Next class</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selectedCourse.nextClass}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Location</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selectedCourse.room}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCourse(null)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
            >
              <X className="h-4 w-4" /> Close details
            </button>
          </div>
        )}
      </Modal>

      <p className="text-center text-xs text-slate-400">
        Course information shown here is sample data for the CampusFlow demo.
      </p>
    </div>
  );
}
