import { demoApplications } from "../accommodation.data";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function ApplicationTrackingPage() {
  const application = demoApplications[0];

  return (
    <div className="max-w-4xl">
      <AccommodationSectionHeader title="Application tracking" description="Review the current status of your accommodation application." />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Application reference</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">{application.id}</h2>
          </div>
          <ApplicationStatusBadge status={application.status} />
        </div>

        <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div><p className="text-xs text-slate-400">Student</p><p className="mt-1 font-semibold">{application.studentName}</p></div>
          <div><p className="text-xs text-slate-400">Registration number</p><p className="mt-1 font-semibold">{application.studentId}</p></div>
          <div><p className="text-xs text-slate-400">Preferred hostel</p><p className="mt-1 font-semibold">{application.preferredHostel}</p></div>
          <div><p className="text-xs text-slate-400">Room preference</p><p className="mt-1 font-semibold capitalize">{application.preferredRoomType}</p></div>
          <div><p className="text-xs text-slate-400">Date submitted</p><p className="mt-1 font-semibold">{application.submittedAt}</p></div>
          <div><p className="text-xs text-slate-400">Programme</p><p className="mt-1 font-semibold">{application.programme}</p></div>
        </div>

        <div className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
          Your application is being reviewed in this demonstration. Final approval and allocation must be confirmed by the university accommodation office.
        </div>
      </div>
    </div>
  );
}
