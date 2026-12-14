import { Building2, CreditCard, Smartphone } from "lucide-react";

interface Props {
  method: "mpesa" | "bank" | "card";
  selected: boolean;
  onSelect: () => void;
}

const methodContent = {
  mpesa: {
    title: "M-Pesa",
    description: "Mobile money payment",
    icon: Smartphone,
  },
  bank: {
    title: "Bank Transfer",
    description: "Direct bank payment",
    icon: Building2,
  },
  card: {
    title: "Debit / Credit Card",
    description: "Card payment",
    icon: CreditCard,
  },
};

export default function PaymentMethodCard({
  method,
  selected,
  onSelect,
}: Props) {
  const item = methodContent[method];
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${
        selected
          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
        <Icon size={24} />
      </div>

      <div className="flex-1">
        <p className="font-bold text-slate-900">{item.title}</p>
        <p className="mt-1 text-xs text-slate-500">
          {item.description}
        </p>
      </div>

      <span
        className={`h-5 w-5 rounded-full border-2 ${
          selected
            ? "border-blue-600 bg-blue-600 ring-4 ring-blue-100"
            : "border-slate-300"
        }`}
      />
    </button>
  );
}
