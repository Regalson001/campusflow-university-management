import { useState } from "react";
import { CalendarHeart, Users } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import ProgrammeCard from "../components/ProgrammeCard";
import { demoCampaigns } from "../welfare.data";

export default function WellbeingCampaignsPage() {
  const [campaigns, setCampaigns] = useState(demoCampaigns);
  const [registered, setRegistered] = useState<string[]>([]);

  function register(id: string) {
    if (registered.includes(id)) return;

    setRegistered((current) => [...current, id]);
    setCampaigns((current) =>
      current.map((campaign) =>
        campaign.id === id
          ? { ...campaign, participants: campaign.participants + 1 }
          : campaign,
      ),
    );
  }

  return (
    <div>
      <WelfarePageHeader
        title="Wellbeing campaigns"
        description="Explore campus wellbeing programmes, student awareness activities and community initiatives."
      />

      <div className="mb-6 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-600 p-6 text-white">
        <div className="flex items-center gap-3">
          <CalendarHeart size={28} />
          <div>
            <h2 className="text-xl font-bold">A healthier campus community</h2>
            <p className="mt-1 text-sm text-emerald-100">
              Discover activities and participate in student wellbeing programmes.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-5 flex items-center gap-2 text-sm text-slate-500">
        <Users size={17} />
        {registered.length} demo registrations made in this session
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {campaigns.map((campaign) => (
          <ProgrammeCard
            key={campaign.id}
            campaign={campaign}
            onRegister={() => register(campaign.id)}
          />
        ))}
      </div>

      <p className="mt-5 text-xs text-slate-500">
        Campaign registrations are simulated locally and are not transmitted to
        event organizers.
      </p>
    </div>
  );
}
