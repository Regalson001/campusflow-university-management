export const ACCOMMODATION_STUDENT = {
  id: "CS/2026/001",
  name: "Stephen Nyarangi",
  programme: "Diploma in Computer Science",
  yearOfStudy: 1,
};

export const ACCOMMODATION_SEMESTER = "Semester 1 — 2027";

export const HOSTEL_GENDER_OPTIONS = [
  { label: "All hostels", value: "all" },
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Mixed", value: "mixed" },
];

export const ROOM_TYPE_OPTIONS = [
  { label: "Single room", value: "single" },
  { label: "Double room", value: "double" },
  { label: "Triple room", value: "triple" },
  { label: "Quad room", value: "quad" },
];

export const MAINTENANCE_CATEGORIES = [
  "Electrical",
  "Plumbing",
  "Furniture",
  "Cleaning",
  "Internet",
  "Security",
  "Other",
];

export const APPLICATION_STATUS_LABELS = {
  pending: "Pending review",
  approved: "Approved",
  rejected: "Rejected",
  waitlisted: "Waitlisted",
};

export const ACCOMMODATION_ROUTES = {
  studentDashboard: "/student/accommodation",
  hostels: "/student/accommodation/hostels",
  rooms: "/student/accommodation/rooms",
  apply: "/student/accommodation/apply",
  tracking: "/student/accommodation/application-status",
  transfer: "/student/accommodation/transfer",
  roommate: "/student/accommodation/roommate",
  maintenance: "/student/accommodation/maintenance",
  announcements: "/student/accommodation/announcements",
  wardenDashboard: "/warden/dashboard",
  allocations: "/warden/allocations",
  checkInOut: "/warden/check-in-out",
  occupancy: "/warden/occupancy",
  visitors: "/warden/visitors",
  reports: "/warden/reports",
};
