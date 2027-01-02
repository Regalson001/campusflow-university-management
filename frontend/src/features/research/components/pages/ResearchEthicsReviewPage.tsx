import { useState, type FormEvent } from "react";
import ResearchPageHeader from "../components/ResearchPageHeader";
import { demoEthicsApplications } from "../research.data";

export default function ResearchEthicsReviewPage() {
  const [decision, setDecision] = useState("approved");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(`Demo review recorded as ${decision}. No official committee decision has been saved.`);
  }

  return (
    <div>
      <ResearchPageHeader title="Ethics Committee Review" description="Review an application and record a demonstration decision." />
      <form onSubmit={submitReview} className="max-w-3xl space-y-5 rounded-2xl border bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <label className="block text-sm font-medium">Application<select className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950">{demoEthicsApplications.map((item) => <option key={item.id} value={item.id}>{item.referenceNumber} — {item.projectTitle}</option>)}</select></label>
        <label className="block text-sm font-medium">Review decision<select value={decision} onChange={(e) => setDecision(e.target.value)} className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950"><option value="approved">Approve</option><option value="rejected">Reject</option><option value="under_review">Request revisions</option></select></label>
        <label className="block text-sm font-medium">Committee comments<textarea required value={comment} onChange={(e) => setComment(e.target.value)} rows={5} className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950" placeholder="Record review observations and conditions." /></label>
        <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Record demo review</button>
        {message && <p role="status" className="text-sm text-emerald-600">{message}</p>}
      </form>
    </div>
  );
}
