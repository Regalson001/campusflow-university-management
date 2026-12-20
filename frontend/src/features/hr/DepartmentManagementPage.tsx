import { useState } from "react";
import { Plus } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import DepartmentCard from "../components/DepartmentCard";
import { departments } from "../hr.data";

export default function DepartmentManagementPage() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function submit() {
    if (!name.trim()) {
      setMessage("Enter a department name.");
      return;
    }
    setMessage("Demo department form completed. Connect the backend to create an official department record.");
    setName("");
    setShowForm(false);
  }

  return (
    <div>
      <HRSectionHeader title="Department Management" description="View organisational units, department heads and workforce distribution." action={<button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white"><Plus size={17} /> Add department</button>} />

      {showForm && <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5"><label className="block text-sm text-slate-600">Department name<input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="Enter department name" /></label><button onClick={submit} className="mt-3 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Save demo department</button>{message && <p role="status" className="mt-2 text-sm text-blue-700">{message}</p>}</div>}

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">{departments.map((department) => <DepartmentCard key={department.id} department={department} />)}</div>
    </div>
  );
}
