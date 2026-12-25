import { useMemo, useState } from "react";
import { Download, Plus, Search, Users } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatCard from "../components/HRStatCard";
import StaffTable from "../components/StaffTable";
import { demoStaff } from "../hr.data";

export default function StaffDirectoryPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");

  const departments = Array.from(new Set(demoStaff.map((s) => s.departmentName)));

  const filteredStaff = useMemo(() => {
    return demoStaff.filter((staff) => {
      const query = search.toLowerCase();
      const matchesSearch =
        `${staff.firstName} ${staff.lastName} ${staff.employeeNumber} ${staff.email}`
          .toLowerCase()
          .includes(query);
      return (
        matchesSearch &&
        (department === "all" || staff.departmentName === department) &&
        (status === "all" || staff.status === status)
      );
    });
  }, [search, department, status]);

  function exportStaff() {
    const headers = ["Employee Number", "Name", "Email", "Department", "Position", "Status"];
    const rows = filteredStaff.map((s) => [
      s.employeeNumber,
      `${s.firstName} ${s.lastName}`,
      s.email,
      s.departmentName,
      s.position,
      s.status,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "campusflow-staff-directory.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <HRPageHeader
        title="Staff directory"
        description="Search and review employee profiles, departments and employment status."
        action={
          <div className="flex flex-wrap gap-2">
            <button onClick={exportStaff} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700">
              <Download size={16} /> Export CSV
            </button>
            <button onClick={() => window.alert("Connect the staff creation form to the backend in the next integration phase.")} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
              <Plus size={16} /> Add staff
            </button>
          </div>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <HRStatCard label="All staff" value={demoStaff.length} detail="Records in this demo" icon={Users} />
        <HRStatCard label="Active staff" value={demoStaff.filter((s) => s.status === "active").length} detail="Active demo records" icon={Users} tone="emerald" />
      </div>

      <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <div className="relative">
          <Search size={17} className="absolute left-3 top-3 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, ID or email..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500" />
        </div>
        <select value={department} onChange={(e) => setDepartment(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
          <option value="all">All departments</option>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="on_leave">On leave</option>
          <option value="probation">Probation</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <p className="mb-3 text-sm text-slate-500">Showing {filteredStaff.length} employee records</p>
      <StaffTable staff={filteredStaff} />
    </div>
  );
}
