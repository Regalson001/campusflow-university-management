import { useState } from "react";
import { Target, Star } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import { performanceReviews } from "../hr.data";

const ratingLabels = {
  outstanding: "Outstanding",
  exceeds: "Exceeds expectations",
  meets: "Meets expectations",
  needs_improvement: "Needs improvement",
};

const ratingStyles = {
  outstanding: "bg-emerald-50 text-emerald-700",
  exceeds: "bg-blue-50 text-blue-700",
  meets: "bg-slate-100 text-slate-700",
  needs_improvement: "bg-amber-50 text-amber-700",
};

export default function PerformanceManagementPage() {
  const [message, setMessage] = useState("");

  return (
    <div>
      <HRSectionHeader title="Performance Management" description="Review employee performance assessments and evaluation progress." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Review records</p><p className="mt-2 text-3xl font-bold">{performanceReviews.length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Completed reviews</p><p className="mt-2 text-3xl font-bold text-emerald-700">{performanceReviews.filter((item) => item.status === "completed").length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Awaiting review</p><p className="mt-2 text-3xl font-bold text-amber-700">{performanceReviews.filter((item) => item.status === "pending").length}</p></div>
      </div>

      <div className="space-y-4">
        {performanceReviews.map((review) => (
          <article key={review.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="text-xs font-bold uppercase tracking-wide text-blue-600">{review.id}</p><h2 className="mt-1 text-lg font-bold text-slate-900">{review.staffName}</h2><p className="mt-1 text-sm text-slate-500">{review.department} · {review.reviewPeriod}</p></div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${review.status === "completed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{review.status}</span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4"><Target className="text-blue-600" size={18} /><p className="mt-2 text-xs text-slate-500">Review score</p><p className="text-2xl font-bold text-slate-900">{review.status === "completed" ? `${review.score}/100` : "Pending"}</p></div>
              <div className="rounded-xl bg-slate-50 p-4"><Star className="text-amber-500" size={18} /><p className="mt-2 text-xs text-slate-500">Rating</p><p className="mt-1 font-bold text-slate-900">{ratingLabels[review.rating]}</p></div>
              <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Reviewer</p><p className="mt-2 font-bold text-slate-900">{review.reviewer}</p></div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">{review.comments}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${ratingStyles[review.rating]}`}>{ratingLabels[review.rating]}</span>
              <button onClick={() => setMessage(`Review ${review.id} opened in demonstration mode.`)} className="text-sm font-semibold text-blue-700">Review record</button>
            </div>
          </article>
        ))}
      </div>
      {message && <p role="status" className="mt-4 text-sm text-blue-700">{message}</p>}
    </div>
  );
}
