import { useState } from "react";
import { ShieldAlert, Plus } from "lucide-react";
import { demoDisciplinaryRecords } from "../hr.data";
import type { DisciplinaryRecord } from "../hr.types";
import HRPageHeader from "../components/HRPageHeader";

export default function DisciplinaryManagementPage() {
  const [records, setRecords] = useState(demoDisciplinaryRecords);
  const [staffName, setStaffName] = useState("");
  const [caseType, setCaseType] = useState("");
  const [description, setDescription] = useState("");

  function createRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item: DisciplinaryRecord = {
      id: `DIS-${Date.now()}`,
      staffId: "DEMO-STAFF",
      staffName,
      caseType,
      description,
      dateOpened: new Date().toISOString().slice(0, 10),
      status: "open",
    };
    setRecords((current) => [item, ...current]);
    setStaffName("");
    setCaseType("");
    setDescription("");
  }

  function updateStatus(id: string, status: DisciplinaryRecord["status"]) {
    setRecords((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Disciplinary & Grievance Management" description="Maintain restricted case references and track formal HR review stages." />

      <div className="flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        <ShieldAlert size={20} className="shrink-0" />
        <p>Disciplinary information is confidential. This demonstration page does not provide secure case storage, legal workflow controls or restricted access enforcement.</p>
      </div>

      <form onSubmit={createRecord} className="grid gap-3 rounded-2xl border bg-white p-5">
        <h2 className="font-bold">Create case reference</h2>
        <input required value={staffName} onChange={(e) => setStaffName(e.target.value)} placeholder="Employee name" className="rounded-lg border p-3 text-sm" />
        <input required value={caseType} onChange={(e) => setCaseType(e.target.value)} placeholder="Case category" className="rounded-lg border p-3 text-sm" />
        <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Brief case reference description" className="rounded-lg border p-3 text-sm" />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white"><Plus size={16} /> Create record</button>
      </form>

      <div className="space-y-3">
        {records.map((record) => (
          <div key={record.id} className="rounded-2xl border bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-indigo-600">{record.id}</p>
                <h3 className="mt-1 font-bold text-slate-900">{record.staffName}</h3>
                <p className="text-sm text-slate-500">{record.caseType}</p>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold capitalize text-amber-800">{record.status.replace("_", " ")}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">{record.description}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">Opened: {record.dateOpened}</span>
              <select value={record.status} onChange={(e) => updateStatus(record.id, e.target.value as DisciplinaryRecord["status"])} className="rounded-lg border p-2 text-xs">
                <option value="open">Open</option>
                <option value="under_review">Under review</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
