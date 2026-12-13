import { useMemo } from "react";
import { demoResults } from "../academic.data";
import { calculateGPA } from "../academic.utils";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import GradeBadge from "@/components/shared/academics/GradeBadge";
import AcademicTable from "@/components/shared/academics/AcademicTable";

export default function ResultsPage() {
  const gpa = useMemo(
    () => calculateGPA(demoResults),
    [],
  );

  const totalCredits = demoResults.reduce(
    (sum, result) => sum + result.credits,
    0,
  );

  const averageMarks = demoResults.length
    ? Math.round(
        demoResults.reduce(
          (sum, result) => sum + result.marks,
          0,
        ) / demoResults.length,
      )
    : 0;

  const columns = [
    {
      key: "course",
      header: "Course",
      render: (row: (typeof demoResults)[number]) => (
        <div>
          <p className="font-semibold text-slate-900">
            {row.courseCode}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {row.courseTitle}
          </p>
        </div>
      ),
    },
    {
      key: "credits",
      header: "Credits",
      render: (row: (typeof demoResults)[number]) => row.credits,
    },
    {
      key: "marks",
      header: "Marks",
      render: (row: (typeof demoResults)[number]) => `${row.marks}%`,
    },
    {
      key: "grade",
      header: "Grade",
      render: (row: (typeof demoResults)[number]) => (
        <GradeBadge grade={row.grade} points={row.gradePoint} />
      ),
    },
    {
      key: "semester",
      header: "Semester",
      render: (row: (typeof demoResults)[number]) => row.semester,
    },
  ];

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Academic Results"
        description="Review your academic performance, grades and semester results."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-white">
          <p className="text-sm text-blue-100">Current GPA</p>
          <p className="mt-3 text-4xl font-bold">{gpa.toFixed(2)}</p>
          <p className="mt-2 text-xs text-blue-100">
            Calculated from the displayed sample results
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Average marks</p>
          <p className="mt-3 text-4xl font-bold text-slate-900">
            {averageMarks}%
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Across displayed course results
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Credits completed</p>
          <p className="mt-3 text-4xl font-bold text-slate-900">
            {totalCredits}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Credits represented in this sample
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Semester Results
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Detailed breakdown of your recorded course performance.
          </p>
        </div>

        <AcademicTable
          columns={columns}
          rows={demoResults}
          getRowKey={(row) => row.id}
          emptyMessage="No academic results are available."
        />
      </section>

      <p className="text-xs leading-5 text-slate-400">
        Official GPA rules, grade boundaries and academic classifications
        must be confirmed against your institution's approved regulations.
      </p>
    </div>
  );
}
