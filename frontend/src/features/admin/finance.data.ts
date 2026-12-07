
export type InvoiceStatus =
  | "Paid"
  | "Partially Paid"
  | "Unpaid"
  | "Overdue";

export interface AdminInvoice {
  id: string;
  invoiceNumber: string;
  studentName: string;
  admissionNo: string;
  programme: string;
  description: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  amountPaid: number;
  status: InvoiceStatus;
}

export const initialAdminInvoices: AdminInvoice[] = [
  {
    id: "INV-001",
    invoiceNumber: "CF-INV-2026-001",
    studentName: "Amina Hassan",
    admissionNo: "CF/2026/001",
    programme: "BSc Computer Science",
    description: "Semester 1 tuition fees",
    issueDate: "2026-09-01",
    dueDate: "2026-12-20",
    amount: 85000,
    amountPaid: 85000,
    status: "Paid",
  },
  {
    id: "INV-002",
    invoiceNumber: "CF-INV-2026-002",
    studentName: "Brian Otieno",
    admissionNo: "CF/2026/002",
    programme: "BSc Information Technology",
    description: "Semester 1 tuition fees",
    issueDate: "2026-09-01",
    dueDate: "2026-12-20",
    amount: 92000,
    amountPaid: 50000,
    status: "Partially Paid",
  },
  {
    id: "INV-003",
    invoiceNumber: "CF-INV-2026-003",
    studentName: "Grace Wanjiku",
    admissionNo: "CF/2026/003",
    programme: "Bachelor of Business Administration",
    description: "Semester 1 tuition fees",
    issueDate: "2026-09-01",
    dueDate: "2026-12-20",
    amount: 75000,
    amountPaid: 0,
    status: "Unpaid",
  },
  {
    id: "INV-004",
    invoiceNumber: "CF-INV-2026-004",
    studentName: "Daniel Mwangi",
    admissionNo: "CF/2026/004",
    programme: "BSc Computer Science",
    description: "Laboratory and tuition fees",
    issueDate: "2026-08-15",
    dueDate: "2026-11-30",
    amount: 105000,
    amountPaid: 60000,
    status: "Overdue",
  },
  {
    id: "INV-005",
    invoiceNumber: "CF-INV-2026-005",
    studentName: "Faith Njeri",
    admissionNo: "CF/2026/005",
    programme: "Diploma in Business Management",
    description: "Semester 1 tuition fees",
    issueDate: "2026-09-01",
    dueDate: "2026-12-20",
    amount: 58000,
    amountPaid: 58000,
    status: "Paid",
  },
];
