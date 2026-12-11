import { useDashboardFilters } from "../hooks/useDashboardFilters";
import {
  lecturerMetrics,
  lecturerQuickActions,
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
import NotificationSummary from "@/components/shared/dashboard/NotificationSummary";

interface Props {
  lecturerName?: string;
}

export default function LecturerDashboard({
  lecturerName = "Lecturer",
}: Props) {
  const { range, setRange } = useDashboardFilters();

  return (
    <div className="space-y-8">
      <DashboardHeader
        name={lecturerName}
        subtitle="Monitor your teaching activities, classes and student performance."
        range={range}
        onRangeChange={setRange}
      />

      <MetricGrid metrics={lecturerMetrics} />

      <DashboardSection
        title="Teaching Analytics"
        description="A snapshot of class engagement and student performance."
      >
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <BarChart
            title="Class Attendance"
            data={attendanceData}
            suffix="%"
            color="bg-blue-600"
          />

          <BarChart
            title="Assessment Results"
            data={performanceData}
            suffix="%"
            color="bg-violet-600"
          />
        </div>
      </DashboardSection>

      <DashboardSection
        title="Teaching Shortcuts"
        description="Access your most frequently used teaching tools."
      >
        <QuickActions actions={lecturerQuickActions} />
      </DashboardSection>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActivityFeed activities={demoActivities} />
        </div>

        <div className="space-y-5">
          <UpcomingEvents events={demoEvents} />

          <NotificationSummary
            unread={6}
            reminders={3}
            alerts={2}
          />
        </div>
      </div>
    </div>
  );
}
