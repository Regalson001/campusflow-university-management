import { useMemo, useState } from "react";
import {
  Download,
  FileBarChart,
  GraduationCap,
  Users,
} from "lucide-react";

import AssessmentStatCard from "../components/AssessmentStatCard";
import AssessmentFilters from "../components/AssessmentFilters";
import AssessmentTable from "../components/AssessmentTable";

import { demoAssessmentRecords } from "../examination.data";
import { exportGradesCsv } from "../examination.utils";

export default function ExamReportsPage() {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("all");

  const courses = [
    ...new Set(
      demoAssessmentRecords.map((record) => record.courseCode),
    ),
  ];

  const records = useMemo(
    () =>
      demoAssessmentRecords.filter((record) => {
        const term = search.toLowerCase();

        const matchesSearch =
          record.studentName.toLowerCase().includes(term) ||
          record.studentId.toLowerCase().includes(term) ||
          record.courseCode.toLowerCase().includes(term);

        return (
          matchesSearch &&
          (course === "all" || record.courseCode === course)
        );
      }),
    [search, course],
  );

  const average = records.length
    ? (
        records.reduce((sum, item) => sum + item.totalScore, 0) /
        records.length
      ).toFixed(1)
    : "0.0";

  const passCount = records.filter(
    (item) => item.totalScore >= 40,
  ).length;

  const passRate = records.length
    ? Math.round((passCount / records.length) * 100)
    : 0;

  const gradeCounts = ["A", "B", "C", "D", "E", "F"].map((grade) => ({
    grade,
    count: records.filter((item) => item.grade === grade).length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <FileBarChart size={18} />
            <span className="text-sm font-semibold">
              Academic analytics
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Examination Reports
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review sample examination performance and grade distribution.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportGradesCsv(records, "campusflow-examination-report.csv")
          }
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Download size={16} />
          Export report
        </button>
      </div>

      <AssessmentFilters
        search={search}
        course={course}
        courses={courses}
        onSearchChange={setSearch}
        onCourseChange={setCourse}
        onReset={() => {
          setSearch("");
          setCourse("all");
        }}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AssessmentStatCard
          title="Result records"
          value={records.length}
          description="Records in selected report"
          icon={Users}
        />
        <AssessmentStatCard
          title="Average score"
          value={`${average}%`}
          description="Average across filtered records"
          icon={FileBarChart}
          iconStyle="bg-blue-50 text-blue-600"
        />
        <AssessmentStatCard
          title="Pass rate"
          value={`${passRate}%`}
          description="Scores of 40% and above"
          icon={GraduationCap}
          iconStyle="bg-emerald-50 text-emerald-600"
        />
        <AssessmentStatCard
          title="Passing records"
          value={passCount}
          description="Records with a score of at least 40"
          icon={Users}
          iconStyle="bg-violet-50 text-violet-600"
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">
          Grade distribution
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {gradeCounts.map((item) => (
            <div
              key={item.grade}
              className="rounded-xl bg-slate-50 p-4 text-center"
            >
              <p className="text-xs font-semibold text-slate-500">
                Grade
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {item.grade}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {item.count} record(s)
              </p>
            </div>
          ))}
        </div>
      </section>

      <AssessmentTable records={records} showStudent />
    </div>
  );
}
