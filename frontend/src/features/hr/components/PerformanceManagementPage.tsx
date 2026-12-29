import { useState } from "react";
import { Star, Plus } from "lucide-react";
import { demoPerformanceReviews } from "../hr.data";
import type { PerformanceReview } from "../hr.types";
import HRPageHeader from "../components/HRPageHeader";

export default function PerformanceManagementPage() {
  const [reviews, setReviews] = useState(demoPerformanceReviews);
  const [staffName, setStaffName] = useState("");
  const [reviewer, setReviewer] = useState("");
  const [score, setScore] = useState(80);
  const [comments, setComments] = useState("");

  function addReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const review: PerformanceReview = {
      id: `REV-${Date.now()}`,
      staffId: "DEMO-STAFF",
      staffName,
      reviewer,
      period: "2026 Annual Review",
      score,
      rating: score >= 90 ? "Excellent" : score >= 75 ? "Very good" : score >= 60 ? "Good" : "Needs improvement",
      comments,
      status: "completed",
    };
    setReviews((current) => [review, ...current]);
    setStaffName("");
    setReviewer("");
    setComments("");
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Performance Management" description="Review employee objectives, performance scores and evaluation feedback." />

      <form onSubmit={addReview} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Record performance review</h2>
        <input required value={staffName} onChange={(e) => setStaffName(e.target.value)} placeholder="Employee name" className="rounded-lg border p-3 text-sm" />
        <input required value={reviewer} onChange={(e) => setReviewer(e.target.value)} placeholder="Reviewer name" className="rounded-lg border p-3 text-sm" />
        <label className="text-sm text-slate-600">Score: {score}/100<input type="range" min={0} max={100} value={score} onChange={(e) => setScore(Number(e.target.value))} className="mt-3 w-full" /></label>
        <textarea required value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Performance feedback" className="rounded-lg border p-3 text-sm" />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white md:col-span-2"><Plus size={16} /> Save review</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-2xl border bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <div><h3 className="font-bold text-slate-900">{review.staffName}</h3><p className="text-xs text-slate-500">{review.period}</p></div>
              <span className="flex items-center gap-1 font-bold text-amber-600"><Star size={17} /> {review.score || "Pending"}</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-indigo-700">{review.rating}</p>
            <p className="mt-2 text-sm text-slate-600">{review.comments}</p>
            <p className="mt-3 text-xs text-slate-400">Reviewer: {review.reviewer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
