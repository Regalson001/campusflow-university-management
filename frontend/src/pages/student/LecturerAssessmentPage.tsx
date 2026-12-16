import { useMemo, useState } from "react";
import {
  ClipboardList,
  Users,
  FileCheck,
} from "lucide-react";

import AssessmentStatCard from "../components/AssessmentStatCard";
import AssessmentFilters from "../components/AssessmentFilters";
import AssessmentTable from "../components/AssessmentTable";

import { demoAssessmentRecords } from "../examination.data";

export default function LecturerAssessmentPage() {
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

        const matchesCourse =
          course === "all" || record.courseCode === course;

        return matchesSearch && matchesCourse;
      }),
    [search, course],
  );

  const submitted = records.filter(
    (record) => record.status === "submitted",
  ).length;

  const published = records.filter(
    (record) => record.status === "published",
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Lecturer workspace
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Assessments & Grading
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review coursework scores and manage student assessment records.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AssessmentStatCard
          title="Assessment records"
          value={records.length}
          description="Matching displayed records"
          icon={ClipboardList}
        />
        <AssessmentStatCard
          title="Submitted for review"
          value={submitted}
          description="Awaiting approval"
          icon={FileCheck}
          iconStyle="bg-amber-50 text-amber-600"
        />
        <AssessmentStatCard
          title="Published records"
          value={published}
          description="Results already published"
          icon={Users}
          iconStyle="bg-emerald-50 text-emerald-600"
        />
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

      <AssessmentTable records={records} showStudent />
    </div>
  );
}
