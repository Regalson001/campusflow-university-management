import { AlertTriangle, PhoneCall, ShieldAlert } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import { Link } from "react-router-dom";

export default function EmergencyAssistancePage() {
  return (
    <div>
      <WelfarePageHeader
        title="Emergency student assistance"
        description="Find guidance for urgent campus support situations and access the appropriate institutional contact channels."
      />

      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-1 text-rose-700" size={27} />
          <div>
            <h2 className="text-xl font-bold text-rose-950">Immediate danger or medical emergency?</h2>
            <p className="mt-3 text-sm leading-6 text-rose-900">
              This web portal is not an emergency response service. If you or
              another person is in immediate danger, contact local emergency
              services or go to the nearest appropriate emergency facility.
              Do not wait for an online form to be reviewed.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <PhoneCall className="text-indigo-600" size={25} />
          <h2 className="mt-4 font-bold text-slate-900">Institutional emergency contacts</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Use the institution's verified security, health centre or student
            affairs contact details. The current demo does not contain verified
            phone numbers.
          </p>
          <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm font-medium text-slate-600">
            Contact directory integration required.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <ShieldAlert className="text-indigo-600" size={25} />
          <h2 className="mt-4 font-bold text-slate-900">Non-emergency assistance</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            For non-immediate student welfare needs, submit a support request
            so the appropriate university office can review it.
          </p>
          <Link to="/student/welfare/requests" className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
            Open support request
          </Link>
        </section>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-slate-900">Before publishing this page</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
          <li>Verify and publish the institution's emergency telephone contacts.</li>
          <li>Confirm the responsible campus security and health service teams.</li>
          <li>Define escalation and response procedures.</li>
          <li>Ensure emergency information remains accessible on mobile devices.</li>
        </ul>
      </div>
    </div>
  );
}
