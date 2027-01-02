
import { Award, Users } from "lucide-react";
import { demoParticipants } from "../sustainability.data";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";

export default function StudentParticipationPage() {
  const sorted = [...demoParticipants].sort((a, b) => b.points - a.points);
  const totalPoints = sorted.reduce((sum, participant) => sum + participant.points, 0);

  return (
    <div>
      <SustainabilityPageHeader
        title="Student & Staff Participation"
        description="Recognize campus groups and participants contributing to sustainability activities."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Users className="text-emerald-600" size={24} />
          <p className="mt-3 text-sm text-slate-500">Participating groups</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{sorted.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Award className="text-amber-500" size={24} />
          <p className="mt-3 text-sm text-slate-500">Total sample points</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{totalPoints}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800">
            <tr>
              <th className="px-5 py-4">Rank</th>
              <th className="px-5 py-4">Participant group</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Activity</th>
              <th className="px-5 py-4">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sorted.map((participant, index) => (
              <tr key={participant.id}>
                <td className="px-5 py-4 font-bold text-emerald-700">#{index + 1}</td>
                <td className="px-5 py-4 font-semibold">{participant.name}</td>
                <td className="px-5 py-4">{participant.department}</td>
                <td className="px-5 py-4">{participant.activity}</td>
                <td className="px-5 py-4 font-bold">{participant.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Demonstration leaderboard. Actual participation points should be based on
        verified activity and institution-approved rules.
      </p>
    </div>
  );
}
