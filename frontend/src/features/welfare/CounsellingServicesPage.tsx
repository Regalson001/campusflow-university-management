import { HeartHandshake, LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";
import WelfarePageHeader from "../components/WelfarePageHeader";
import ServiceCard from "../components/ServiceCard";
import { demoServices } from "../welfare.data";

export default function CounsellingServicesPage() {
  const services = demoServices.filter(
    (service) => service.category === "Counselling",
  );

  return (
    <div>
      <WelfarePageHeader
        title="Counselling services"
        description="Explore confidential student counselling and wellbeing support services."
      />

      <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
        <div className="flex items-start gap-3">
          <HeartHandshake className="mt-1 text-indigo-700" />
          <div>
            <h2 className="font-bold text-indigo-950">A supportive space</h2>
            <p className="mt-1 text-sm leading-6 text-indigo-900">
              Counselling appointments should be handled confidentially by
              qualified and authorized personnel. This demonstration page does
              not provide clinical advice or emergency response.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
            <LockKeyhole size={22} />
          </div>
          <h2 className="mt-5 font-bold text-slate-900">Confidential appointment requests</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Request a private appointment through the student support process.
          </p>
          <Link
            to="/student/welfare/counselling/appointments"
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            View appointments
          </Link>
        </article>
      </div>
    </div>
  );
}
