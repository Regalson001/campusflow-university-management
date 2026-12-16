import { useState } from "react";
import {
  MessageSquareText,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import type { GradeAppeal } from "../examination.types";
import { demoGradeAppeals, demoCourseGrades } from "../examination.data";
import { DEMO_STUDENT_ID, DEMO_STUDENT_NAME } from "../examination.constants";
import { APPEAL_STATUS_LABELS, APPEAL_STATUS_STYLES } from "../examination.constants";

import AppealForm from "../components/AppealForm";

export default function GradeAppealsPage() {
  const [appeals, setAppeals] = useState<GradeAppeal[]>(
    demoGradeAppeals.filter(
      (appeal) => appeal.studentId === DEMO_STUDENT_ID,
    ),
  );

  const submitAppeal = (input: {
    courseCode: string;
    reason: string;
  }) => {
    const course = demoCourseGrades.find(
      (item) => item.courseCode === input.courseCode,
    );

    const newAppeal: GradeAppeal = {
      id: `APL-${Date.now()}`,
      studentId: DEMO_STUDENT_ID,
      studentName: DEMO_STUDENT_NAME,
      courseCode: input.courseCode,
      courseName: course?.courseName ?? input.courseCode,
      currentGrade: course?.grade ?? "F",
      reason: input.reason,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: "pending",
    };

    setAppeals((current) => [newAppeal, ...current]);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Student academic services
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Grade Appeals
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Submit and follow up on requests for academic result reviews.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <MessageSquareText className="text-indigo-600" size={21} />
          <p className="mt-3 text-sm text-slate-500">Total appeals</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {appeals.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Clock3 className="text-amber-600" size={21} />
          <p className="mt-3 text-sm text-slate-500">Pending review</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {appeals.filter((item) => item.status === "pending").length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <CheckCircle2 className="text-emerald-600" size={21} />
          <p className="mt-3 text-sm text-slate-500">Approved</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {appeals.filter((item) => item.status === "approved").length}
          </p>
        </div>
      </div>

      <AppealForm
        courses={demoCourseGrades.map((course) => course.courseCode)}
        onSubmit={submitAppeal}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">
          My appeal requests
        </h2>

        <div className="mt-4 space-y-3">
          {appeals.map((appeal) => (
            <article
              key={appeal.id}
              className="rounded-xl border border-slate-200 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">
                    {appeal.courseCode} — {appeal.courseName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Submitted {appeal.submittedAt} · Current grade:{" "}
                    {appeal.currentGrade}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${APPEAL_STATUS_STYLES[appeal.status]}`}
                >
                  {APPEAL_STATUS_LABELS[appeal.status]}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {appeal.reason}
              </p>

              {appeal.response && (
                <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                  <strong>Response:</strong> {appeal.response}
                </div>
              )}
            </article>
          ))}

          {!appeals.length && (
            <p className="py-8 text-center text-sm text-slate-500">
              You have not submitted any grade appeals.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
