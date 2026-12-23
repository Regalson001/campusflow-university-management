import { Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import type { EmergencyContact } from "../security.types";

export default function EmergencyContactCard({
  contact,
}: {
  contact: EmergencyContact;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
          <ShieldCheck size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-slate-900">{contact.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{contact.role}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm">
        <a href={`tel:${contact.phone}`} className="flex items-center gap-2 font-semibold text-blue-700">
          <Phone size={16} /> {contact.phone}
        </a>
        {contact.email && (
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-slate-600">
            <Mail size={16} /> {contact.email}
          </a>
        )}
        <p className="flex items-center gap-2 text-slate-500">
          <Clock size={16} /> {contact.availability}
        </p>
      </div>
    </article>
  );
}
