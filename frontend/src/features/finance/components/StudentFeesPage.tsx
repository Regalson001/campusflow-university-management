import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CreditCard,
  FileText,
  Wallet,
} from "lucide-react";
import {
  demoFeeStructure,
  demoStudentFeeAccount,
} from "../finance.data";
import {
  calculateOutstandingBalance,
  formatCurrency,
} from "../finance.utils";
import FinancePageHeader from "../components/FinancePageHeader";
import FinanceStatCard from "../components/FinanceStatCard";
import FeeBreakdown from "../components/FeeBreakdown";

export default function StudentFeesPage() {
  const account = demoStudentFeeAccount;
  const structure = demoFeeStructure[0];
  const outstanding = calculateOutstandingBalance(account);

  return (
    <div className="space-y-7">
      <FinancePageHeader
        title="My Fees"
        description="View your university fee account, payment progress and outstanding balance."
        action={
          <Link
            to="/student/payments/make-payment"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            <CreditCard size={17} />
            Make payment
          </Link>
        }
      />

      <section className="rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-blue-100">
              Outstanding fee balance
            </p>
            <p className="mt-3 text-4xl font-bold sm:text-5xl">
              {formatCurrency(outstanding)}
            </p>
            <p className="mt-3 text-sm text-blue-100">
              {account.academicYear} · {account.semester}
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
            <Wallet size={28} className="text-blue-100" />
            <p className="mt-4 text-xs text-blue-100">
              Student registration
            </p>
            <p className="mt-1 font-bold">
              {account.studentId}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FinanceStatCard
          label="Total fees"
          value={formatCurrency(account.totalFees)}
          icon={<FileText size={21} />}
          tone="blue"
        />

        <FinanceStatCard
          label="Total paid"
          value={formatCurrency(account.totalPaid)}
          icon={<CreditCard size={21} />}
          tone="green"
        />

        <FinanceStatCard
          label="Scholarship support"
          value={formatCurrency(account.scholarshipAmount)}
          icon={<Wallet size={21} />}
          tone="purple"
        />

        <FinanceStatCard
          label="Outstanding"
          value={formatCurrency(outstanding)}
          icon={<ArrowUpRight size={21} />}
          tone="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        {structure && (
          <FeeBreakdown
            items={structure.items}
            currency={structure.currency}
          />
        )}

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="font-bold text-slate-900">
              Payment progress
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Based on the sample account figures.
            </p>
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-500">Paid</span>
              <span className="font-bold text-slate-900">
                {Math.round(
                  (account.totalPaid / account.totalFees) * 100,
                )}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{
                  width: `${Math.min(
                    100,
                    (account.totalPaid / account.totalFees) * 100,
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Programme</span>
              <span className="max-w-[55%] text-right font-semibold text-slate-800">
                {account.programme}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Academic year</span>
              <span className="font-semibold text-slate-800">
                {account.academicYear}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Semester</span>
              <span className="font-semibold text-slate-800">
                {account.semester}
              </span>
            </div>
          </div>

          <Link
            to="/student/payments"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            View payment history
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
