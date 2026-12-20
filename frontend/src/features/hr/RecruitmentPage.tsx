import { useState } from "react";
import { BriefcaseBusiness, MapPin, CalendarDays } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import { jobVacancies } from "../hr.data";
import { formatHRDate } from "../hr.utils";

export default function RecruitmentPage() {
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");

  const vacancies = jobVacancies.filter((job) =>
    filter === "all" || job.status === filter,
  );

  return (
    <div>
      <HRSectionHeader title="Recruitment & Vacancies" description="Manage institutional job openings and monitor recruitment activity." />

      <div className="mb-5 flex flex-wrap gap-2">
        {["all", "open", "closed", "on_hold"].map((status) => (
          <button key={status} onClick={() => setFilter(status)} className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize ${filter === status ? "bg-blue-700 text-white" : "border border-slate-200 bg-white text-slate-600"}`}>
            {status.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {vacancies.map((job) => (
          <article key={job.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><BriefcaseBusiness size={22} /></div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-600">{job.id}</p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">{job.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">{job.department} · {job.employmentType}</p>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${job.status === "open" ? "bg-emerald-50 text-emerald-700" : job.status === "closed" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-700"}`}>{job.status.replace("_", " ")}</span>
            </div>

            <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 text-sm text-slate-500 sm:grid-cols-3">
              <p className="flex items-center gap-2"><MapPin size={15} /> {job.location}</p>
              <p className="flex items-center gap-2"><CalendarDays size={15} /> Closes {formatHRDate(job.closingDate)}</p>
              <p>{job.applications} sample applications</p>
            </div>

            <button onClick={() => setMessage(`${job.title}: recruitment action is a frontend demonstration.`)} className="mt-4 rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">Manage vacancy</button>
          </article>
        ))}
      </div>
      {message && <p role="status" className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-800">{message}</p>}
    </div>
  );
}
