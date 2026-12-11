export type DashboardRole = "student" | "lecturer" | "admin";

export type DateRange =
  | "7days"
  | "30days"
  | "90days"
  | "year";

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  change: number;
  description?: string;
  icon: string;
  tone?: "blue" | "green" | "orange" | "purple" | "red";
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: "academic" | "finance" | "system" | "course";
  status?: "success" | "pending" | "warning";
}

export interface DashboardEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: string;
}
