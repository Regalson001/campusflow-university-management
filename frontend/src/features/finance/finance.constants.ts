export const FINANCE_CURRENCY = "KES";

export const PAYMENT_METHODS = [
  {
    id: "mpesa",
    name: "M-Pesa",
    description: "Pay securely using your registered mobile money account.",
  },
  {
    id: "bank",
    name: "Bank Transfer",
    description: "Transfer fees using the university bank details.",
  },
  {
    id: "card",
    name: "Debit or Credit Card",
    description: "Use an eligible payment card.",
  },
] as const;

export const PAYMENT_STATUS_LABELS = {
  paid: "Paid",
  pending: "Pending",
  failed: "Failed",
  refunded: "Refunded",
  overdue: "Overdue",
} as const;

export const INVOICE_STATUS_LABELS = {
  paid: "Paid",
  partially_paid: "Partially paid",
  unpaid: "Unpaid",
  overdue: "Overdue",
} as const;

export const FINANCE_ROUTES = {
  studentFees: "/student/fees",
  paymentHistory: "/student/payments",
  makePayment: "/student/payments/make-payment",
  paymentConfirmation: "/student/payments/confirmation",
  invoices: "/student/invoices",
  scholarships: "/student/scholarships",
  feeStructure: "/admin/finance/fee-structure",
  reports: "/admin/finance/reports",
} as const;
