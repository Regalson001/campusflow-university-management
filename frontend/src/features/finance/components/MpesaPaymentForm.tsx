import { useState } from "react";
import { Smartphone } from "lucide-react";
import { formatCurrency } from "../finance.utils";

interface Props {
  amount: number;
  onSubmit: (phoneNumber: string) => void;
  loading?: boolean;
}

export default function MpesaPaymentForm({
  amount,
  onSubmit,
  loading = false,
}: Props) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalized = phone.replace(/\s+/g, "");

    if (!/^(?:2547\d{8}|07\d{8}|01\d{8})$/.test(normalized)) {
      setError("Enter a valid Kenyan mobile number.");
      return;
    }

    setError("");
    onSubmit(normalized);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
          <Smartphone size={24} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            Pay using M-Pesa
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Enter the mobile number to use for payment.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="mpesa-phone"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          M-Pesa phone number
        </label>

        <input
          id="mpesa-phone"
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="07XX XXX XXX"
          autoComplete="tel"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />

        {error && (
          <p role="alert" className="mt-2 text-xs text-red-600">
            {error}
          </p>
        )}
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-4">
        <p className="text-xs text-slate-500">Amount to pay</p>
        <p className="mt-1 text-2xl font-bold text-slate-950">
          {formatCurrency(amount)}
        </p>
      </div>

      <button
        type="submit"
        disabled={loading || amount <= 0}
        className="mt-6 w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Preparing request..." : "Continue to M-Pesa"}
      </button>

      <p className="mt-4 text-xs leading-5 text-slate-400">
        Demonstration interface only. No real STK Push request is sent
        by this component.
      </p>
    </form>
  );
}
