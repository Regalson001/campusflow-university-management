import { useMemo, useState } from "react";
import {
  Save,
  Send,
  Calculator,
  Info,
} from "lucide-react";

import type { AssessmentRecord } from "../examination.types";
import GradeEntryTable from "../components/GradeEntryTable";

import { demoAssessmentRecords } from "../examination.data";
import {
  calculateAssessmentTotal,
  getGradeFromScore,
} from "../examination.utils";

export default function GradeEntryPage() {
  const [records, setRecords] = useState<AssessmentRecord[]>(
    demoAssessmentRecords.filter(
      (record) => record.courseCode === "CSC 301",
    ),
  );

  const [message, setMessage] = useState("");

  const average = useMemo(() => {
    if (!records.length) return 0;

    return (
      records.reduce((sum, record) => sum + record.totalScore, 0) /
      records.length
    ).toFixed(1);
  }, [records]);

  const updateScore = (
    id: string,
    field: keyof AssessmentRecord,
    value: number,
  ) => {
    setRecords((current) =>
      current.map((record) => {
        if (record.id !== id) return record;

        const maximum =
          field === "examScore" ? 40 : 20;

        const safeValue = Math.max(
          0,
          Math.min(maximum, Number.isFinite(value) ? value : 0),
        );

        const updated = {
          ...record,
          [field]: safeValue,
        };

        const total = calculateAssessmentTotal(
          updated.catScore,
          updated.assignmentScore,
          updated.practicalScore,
          updated.examScore,
        );

        const grade = getGradeFromScore(total);

        return {
          ...updated,
          totalScore: total,
          grade: grade.grade,
          gradePoints: grade.points,
          status: "draft",
        };
      }),
    );

    setMessage("");
  };

  const saveDraft = () => {
    setMessage(
      "Demo grades saved in the current page session. They have not been stored on a server.",
    );
  };

  const submitGrades = () => {
    setRecords((current) =>
      current.map((record) => ({
        ...record,
        status: "submitted",
      })),
    );

    setMessage(
      "Grades marked as submitted in this demonstration. Real approval requires the backend.",
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Lecturer workspace
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Grade Entry
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter assessment scores and calculate the total grades.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Selected course</p>
          <p className="mt-2 text-xl font-bold text-slate-900">
            CSC 301
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Software Engineering
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-indigo-600">
            <Calculator size={19} />
            <p className="text-sm font-medium">Class average</p>
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {average}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Based on current displayed scores
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-800">
        <div className="flex items-start gap-3">
          <Info size={19} className="mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="font-semibold">Demonstration grading scale</p>
            <p className="mt-1 text-xs">
              CAT: maximum 20 · Assignment: maximum 20 · Practical:
              maximum 20 · Exam: maximum 40. Total: 100.
            </p>
          </div>
        </div>
      </div>

      <GradeEntryTable records={records} onChange={updateScore} />

      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          {message}
        </div>
      )}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={saveDraft}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Save size={16} />
          Save draft
        </button>

        <button
          type="button"
          onClick={submitGrades}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Send size={16} />
          Submit grades
        </button>
      </div>
    </div>
  );
}
