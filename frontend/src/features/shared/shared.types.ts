
export type NotificationType =
  | "academic"
  | "finance"
  | "system"
  | "announcement"
  | "security";

export type NotificationPriority =
  | "low"
  | "normal"
  | "high"
  | "urgent";

export interface CampusNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  createdAt: string;
  read: boolean;
  actionUrl?: string;
  recipientRole?: "student" | "lecturer" | "admin" | "all";
}

export interface UserProfileUpdate {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  bio?: string;
  avatarUrl?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "error" | "warning" | "info";
  duration?: number;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}
