import { useState } from "react";
import { Plus, BriefcaseBusiness } from "lucide-react";
import { demoApplications } from "../hr.data";
import type { RecruitmentApplication } from "../hr.types";
import HRPageHeader from "../components/HRPageHeader";

export default function RecruitmentPage() {
  const [applications, setApplications] = useState(demoApplications);
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [applicant, setApplicant] = useState("");
  const [email, setEmail] = useState("");

  function addApplication(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const record: RecruitmentApplication = {
      id: `APP-${Date.now()}`,
      applicantName: applicant,
      email,
      position,
      department,
      appliedAt: new Date().toISOString().slice(0, 10),
      status: "received",
    };
    setApplications((current) => [record, ...current]);
    setPosition("");
    setDepartment("");
    setApplicant("");
    setEmail("");
  }

  function changeStatus(id: string, status: RecruitmentApplication["status"]) {
    setApplications((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Recruitment & Applications" description="Track recruitment applications and manage candidate progress." />

      <form onSubmit={addApplication} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Add candidate application</h2>
        <input required value={applicant} onChange={(e) => setApplicant(e.target.value)} placeholder="Applicant full name" className="rounded-lg border p-3 text-sm" />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Applicant email" className="rounded-lg border p-3 text-sm" />
        <input required value={position} onChange={(e) => setPosition(e.target.value)} placeholder="Position applied for" className="rounded-lg border p-3 text-sm" />
        <input required value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" className="rounded-lg border p-3 text-sm" />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white md:col-span-2"><Plus size={16} /> Add application</button>
      </form>

      <div className="space-y-3">
        {applications.map((item) => (
          <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><BriefcaseBusiness size={20} /></div>
              <div>
                <p className="font-bold text-slate-900">{item.applicantName}</p>
                <p className="text-sm text-slate-500">{item.position} · {item.department}</p>
                <p className="text-xs text-slate-400">{item.email} · {item.appliedAt}</p>
              </div>
            </div>
            <select value={item.status} onChange={(e) => changeStatus(item.id, e.target.value as RecruitmentApplication["status"])} className="rounded-lg border px-3 py-2 text-sm capitalize">
              {["received", "shortlisted", "interview", "offered", "rejected"].map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
