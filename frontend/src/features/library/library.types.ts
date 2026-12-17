export type BookStatus = "available" | "borrowed" | "reserved" | "maintenance";
export type LoanStatus = "active" | "overdue" | "returned";
export type ReservationStatus = "pending" | "ready" | "cancelled" | "fulfilled";

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  publisher: string;
  publishedYear: number;
  description: string;
  totalCopies: number;
  availableCopies: number;
  shelfLocation: string;
  coverColor: string;
  tags: string[];
}

export interface LibraryLoan {
  id: string;
  bookId: string;
  studentId: string;
  studentName: string;
  admissionNumber: string;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string;
  status: LoanStatus;
  fineAmount: number;
}

export interface BookReservation {
  id: string;
  bookId: string;
  studentId: string;
  studentName: string;
  reservedAt: string;
  expiresAt: string;
  status: ReservationStatus;
}

export interface DigitalResource {
  id: string;
  title: string;
  description: string;
  type: "ebook" | "journal" | "database" | "video" | "guide";
  category: string;
  provider: string;
  accessUrl: string;
  accessLabel: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  author: string;
  department: string;
  year: number;
  type: "thesis" | "dissertation" | "project" | "publication";
  abstract: string;
  keywords: string[];
}

export interface StudyRoom {
  id: string;
  name: string;
  location: string;
  capacity: number;
  facilities: string[];
  available: boolean;
}

export interface StudyRoomBooking {
  id: string;
  roomId: string;
  studentName: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  status: "confirmed" | "pending" | "cancelled";
}

export interface LibraryMember {
  id: string;
  name: string;
  admissionNumber: string;
  email: string;
  role: "student" | "lecturer" | "staff";
  activeLoans: number;
  outstandingFine: number;
  membershipStatus: "active" | "suspended";
}

export interface LibraryMetric {
  label: string;
  value: string | number;
  description: string;
}
