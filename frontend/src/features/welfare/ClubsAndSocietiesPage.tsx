import { useState } from "react";
import { Users, UsersRound } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import { demoClubs } from "../welfare.data";
import type { StudentClub } from "../welfare.types";

export default function ClubsAndSocietiesPage() {
  const [clubs, setClubs] = useState(demoClubs);
  const [filter, setFilter] = useState("all");

  function toggleJoin(id: string) {
    setClubs((current) =>
      current.map((club) =>
        club.id === id
          ? {
              ...club,
              joined: !club.joined,
              members: club.members + (club.joined ? -1 : 1),
            }
          : club,
      ),
    );
  }

  const visibleClubs = clubs.filter(
    (club) => filter === "all" || club.category === filter,
  );

  const categories = Array.from(new Set(demoClubs.map((club) => club.category)));

  return (
    <div>
      <WelfarePageHeader
        title="Clubs and societies"
        description="Discover student communities, explore activities and manage your sample club memberships."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <UsersRound className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Available communities</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{clubs.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Users className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">My joined clubs</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{clubs.filter((club) => club.joined).length}</p>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        <button onClick={() => setFilter("all")} className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === "all" ? "bg-indigo-600 text-white" : "bg-white text-slate-600 border border-slate-200"}`}>
          All clubs
        </button>
        {categories.map((category) => (
          <button key={category} onClick={() => setFilter(category)} className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === category ? "bg-indigo-600 text-white" : "bg-white text-slate-600 border border-slate-200"}`}>
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visibleClubs.map((club: StudentClub) => (
          <article key={club.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <UsersRound size={22} />
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{club.category}</span>
            </div>
            <h2 className="mt-5 text-lg font-bold text-slate-900">{club.name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{club.description}</p>
            <div className="mt-5 space-y-2 text-sm text-slate-600">
              <p>{club.members} members</p>
              <p>Meeting day: {club.meetingDay}</p>
              <p>Location: {club.location}</p>
            </div>
            <button onClick={() => toggleJoin(club.id)} className={`mt-5 w-full rounded-xl px-4 py-2.5 text-sm font-semibold ${club.joined ? "border border-slate-200 text-slate-700 hover:bg-slate-50" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>
              {club.joined ? "Leave club (demo)" : "Join club (demo)"}
            </button>
          </article>
        ))}
      </div>

      <p className="mt-5 text-xs text-slate-500">
        Membership changes only affect local page state. Actual club registration
        requires student identity verification and club administrator approval.
      </p>
    </div>
  );
}
