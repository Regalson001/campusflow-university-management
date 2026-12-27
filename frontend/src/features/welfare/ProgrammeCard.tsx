import { CalendarDays, MapPin, Users } from "lucide-react";
import type { WellbeingCampaign } from "../welfare.types";
import { formatWelfareDate } from "../welfare.utils";
import WelfareStatusBadge from "./WelfareStatusBadge";

interface ProgrammeCardProps {
  campaign: WellbeingCampaign;
  onRegister?: () => void;
}

export default function ProgrammeCard({
  campaign,
  onRegister,
}: ProgrammeCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {campaign.category}
        </span>
        <WelfareStatusBadge status={campaign.status} />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">
        {campaign.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        {campaign.description}
      </p>
      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <CalendarDays size={16} />
          {formatWelfareDate(campaign.startDate)} – {formatWelfareDate(campaign.endDate)}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={16} /> {campaign.location}
        </p>
        <p className="flex items-center gap-2">
          <Users size={16} /> {campaign.participants} participants
        </p>
      </div>
      {onRegister && campaign.status !== "completed" && (
        <button
          type="button"
          onClick={onRegister}
          className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Register interest
        </button>
      )}
    </article>
  );
}
