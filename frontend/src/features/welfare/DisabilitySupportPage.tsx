import { Accessibility, FileCheck, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import WelfarePageHeader from "../components/WelfarePageHeader";
import { demoAccessibilityRequests } from "../welfare.data";
import WelfareStatusBadge from "../components/WelfareStatusBadge";
import { formatWelfareDate } from "../welfare.utils";

export default function DisabilitySupportPage() {
  const requests = demoAccessibilityRequests.filter(
    (item) => item.studentNumber === "STU/2026/001",
  );

  return (
    <div>
      <WelfarePageHeader
        title="Disability and accessibility support"
        description="Access support services and request reasonable accessibility arrangements."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-indigo-50 p-5">
          <Accessibility className="text-indigo-700" size={27} />
          <h2 className="mt-4 font-bold text-indigo-950">Accessible learning</h2>
          <p className="mt-2 text-sm leading-6 text-indigo-900">
            Request accessible learning materials, classroom arrangements and
            appropriate academic support.
          </p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-5">
          <ShieldCheck className="text-emerald-700" size={27} />
          <h2 className="mt-4 font-bold text-emerald-950">Private support process</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-900">
            Accessibility requests should only be visible to staff authorized
            to coordinate the requested support.
          </p>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">My accessibility requests</h2>
          <p className="mt-1 text-sm text-slate-500">Your sample requests and their progress.</p>
        </div>
        <Link
          to="/student/welfare/accessibility/request"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <FileCheck size={16} /> New request
        </Link>
      </div>

      <div className="space-y-4">
        {requests.map((request) => (
          <article key={request.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">{request.supportType}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Submitted {formatWelfareDate(request.requestedAt)}
                </p>
              </div>
              <WelfareStatusBadge status={request.status} />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{request.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
