import {
  Accessibility,
  HeartHandshake,
  HandCoins,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import type { WelfareService } from "../welfare.types";

interface ServiceCardProps {
  service: WelfareService;
  onSelect?: () => void;
}

const icons = {
  "heart-handshake": HeartHandshake,
  stethoscope: Stethoscope,
  accessibility: Accessibility,
  "hand-coins": HandCoins,
};

export default function ServiceCard({
  service,
  onSelect,
}: ServiceCardProps) {
  const Icon = icons[service.iconName as keyof typeof icons] ?? HeartHandshake;

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={23} />
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-indigo-600">
        {service.category}
      </p>
      <h3 className="mt-2 text-lg font-bold text-slate-900">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
        {service.description}
      </p>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">{service.location}</p>
        <p className="mt-1 text-xs font-medium text-slate-700">
          {service.availability}
        </p>
        {onSelect && (
          <button
            type="button"
            onClick={onSelect}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Explore service <ArrowRight size={15} />
          </button>
        )}
      </div>
    </article>
  );
}
