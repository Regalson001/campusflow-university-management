import { Printer, ShieldCheck, GraduationCap } from "lucide-react";

import { DEMO_STUDENT_ID, DEMO_STUDENT_NAME } from "../examination.constants";
import { demoExamSessions, demoEligibility } from "../examination.data";

export default function ExamCardPage() {
  const eligibleExams = demoExamSessions.filter(
    (exam) => exam.status === "scheduled",
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 print:hidden">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Student services
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Examination Card
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review and print your sample examination admission card.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Printer size={16} />
          Print exam card
        </button>
      </div>

      <div className="rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-sm sm:p-9 print:rounded-none print:border-black print:shadow-none">
        <div className="border-b-2 border-slate-200 pb-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
            <GraduationCap size={30} />
          </div>
          <h2 className="mt-3 text-xl font-bold tracking-wide text-slate-900">
            CAMPUSFLOW UNIVERSITY
          </h2>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">
            Examination Admission Card
          </p>
          <p className="mt-3 text-sm font-semibold text-indigo-700">
            Academic Year 2026/2027
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-500">Student name</p>
            <p className="mt-1 font-bold text-slate-900">
              {DEMO_STUDENT_NAME}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Registration number</p>
            <p className="mt-1 font-bold text-slate-900">
              {DEMO_STUDENT_ID}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Programme</p>
            <p className="mt-1 font-semibold text-slate-800">
              Diploma in Computer Science
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Semester</p>
            <p className="mt-1 font-semibold text-slate-800">
              Semester 1
            </p>
          </div>
        </div>

        <div className="mt-7">
          <h3 className="font-semibold text-slate-900">
            Registered examination sessions
          </h3>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-3">Course</th>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Time</th>
                  <th className="px-3 py-3">Venue</th>
                  <th className="px-3 py-3">Seat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {eligibleExams.map((exam) => (
                  <tr key={exam.id}>
                    <td className="px-3 py-3 font-semibold">
                      {exam.courseCode}
                    </td>
                    <td className="px-3 py-3">{exam.examDate}</td>
                    <td className="px-3 py-3">
                      {exam.startTime}–{exam.endTime}
                    </td>
                    <td className="px-3 py-3">{exam.venue}</td>
                    <td className="px-3 py-3 font-bold">
                      {exam.seatNumber}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 print:border-black print:bg-white print:text-black">
          <ShieldCheck size={20} className="mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold">
              {demoEligibility.eligible
                ? "Eligibility checks passed in demo data"
                : "Eligibility requirements need attention"}
            </p>
            <p className="mt-1 text-xs">
              This sample card is not an official examination permit.
              Official admission requires verification by the university.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-8 text-center">
          <div className="border-t border-slate-300 pt-2">
            <p className="text-xs text-slate-500">Student signature</p>
          </div>
          <div className="border-t border-slate-300 pt-2">
            <p className="text-xs text-slate-500">Examination office</p>
          </div>
        </div>
      </div>
    </div>
  );
}
