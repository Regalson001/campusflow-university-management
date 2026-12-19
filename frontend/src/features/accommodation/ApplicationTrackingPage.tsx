import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";
import { accommodationApplications } from "../accommodation.data";
import { formatAccommodationDate } from "../accommodation.utils";

export default function ApplicationTrackingPage() {
  const applications = accommodationApplications.filter((item) => item.studentId === "CS/2026/001");

  return (
    <div>
      <AccommodationSectionHeader title="Application Status" description="Review the status of your accommodation applications." />
      <div className="space-y-4">
        {applications.map((application) => (
          <article key={application.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{application.id}</p>
                <h2 className="mt-2 text-lg font-bold text-slate-900">{application.preferredHostel}</h2>
                <p className="mt-1 text-sm text-slate-500">{application.semester}</p>
              </div>
              <ApplicationStatusBadge status={application.status} />
            </div>
            <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
              <div><p className="text-xs text-slate-500">Preferred room</p><p className="mt-1 font-semibold capitalize text-slate-800">{application.preferredRoomType}</p></div>
              <div><p className="text-xs text-slate-500">Submitted</p><p className="mt-1 font-semibold text-slate-800">{formatAccommodationDate(application.submittedAt)}</p></div>
              <div><p className="text-xs text-slate-500">Programme</p><p className="mt-1 font-semibold text-slate-800">{application.programme}</p></div>
            </div>
            {application.notes && <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{application.notes}</p>}
          </article>
        ))}
        {applications.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">You have no sample applications yet.</p>}
      </div>
    </div>
  );
}
