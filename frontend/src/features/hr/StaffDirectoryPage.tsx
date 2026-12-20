import { useMemo, useState } from "react";
import { Search, UserPlus } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import StaffTable from "../components/StaffTable";
import { staffMembers, departments } from "../hr.data";
import { filterStaff } from "../hr.utils";

export default function StaffDirectoryPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () => filterStaff(staffMembers, search, department, status),
    [search, department, status],
  );

  return (
    <div>
      <HRSectionHeader title="Staff Directory" description="Search and review employee records across the institution." action={<button className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white"><UserPlus size={17} /> Add employee</button>} />

      <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_210px_180px]">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Search size={17} className="text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, ID, email or job title..." className="w-full py-3 text-sm outline-none" /></div>
        <select value={department} onChange={(event) => setDepartment(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm"><option value="all">All departments</option>{departments.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm"><option value="all">All statuses</option><option value="active">Active</option><option value="on_leave">On leave</option><option value="probation">Probation</option><option value="inactive">Inactive</option></select>
      </div>

      <p className="mb-3 text-sm text-slate-500">{filtered.length} employees found</p>
      <StaffTable staff={filtered} />
    </div>
  );
}
