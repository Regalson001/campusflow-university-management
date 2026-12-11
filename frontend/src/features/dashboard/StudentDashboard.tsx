import { useDashboardFilters } from "../hooks/useDashboardFilters";
import {
  studentMetrics,
  studentQuickActions,
  demoActivities,
  demoEvents,
} from "../dashboard.constants";
import { attendanceData, performanceData } from "../dashboard.data";

import DashboardHeader from "@/components/shared/dashboard/DashboardHeader";
import DashboardSection from "@/components/shared/dashboard/DashboardSection";
import MetricGrid from "@/components/shared/dashboard/MetricGrid";
import BarChart from "@/components/shared/dashboard/BarChart";
import ActivityFeed from "@/components/shared/dashboard/ActivityFeed";
import UpcomingEvents from "@/components/shared/dashboard/UpcomingEvents";
import QuickActions from "@/components/shared/dashboard/QuickActions";
import ProgressRing from "@/components/shared/dashboard/ProgressRing";
import NotificationSummary from "@/components/shared/dashboard/NotificationSummary";

interface Props {
  studentName?: string;
}

export default function StudentDashboard({
  studentName = "Student",
}: Props) {
  const { range, setRange } = useDashboardFilters();

  return (
    <div className="space-y-8">
      <DashboardHeader
        name={studentName}
        subtitle="Here is your academic overview and learning progress."
        range={range}
        onRangeChange={setRange}
      />

      <MetricGrid metrics={studentMetrics} />

      <DashboardSection
        title="Academic Performance"
        description="Your performance across recent assessments."
      >
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <BarChart
            title="Assessment Performance"
            data={performanceData}
            suffix="%"
            color="bg-indigo-600"
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">
              Learning Progress
            </h3>

            <div className="mt-7 flex flex-wrap items-center justify-around gap-6">
              <ProgressRing
                value={94}
                label="Attendance"
              />
              <ProgressRing
                value={82}
                label="Course progress"
              />
            </div>
          </div>
        </div>
      </DashboardSection>

      <DashboardSection
        title="Quick Access"
        description="Frequently used student services."
      >
        <QuickActions actions={studentQuickActions} />
      </DashboardSection>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActivityFeed activities={demoActivities} />
        </div>

        <div className="space-y-5">
          <UpcomingEvents events={demoEvents} />

          <NotificationSummary
            unread={4}
            reminders={2}
            alerts={1}
          />
        </div>
      </div>

      <DashboardSection title="Attendance Trends">
        <BarChart
          title="Weekly Attendance"
          data={attendanceData}
          suffix="%"
          color="bg-emerald-600"
        />
      </DashboardSection>
    </div>
  );
}
