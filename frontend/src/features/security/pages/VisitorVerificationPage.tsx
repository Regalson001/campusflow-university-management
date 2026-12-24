import { useState } from "react";
import { Search } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import VisitorCard from "../components/VisitorCard";
import { demoVisitors } from "../security.data";
import type { VisitorRecord } from "../security.types";

export default function VisitorVerificationPage() {
  const [visitors, setVisitors] = useState<VisitorRecord[]>(demoVisitors);
  const [search, setSearch] = useState("");

  function checkIn(id: string) {
    setVisitors((current) =>
      current.map((visitor) =>
        visitor.id === id
          ? { ...visitor, status: "checked_in" }
          : visitor,
      ),
    );
  }

  function checkOut(id: string) {
    setVisitors((current) =>
      current.map((visitor) =>
        visitor.id === id
          ? { ...visitor, status: "checked_out" }
          : visitor,
      ),
    );
  }

  const filtered = visitors.filter((visitor) =>
    `${visitor.fullName} ${visitor.identificationReference} ${visitor.destination}`
      .toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <SecuritySectionHeader title="Visitor Verification" description="Review expected visitors and manage sample check-in and check-out records." />

      <div className="mb-6 flex items-center gap-2 rounded-xl border bg-white px-3">
        <Search size={17} className="text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full py-3 text-sm outline-none" placeholder="Search visitor records..." />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((visitor) => (
          <VisitorCard key={visitor.id} visitor={visitor} onCheckIn={checkIn} onCheckOut={checkOut} />
        ))}
      </div>

      <p className="mt-5 text-xs text-slate-500">
        This is not an identity verification system. Real visitor verification must follow institutional privacy and security procedures.
      </p>
    </div>
  );
}
