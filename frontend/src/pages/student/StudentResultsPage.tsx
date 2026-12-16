import {
  Award,
  BookOpen,
  Download,
  GraduationCap,
} from "lucide-react";

import AssessmentStatCard from "../components/AssessmentStatCard";
import GpaSummary from "../components/GpaSummary";
import TranscriptTable from "../components/TranscriptTable";

import {
  demoCourseGrades,
  demoAssessmentRecords,
} from "../examination.data";

import { DEMO_STUDENT_ID } from "../examination.constants";
import { exportGradesCsv } from "../examination.utils";

export default function StudentResultsPage() {
  const courses = demoCourseGrades;

  const publishedRecords = demoAssessmentRecords.filter(
    (record) =>
      record.studentId === DEMO_STUDENT_ID &&
      record.status === "published",
  );

  const average = publishedRecords.length
    ? (
        publishedRecords.reduce(
          (sum, record) => sum + record.totalScore,
          0,
        ) / publishedRecords.length
      ).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Student academic records
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            My Results
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View published results, grades and academic performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportGradesCsv(publishedRecords, "my-academic-results.csv")
          }
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Download size={16} />
          Export results
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AssessmentStatCard
          title="Published courses"
          value={publishedRecords.length}
          description="Results currently available"
          icon={BookOpen}
        />
        <AssessmentStatCard
          title="Average score"
          value={`${average}%`}
          description="Average of published results"
          icon={Award}
          iconStyle="bg-emerald-50 text-emerald-600"
        />
        <AssessmentStatCard
          title="Academic year"
          value="2026/27"
          description="Current sample academic year"
          icon={GraduationCap}
          iconStyle="bg-violet-50 text-violet-600"
        />
      </div>

      <GpaSummary courses={courses} />

      <TranscriptTable courses={courses} />

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
        These are demonstration results for the CampusFlow interface.
        Official academic results must be published and verified by the
        authorised university examination office.
      </div>
    </div>
  );
}
