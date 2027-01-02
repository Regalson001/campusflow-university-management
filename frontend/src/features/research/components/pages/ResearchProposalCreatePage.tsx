import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import ResearchPageHeader from "../components/ResearchPageHeader";
import { RESEARCH_CATEGORIES } from "../research.constants";

export default function ResearchProposalCreatePage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <ResearchPageHeader title="Create Research Proposal" description="Prepare a proposal for internal review and funding consideration." />
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-5 rounded-2xl border bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <label className="block text-sm font-medium">Proposal title<input required className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950" placeholder="Enter research title" /></label>
        <label className="block text-sm font-medium">Principal investigator<input required className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950" placeholder="Full name" /></label>
        <label className="block text-sm font-medium">Department<select required className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950">{RESEARCH_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label className="block text-sm font-medium">Funding agency<input required className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950" placeholder="Funding institution" /></label>
        <label className="block text-sm font-medium">Requested funding (KES)<input required min="1" type="number" className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950" placeholder="0" /></label>
        <label className="block text-sm font-medium">Research summary<textarea required rows={5} className="mt-2 w-full rounded-xl border p-3 dark:border-slate-700 dark:bg-slate-950" placeholder="Describe objectives, methodology and expected outcomes." /></label>
        <label className="block text-sm font-medium">Proposal document<input type="file" accept=".pdf,.doc,.docx" className="mt-2 block w-full text-sm" /></label>
        <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Submit for review</button>
        {submitted && <p role="status" className="text-sm text-emerald-600">Demo submission received. It has not been saved to a server.</p>}
        <button type="button" onClick={() => navigate("/admin/research/proposals")} className="ml-3 rounded-xl border px-5 py-3 text-sm">Cancel</button>
      </form>
    </div>
  );
}
