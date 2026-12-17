export const BOOK_CATEGORIES = [
  "All categories",
  "Computer Science",
  "Information Technology",
  "Business",
  "Engineering",
  "Mathematics",
  "Research",
  "General Studies",
];

export const BOOK_STATUS_LABELS = {
  available: "Available",
  borrowed: "Borrowed",
  reserved: "Reserved",
  maintenance: "Maintenance",
} as const;

export const LOAN_PERIOD_DAYS = 14;

export const MAX_BOOK_RENEWALS = 2;

export const DAILY_FINE_RATE = 20;

export const LIBRARY_OPENING_HOURS = {
  weekdays: "8:00 AM – 8:00 PM",
  saturday: "9:00 AM – 5:00 PM",
  sunday: "Closed",
};

export const RESOURCE_TYPES = [
  "All resources",
  "ebook",
  "journal",
  "database",
  "video",
  "guide",
] as const;
