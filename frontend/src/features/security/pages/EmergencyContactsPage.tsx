import { PhoneCall } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import EmergencyContactCard from "../components/EmergencyContactCard";
import { SECURITY_EMERGENCY_NOTICE } from "../security.constants";
import { demoEmergencyContacts } from "../security.data";

export default function EmergencyContactsPage() {
  return (
    <div>
      <SecuritySectionHeader
        title="Emergency Contacts"
        description="Institutional contacts for security and medical assistance."
      />
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <PhoneCall className="mt-1 text-amber-700" size={22} />
        <p className="text-sm leading-6 text-amber-900">{SECURITY_EMERGENCY_NOTICE}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {demoEmergencyContacts.map((contact) => (
          <EmergencyContactCard key={contact.id} contact={contact} />
        ))}
      </div>
      <p className="mt-5 text-xs text-slate-500">
        Contact details are illustrative examples and must be replaced with verified institutional numbers.
      </p>
    </div>
  );
}
