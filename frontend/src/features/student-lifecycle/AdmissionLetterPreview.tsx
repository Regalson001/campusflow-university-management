import type { AdmissionApplication } from "../student-lifecycle.types";
import { programmes } from "../student-lifecycle.data";
import { getProgrammeName } from "../student-lifecycle.utils";

export default function AdmissionLetterPreview({
  application,
}: {
  application: AdmissionApplication;
}) {
  return (
    <article className="mx-auto max-w-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
      <div className="border-b-2 border-indigo-700 pb-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-700 text-xl font-black text-white">
          C
        </div>
        <h1 className="mt-3 text-xl font-black tracking-wide text-slate-900">
          CAMPUSFLOW UNIVERSITY
        </h1>
        <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">
          Office of Admissions
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-between gap-3 text-sm">
        <p>Reference: {application.reference}</p>
        <p>{new Date().toLocaleDateString("en-KE")}</p>
      </div>

      <h2 className="mt-10 text-center text-lg font-bold uppercase">
        Provisional admission offer
      </h2>

      <div className="mt-8 space-y-4 text-sm leading-7 text-slate-700">
        <p>Dear {application.firstName} {application.lastName},</p>
        <p>
          We are pleased to inform you that your application has been marked
          accepted in this CampusFlow demonstration system.
        </p>
        <p>
          Your selected programme is{" "}
          <strong>{getProgrammeName(application.programmeId, programmes)}</strong>.
          The requested intake is <strong>{application.intake}</strong>.
        </p>
        <p>
          This preview is not an official admission letter. The institution
          must verify eligibility, approve the offer and issue an authenticated
          letter through its admissions office.
        </p>
      </div>

      <div className="mt-12 border-t border-slate-200 pt-5 text-sm">
        <p className="font-semibold">Office of Admissions</p>
        <p className="text-slate-500">CampusFlow University — Demonstration Preview</p>
      </div>

      <button
        onClick={() => window.print()}
        className="mt-8 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white print:hidden"
      >
        Print preview
      </button>
    </article>
  );
}
