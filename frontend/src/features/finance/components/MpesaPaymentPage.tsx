import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { demoStudentFeeAccount } from "../finance.data";
import { calculateOutstandingBalance } from "../finance.utils";
import FinancePageHeader from "../components/FinancePageHeader";
import MpesaPaymentForm from "../components/MpesaPaymentForm";

export default function MpesaPaymentPage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(
    calculateOutstandingBalance(demoStudentFeeAccount),
  );
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  function prepareDemoPayment(phoneNumber: string) {
    setLoading(true);
    setNotice("");

    // Demonstration only. No payment request is sent.
    window.setTimeout(() => {
      setLoading(false);

      navigate("/student/payments/confirmation", {
        state: {
          phoneNumber,
          amount,
          demo: true,
        },
      });
    }, 700);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <Link
        to="/student/fees"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
      >
        <ArrowLeft size={16} />
        Back to fees
      </Link>

      <FinancePageHeader
        title="Make a Payment"
        description="Prepare a mobile money payment towards your university fee account."
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <label
          htmlFor="payment-amount"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Amount to pay (KES)
        </label>

        <input
          id="payment-amount"
          type="number"
          min={1}
          max={calculateOutstandingBalance(demoStudentFeeAccount)}
          value={amount}
          onChange={(event) => {
            setAmount(Number(event.target.value));
            setNotice("");
          }}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-lg font-bold outline-none focus:border-blue-500"
        />

        <p className="mt-2 text-xs text-slate-500">
          Outstanding balance: KES{" "}
          {calculateOutstandingBalance(demoStudentFeeAccount).toLocaleString("en-KE")}
        </p>
      </div>

      {notice && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {notice}
        </p>
      )}

      <MpesaPaymentForm
        amount={amount}
        loading={loading}
        onSubmit={(phone) => {
          const outstanding = calculateOutstandingBalance(
            demoStudentFeeAccount,
          );

          if (!Number.isFinite(amount) || amount <= 0 || amount > outstanding) {
            setNotice("Enter an amount greater than zero and no more than your outstanding balance.");
            return;
          }

          prepareDemoPayment(phone);
        }}
      />

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-blue-900">
        <ShieldCheck size={20} className="mt-0.5 shrink-0" />
        <p className="text-xs leading-5">
          This is a simulated payment flow. It does not contact Safaricom,
          initiate an STK Push, debit a mobile wallet or confirm a real
          payment. Real transactions must be initiated and verified by a
          secure backend integration.
        </p>
      </div>
    </div>
  );
}
