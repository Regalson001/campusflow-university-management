import { useMemo, useState } from "react";
import { libraryMembers as initialMembers } from "../library.data";
import type { LibraryMember } from "../library.types";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function LibraryMembersPage() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => members.filter((member) =>
      `${member.name} ${member.admissionNumber} ${member.email}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
    [members, search],
  );

  function toggleMember(id: string) {
    setMembers((current) =>
      current.map((member) =>
        member.id === id
          ? {
              ...member,
              membershipStatus: member.membershipStatus === "active" ? "suspended" : "active",
            }
          : member,
      ),
    );
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Library members"
        description="View membership records and manage sample member access status."
      />

      <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search members..." className="w-full max-w-lg rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm" />

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-5 py-4">Member</th><th className="px-5 py-4">ID</th><th className="px-5 py-4">Role</th><th className="px-5 py-4">Active loans</th><th className="px-5 py-4">Outstanding fine</th><th className="px-5 py-4">Membership</th><th className="px-5 py-4">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((member) => (
              <tr key={member.id}>
                <td className="px-5 py-4"><p className="font-semibold">{member.name}</p><p className="text-xs text-slate-500">{member.email}</p></td>
                <td className="px-5 py-4 text-slate-600">{member.admissionNumber}</td>
                <td className="px-5 py-4 capitalize">{member.role}</td>
                <td className="px-5 py-4">{member.activeLoans}</td>
                <td className="px-5 py-4">KES {member.outstandingFine.toLocaleString("en-KE")}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${member.membershipStatus === "active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                    {member.membershipStatus}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button onClick={() => toggleMember(member.id)} className="text-xs font-semibold text-indigo-600">
                    {member.membershipStatus === "active" ? "Suspend" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
