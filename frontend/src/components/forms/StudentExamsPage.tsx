import {
  CalendarDays,
  ClipboardCheck,
  Clock3,
  GraduationCap,
} from "lucide-react";

import AssessmentStatCard from "../components/AssessmentStatCard";
import ExamSessionCard from "../components/ExamSessionCard";
import ExamEligibilityCard from "../components/ExamEligibilityCard";

import {
  demoExamSessions,
  demoEligibility,
} from "../examination.data";

export default function StudentExamsPage() {
  const upcoming = demoExamSessions.filter(
    (exam) => exam.status === "scheduled",
  );

  const completed = demoExamSessions.filter(
    (exam) => exam.status === "completed",
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Student portal
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Examinations
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review your examination schedule, eligibility and exam sessions.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AssessmentStatCard
          title="Total examinations"
          value={demoExamSessions.length}
          description="Sessions in demonstration data"
          icon={GraduationCap}
        />
        <AssessmentStatCard
          title="Upcoming"
          value={upcoming.length}
          description="Scheduled examination sessions"
          icon={CalendarDays}
          iconStyle="bg-blue-50 text-blue-600"
        />
        <AssessmentStatCard
          title="Completed"
          value={completed.length}
          description="Completed sample sessions"
          icon={ClipboardCheck}
          iconStyle="bg-emerald-50 text-emerald-600"
        />
        <AssessmentStatCard
          title="Exam duration"
          value="3 hrs"
          description="Typical sample examination"
          icon={Clock3}
          iconStyle="bg-amber-50 text-amber-600"
        />
      </div>

      <ExamEligibilityCard eligibility={demoEligibility} />

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Upcoming examinations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your scheduled examination sessions.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {upcoming.map((exam) => (
            <ExamSessionCard key={exam.id} exam={exam} />
          ))}
        </div>
      </section>
    </div>
  );
}
