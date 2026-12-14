import { Award, GraduationCap } from "lucide-react";
import { demoScholarships } from "../finance.data";
import { formatCurrency } from "../finance.utils";
import FinancePageHeader from "../components/FinancePageHeader";
import FinanceStatusBadge from "../components/FinanceStatusBadge";

export default function ScholarshipsPage() {
  const totalAwarded = demoScholarships
    .filter((item) => item.status === "active")
    .reduce((sum, item) => sum + item.awardAmount, 0);

  return (
    <div className="space-y-7">
      <FinancePageHeader
        title="Scholarships & Bursaries"
        description="Review available student financial support records and track application status."
      />

      <div className="rounded-2xl bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/10 p-3">
            <Award size={27} />
          </div>
          <div>
            <p className="text-sm text-blue-100">
              Active financial support
            </p>
            <p className="mt-1 text-3xl font-bold">
              {formatCurrency(totalAwarded)}
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-blue-100">
          Total value of active awards in the demonstration records.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {demoScholarships.map((scholarship) => (
          <article
            key={scholarship.id}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                <GraduationCap size={24} />
              </div>

              <FinanceStatusBadge status={scholarship.status} />
            </div>

            <h2 className="mt-5 text-lg font-bold text-slate-900">
              {scholarship.name}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Provider: {scholarship.provider}
            </p>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              {scholarship.description}
            </p>

            <div className="mt-6 flex items-end justify-between border-t border-slate-100 pt-5">
              <div>
                <p className="text-xs text-slate-400">
                  Award amount
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-950">
                  {formatCurrency(scholarship.awardAmount)}
                </p>
              </div>

              <span className="text-xs text-slate-500">
                {scholarship.academicYear}
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs leading-5 text-slate-400">
        These are sample records. Actual scholarship eligibility,
        applications and award decisions must be managed by the
        university's authorised financial aid office.
      </p>
    </div>
  );
}
