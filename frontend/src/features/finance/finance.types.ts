export type PaymentStatus =
  | "paid"
  | "pending"
  | "failed"
  | "refunded"
  | "overdue";

export type PaymentMethod =
  | "M-Pesa"
  | "Bank Transfer"
  | "Card"
  | "Cash"
  | "Scholarship";

export type InvoiceStatus =
  | "paid"
  | "partially_paid"
  | "unpaid"
  | "overdue";

export interface FeeItem {
  id: string;
  name: string;
  category: string;
  amount: number;
  compulsory: boolean;
}

export interface FeeStructure {
  id: string;
  programme: string;
  academicYear: string;
  semester: string;
  items: FeeItem[];
  currency: string;
}

export interface Payment {
  id: string;
  reference: string;
  studentId: string;
  studentName: string;
  description: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionDate: string;
  receiptNumber?: string;
  phoneNumber?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  programme: string;
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  amountPaid: number;
  status: InvoiceStatus;
  description: string;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  awardAmount: number;
  academicYear: string;
  status: "active" | "pending" | "completed" | "rejected";
  description: string;
}

export interface StudentFeeAccount {
  studentId: string;
  studentName: string;
  programme: string;
  academicYear: string;
  semester: string;
  totalFees: number;
  totalPaid: number;
  scholarshipAmount: number;
  currency: string;
}

export interface FinanceSummary {
  totalCollected: number;
  outstandingBalance: number;
  pendingPayments: number;
  totalInvoices: number;
  collectionRate: number;
}

export interface DateRange {
  from: string;
  to: string;
}
