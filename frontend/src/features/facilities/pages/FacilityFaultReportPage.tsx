import { useState } from "react";
import type { FormEvent } from "react";
import { AlertTriangle, Send } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoBuildings } from "../facilities.data";

export default function FacilityFaultReportPage() {
  const [title, setTitle] = useState("");
  const [buildingId, setBuildingId] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Electrical");
  const [priority, setPriority] = useState("medium");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !buildingId || !location.trim() || !description.trim()) {
      return;
    }

    // Demo confirmation only. No report is saved or sent to a maintenance team.
    setSubmitted(true);
  }

  return (
    <div>
      <FacilitiesPageHeader
        title="Report a facility fault"
        description="Submit details of a building fault, damaged facility or maintenance concern."
        eyebrow="Campus support"
      />

      {submitted ? (
        <div className="max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <AlertTriangle className="text-emerald-700" size={26} />
          <h2 className="mt-3 text-lg font-bold text-emerald-950">
            Demo report prepared
          </h2>
          <p className="mt-2 text-sm leading-6 text-emerald-800">
            Your form has been validated locally. It has not been saved, submitted
            to the university or sent to a maintenance team.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setTitle("");
              setBuildingId("");
              setLocation("");
              setDescription("");
            }}
            className="mt-5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Prepare another report
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Fault title
            </label>
            <input
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Damaged classroom lighting"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-400"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Building
              </label>
              <select
                required
                value={buildingId}
                onChange={(event) => setBuildingId(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option value="">Select building</option>
                {demoBuildings.map((building) => (
                  <option key={building.id} value={building.id}>
                    {building.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Exact location
              </label>
              <input
                required
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Room, floor or area"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Fault category
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                {["Electrical", "Plumbing", "Furniture", "Structural", "Cleaning", "Internet and connectivity", "Other"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Priority
              </label>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Describe the fault
            </label>
            <textarea
              required
              rows={5}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Explain what happened and any relevant details..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-400"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Send size={16} /> Validate demo report
          </button>
        </form>
      )}
    </div>
  );
}
