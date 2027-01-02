
import { useState } from "react";
import { demoCampaigns } from "../sustainability.data";
import type { SustainabilityCampaign } from "../sustainability.types";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import SustainabilityStatusBadge from "../components/SustainabilityStatusBadge";

export default function SustainabilityCampaignsPage() {
  const [campaigns, setCampaigns] = useState(demoCampaigns);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function createCampaign() {
    if (!title.trim() || !description.trim()) return;

    const campaign: SustainabilityCampaign = {
      id: `CAM-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      category: "General sustainability",
      startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date().toISOString().slice(0, 10),
      participants: 0,
      status: "planned",
    };

    setCampaigns((current) => [campaign, ...current]);
    setTitle("");
    setDescription("");
  }

  return (
    <div>
      <SustainabilityPageHeader
        title="Sustainability Campaigns"
        description="Create and coordinate environmental awareness, conservation and green campus campaigns."
      />

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 font-bold text-slate-900 dark:text-white">Create campaign</h2>
        <div className="grid gap-3">
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Campaign title" className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Campaign description" rows={3} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
          <button onClick={createCampaign} className="w-fit rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white">Create demo campaign</button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {campaigns.map((campaign) => (
          <article key={campaign.id} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">{campaign.category}</span>
              <SustainabilityStatusBadge status={campaign.status} />
            </div>
            <h2 className="mt-4 font-bold text-slate-900 dark:text-white">{campaign.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{campaign.description}</p>
            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800">
              <p>{campaign.startDate} — {campaign.endDate}</p>
              <p className="mt-2">{campaign.participants} participants</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
