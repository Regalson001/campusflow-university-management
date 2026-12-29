import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { demoStaff } from "../hr.data";
import { HR_DEPARTMENTS, EMPLOYMENT_TYPES } from "../hr.constants";
import type { StaffMember, EmploymentType } from "../hr.types";
import StaffCard from "../components/StaffCard";
import HRPageHeader from "../components/HRPageHeader";

export default function StaffDirectoryPage() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState(demoStaff);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState(HR_DEPARTMENTS[0]);
  const [employmentType, setEmploymentType] = useState<EmploymentType>("permanent");

  const filtered = useMemo(() => staff.filter((item) => {
    const full = `${item.firstName} ${item.lastName}`.toLowerCase();
    const matchesSearch = full.includes(search.toLowerCase()) ||
      item.staffNumber.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (department === "all" || item.department === department);
  }), [staff, search, department]);

  function addStaff(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parts = name.trim().split(/\s+/);
    const newStaff: StaffMember = {
      id: `STF-${Date.now()}`,
      staffNumber: `EMP-${Date.now().toString().slice(-6)}`,
      firstName: parts[0],
      lastName: parts.slice(1).join(" ") || "Staff",
      email,
      phone: "Not provided",
      department: selectedDepartment,
      position,
      employmentType,
      status: "active",
      joiningDate: new Date().toISOString().slice(0, 10),
      salary: 0,
      manager: "To be assigned",
      location: "Main Campus",
    };
    setStaff((current) => [newStaff, ...current]);
    setName("");
    setEmail("");
    setPosition("");
    setShowForm(false);
  }

  return (
    <div className="space-y-6">
      <HRPageHeader
        title="Staff Directory"
        description="Browse university employees and maintain staff directory records."
        action={<button onClick={() => setShowForm((value) => !value)} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"><Plus size={17} /> Add staff</button>}
      />

      {showForm && (
        <form onSubmit={addStaff} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="rounded-lg border p-3 text-sm" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="rounded-lg border p-3 text-sm" />
          <input required value={position} onChange={(e) => setPosition(e.target.value)} placeholder="Job title" className="rounded-lg border p-3 text-sm" />
          <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)} className="rounded-lg border p-3 text-sm">
            {HR_DEPARTMENTS.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={employmentType} onChange={(e) => setEmploymentType(e.target.value as EmploymentType)} className="rounded-lg border p-3 text-sm">
            {EMPLOYMENT_TYPES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
          <div className="flex gap-2">
            <button className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">Save staff record</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border px-4 py-3 text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-3 rounded-2xl border bg-white p-4 md:grid-cols-2">
        <div className="relative">
          <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or staff number..." className="w-full rounded-xl border py-3 pl-10 pr-3 text-sm" />
        </div>
        <select value={department} onChange={(e) => setDepartment(e.target.value)} className="rounded-xl border px-3 py-3 text-sm">
          <option value="all">All departments</option>
          {HR_DEPARTMENTS.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      <p className="text-sm text-slate-500">{filtered.length} staff records found</p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((staffMember) => (
          <StaffCard key={staffMember.id} staff={staffMember} onView={(id) => navigate(`/admin/hr/staff/${id}`)} />
        ))}
      </div>
    </div>
  );
}
