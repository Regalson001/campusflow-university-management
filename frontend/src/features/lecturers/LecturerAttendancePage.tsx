
import { useMemo, useState } from "react";
import { Download, ClipboardCheck, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  initialLecturerAttendance,
  lecturerCourses,
  lecturerStudents,
  type LecturerAttendance,
} from "@/features/lecturer/lecturer.data";

type AttendanceStatus = LecturerAttendance["status"];

const statuses: AttendanceStatus[] = [
  "Present",
  "Absent",
  "Late",
  "Excused",
];

const statusTone: Record<
  AttendanceStatus,
  "green" | "red" | "amber" | "blue"
> = {
  Present: "green",
  Absent: "red",
  Late: "amber",
  Excused: "blue",
};

export default function LecturerAttendancePage() {
  const [courseCode, setCourseCode] = useState(lecturerCourses[0]?.code ?? "");
  const [date, setDate] = useState("2026-12-06");
  const [records, setRecords] = useState<LecturerAttendance[]>(
    initialLecturerAttendance,
  );

  const courseStudents = useMemo(
    () =>
      lecturerStudents.filter((student) =>
        student.courseCodes.includes(courseCode),
      ),
    [courseCode],
  );

  const selectedRecords = courseStudents.map((student) => {
    const existing = records.find(
      (record) =>
        record.studentId === student.id &&
        record.courseCode === courseCode &&
        record.date === date,
    );

    return {
      student,
      status: existing?.status ?? ("Present" as AttendanceStatus),
    };
  });

  const updateStatus = (studentId: string, status: AttendanceStatus) => {
    setRecords((current) => {
      const existing = current.find(
        (record) =>
          record.studentId === studentId &&
          record.courseCode === courseCode &&
          record.date === date,
      );

      if (existing) {
        return current.map((record) =>
          record.id === existing.id ? { ...record, status } : record,
        );
      }

      return [
        ...current,
        {
          id: `local-${studentId}-${courseCode}-${date}`,
          studentId,
          courseCode,
          date,
          status,
        },
      ];
    });
  };

  const counts = selectedRecords.reduce(
    (result, item) => {
      result[item.status] += 1;
      return result;
    },
    { Present: 0, Absent: 0, Late: 0, Excused: 0 } as Record<
      AttendanceStatus,
      number
    >,
  );

  const exportCsv = () => {
    const rows = [
      ["Admission number", "Student name", "Course", "Date", "Status"],
      ...selectedRecords.map(({ student, status }) => [
        student.admissionNumber,
        student.name,
        courseCode,
        date,
        status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `attendance-${courseCode.replace(/\s+/g, "-")}-${date}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-700">Class management</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Attendance register
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Record and review attendance for your assigned courses.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={selectedRecords.length === 0}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={17} /> Export CSV
        </button>
      </div>

      <Card className="p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Select course
            </span>
            <select
              value={courseCode}
              onChange={(event) => setCourseCode(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
              Attendance date
            </span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>
        </div>
      </Card>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statuses.map((status) => (
          <Card key={status} className="p-4">
            <p className="text-sm text-slate-500">{status}</p>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-2xl font-bold text-slate-900">
                {counts[status]}
              </p>
              <Badge tone={statusTone[status]}>{status}</Badge>
            </div>
          </Card>
        ))}
      </section>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-900">Class register</h2>
            <p className="mt-1 text-sm text-slate-500">
              {courseStudents.length} students · {courseCode} · {date}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Users size={17} />
            Student attendance
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Admission number</th>
                <th className="px-5 py-4 font-semibold">Attendance status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {selectedRecords.map(({ student, status }) => (
                <tr key={student.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{student.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{student.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {student.admissionNumber}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={status}
                      onChange={(event) =>
                        updateStatus(
                          student.id,
                          event.target.value as AttendanceStatus,
                        )
                      }
                      aria-label={`Attendance status for ${student.name}`}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      {statuses.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedRecords.length === 0 && (
          <div className="p-10 text-center">
            <ClipboardCheck className="mx-auto text-slate-400" size={30} />
            <p className="mt-3 font-semibold text-slate-800">
              No students enrolled
            </p>
            <p className="mt-1 text-sm text-slate-500">
              There are no student records associated with this course in the demo data.
            </p>
          </div>
        )}
      </Card>

      <p className="text-xs text-slate-500">
        Demo mode: attendance changes are held in the current page state only.
        Connect the attendance API to persist official records.
      </p>
    </div>
  );
}
