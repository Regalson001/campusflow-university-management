
import { useMemo, useState } from "react";
import { Search, Users, Mail, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import {
  lecturerCourses,
  lecturerStudents,
} from "@/features/lecturer/lecturer.data";

export default function LecturerStudentsPage() {
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return lecturerStudents.filter((student) => {
      const matchesSearch =
        !query ||
        [
          student.name,
          student.email,
          student.admissionNumber,
          student.program,
        ].some((value) => value.toLowerCase().includes(query));

      const matchesCourse =
        courseFilter === "all" ||
        student.courseCodes.includes(courseFilter);

      return matchesSearch && matchesCourse;
    });
  }, [search, courseFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">Class management</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
          Student roster
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Find students enrolled in your assigned courses.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <Users className="text-blue-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Roster records</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {lecturerStudents.length}
          </p>
        </Card>
        <Card className="p-5">
          <GraduationCap className="text-violet-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Assigned courses</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {lecturerCourses.length}
          </p>
        </Card>
      </section>

      <Card className="p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_260px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <Input
              value={search}
              onChange={(value: string) => setSearch(value)}
              placeholder="Search name, admission number or email..."
              className="pl-10"
            />
          </div>

          <select
            value={courseFilter}
            onChange={(event) => setCourseFilter(event.target.value)}
            aria-label="Filter students by course"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All assigned courses</option>
            {lecturerCourses.map((course) => (
              <option key={course.id} value={course.code}>
                {course.code}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-900">Enrolled students</h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredStudents.length} of {lecturerStudents.length} demo records
            </p>
          </div>
          <Badge tone="blue">{filteredStudents.length} students</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Admission number</th>
                <th className="px-5 py-4 font-semibold">Programme</th>
                <th className="px-5 py-4 font-semibold">Year</th>
                <th className="px-5 py-4 font-semibold">Courses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{student.name}</p>
                    <a
                      href={`mailto:${student.email}`}
                      className="mt-1 inline-flex items-center gap-1 text-xs text-blue-700 hover:underline"
                    >
                      <Mail size={12} /> {student.email}
                    </a>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {student.admissionNumber}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{student.program}</td>
                  <td className="px-5 py-4 text-slate-600">Year {student.year}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {student.courseCodes.map((code) => (
                        <Badge key={code} tone="blue">{code}</Badge>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="p-10 text-center">
            <Users className="mx-auto text-slate-400" size={30} />
            <p className="mt-3 font-semibold text-slate-800">No students found</p>
            <p className="mt-1 text-sm text-slate-500">
              Change the search term or course filter.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
