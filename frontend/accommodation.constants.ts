export const ACCOMMODATION_CURRENCY = "KES";

export const ACCOMMODATION_APPLICATION_STATUSES = [
  "pending",
  "under_review",
  "approved",
  "rejected",
  "waitlisted",
] as const;

export const ROOM_TYPES = [
  { value: "single", label: "Single room" },
  { value: "double", label: "Double sharing" },
  { value: "triple", label: "Triple sharing" },
  { value: "shared", label: "Shared room" },
] as const;

export const MAINTENANCE_PRIORITIES = [
  "low",
  "medium",
  "high",
  "urgent",
] as const;

export const ACCOMMODATION_RULES = [
  "Students must carry their valid campus identification.",
  "Visitors must be registered at the hostel reception.",
  "Students must observe designated quiet hours.",
  "Room changes require approval from the accommodation office.",
  "Damage to university property must be reported promptly.",
];

export const HOSTEL_OFFICE_CONTACT = {
  email: "accommodation@campusflow.example",
  phone: "+254 700 000 000",
};
