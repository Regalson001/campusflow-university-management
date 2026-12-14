import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, Info, Wallet } from "lucide-react";
import { formatCurrency } from "../finance.utils";

interface ConfirmationState {
  phoneNumber?: string;
  amount?: number;
  demo?: boolean;
}

export default function PaymentConfirmationPage() {
  const location = useLocation();
  const state = (location.state ?? {}) as ConfirmationState;

  if (!state.demo) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <Info size={35} className="mx-auto text-blue-600" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">
          No payment confirmation available
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Start a payment from your fee account to view its confirmation screen.
        </p>
        <Link
          to="/student/fees"
          className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white"
        >
          Return to fees
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
        <Wallet size={30} />
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-amber-700">
        Demonstration payment flow
      </p>

      <h1 className="mt-3 text-2xl font-bold text-slate-950">
        Payment request prepared
      </h1>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        The interface has completed its local demonstration step. No real
        M-Pesa request has been sent and no money has been transferred.
      </p>

      <div className="my-7 rounded-2xl bg-slate-50 p-5">
        <p className="text-xs text-slate-500">Demo payment amount</p>
        <p className="mt-2 text-3xl font-bold text-slate-950">
          {formatCurrency(state.amount ?? 0)}
        </p>

        <div className="mt-4 border-t border-slate-200 pt-4">
          <p className="text-xs text-slate-400">Mobile number entered</p>
          <p className="mt-1 font-semibold text-slate-800">
            {state.phoneNumber ?? "Not provided"}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-left text-blue-900">
        <Info size={19} className="mt-0.5 shrink-0" />
        <p className="text-xs leading-5">
          Do not treat this screen as proof of payment. A production
          confirmation must come from the verified payment callback and
          transaction record on the server.
        </p>
      </div>

      <Link
        to="/student/fees"
        className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
      >
        Return to fee account
      </Link>
    </div>
  );
}
