import { useDashboardFilters } from "../hooks/useDashboardFilters";
import {
  adminMetrics,
  adminQuickActions,
  demoActivities,
  demoEvents,
} from "../dashboard.constants";
import {
  enrollmentData,
  financeData,
  attendanceData,
} from "../dashboard.data";

import DashboardHeader from "@/components/shared/dashboard/DashboardHeader";
import DashboardSection from "@/components/shared/dashboard/DashboardSection";
import MetricGrid from "@/components/shared/dashboard/MetricGrid";
import BarChart from "@/components/shared/dashboard/BarChart";
import LineChart from "@/components/shared/dashboard/LineChart";
import DonutChart from "@/components/shared/dashboard/DonutChart";
import ActivityFeed from "@/components/shared/dashboard/ActivityFeed";
import UpcomingEvents from "@/components/shared/dashboard/UpcomingEvents";
import QuickActions from "@/components/shared/dashboard/QuickActions";
import NotificationSummary from "@/components/shared/dashboard/NotificationSummary";

interface Props {
  administratorName?: string;
}

export default function AdminDashboard({
  administratorName = "Administrator",
}: Props) {
  const { range, setRange } = useDashboardFilters();

  return (
    <div className="space-y-8">
      <DashboardHeader
        name={administratorName}
        subtitle="Institution-wide overview of academic and operational performance."
        range={range}
        onRangeChange={setRange}
      />

      <MetricGrid metrics={adminMetrics} />

      <DashboardSection
        title="Institutional Analytics"
        description="Review key institutional performance indicators."
      >
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <LineChart
            title="Student Enrollment Trend"
            data={enrollmentData}
            suffix=" students"
          />

          <BarChart
            title="Fee Collection Trend"
            data={financeData}
            suffix="M"
            color="bg-emerald-600"
          />
        </div>
      </DashboardSection>

      <DashboardSection
        title="Operational Insights"
        description="Additional indicators across the institution."
      >
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <DonutChart
            title="Student Distribution"
            segments={[
              {
                label: "Undergraduate",
                value: 5800,
                color: "#2563eb",
              },
              {
                label: "Postgraduate",
                value: 1420,
                color: "#7c3aed",
              },
              {
                label: "Diploma",
                value: 1200,
                color: "#10b981",
              },
            ]}
          />

          <BarChart
            title="Weekly Attendance"
            data={attendanceData}
            suffix="%"
            color="bg-violet-600"
          />
        </div>
      </DashboardSection>

      <DashboardSection
        title="Administration Shortcuts"
        description="Manage institutional operations."
      >
        <QuickActions actions={adminQuickActions} />
      </DashboardSection>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActivityFeed activities={demoActivities} />
        </div>

        <div className="space-y-5">
          <UpcomingEvents events={demoEvents} />

          <NotificationSummary
            unread={12}
            reminders={5}
            alerts={3}
          />
        </div>
      </div>
    </div>
  );
}
