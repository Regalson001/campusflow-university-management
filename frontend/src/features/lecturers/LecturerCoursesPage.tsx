
import { useMemo, useState } from "react";
import { BookOpen, Search, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { lecturerCourses } from "@/features/lecturer/lecturer.data";

export default function LecturerCoursesPage() {
  const [search, setSearch] = useState("");

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return lecturerCourses;

    return lecturerCourses.filter((course) =>
      [
        course.code,
        course.title,
        course.department,
        course.semester,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">Teaching</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
          My courses
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review the courses assigned to your lecturer account.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <BookOpen className="text-blue-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Assigned courses</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {lecturerCourses.length}
          </p>
        </Card>
        <Card className="p-5">
          <Users className="text-violet-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Total course enrolments</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {lecturerCourses.reduce((sum, course) => sum + course.students, 0)}
          </p>
        </Card>
        <Card className="p-5">
          <BookOpen className="text-emerald-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Teaching credits</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {lecturerCourses.reduce((sum, course) => sum + course.credits, 0)}
          </p>
        </Card>
      </div>

      <Card className="p-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <Input
            value={search}
            onChange={(value: string) => setSearch(value)}
            placeholder="Search by course name, code or department..."
            className="pl-10"
          />
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge tone="blue">{course.code}</Badge>
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  {course.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {course.department}
                </p>
              </div>
              <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <BookOpen size={22} />
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              {course.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Enrolled students</p>
                <p className="mt-1 font-bold text-slate-900">{course.students}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Credit units</p>
                <p className="mt-1 font-bold text-slate-900">{course.credits}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Schedule:</span>{" "}
                {course.schedule}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Venue:</span>{" "}
                {course.room}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Semester:</span>{" "}
                {course.semester}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card className="p-10 text-center">
          <BookOpen className="mx-auto text-slate-400" size={30} />
          <p className="mt-3 font-semibold text-slate-800">No matching courses</p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different course title or code.
          </p>
        </Card>
      )}
    </div>
  );
}
