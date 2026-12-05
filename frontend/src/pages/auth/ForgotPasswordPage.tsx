
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, MailCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { authApi } from "@/services/auth.api";
import { forgotPasswordSchema } from "@/schemas/auth.schema";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const result = forgotPasswordSchema.safeParse({ email });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter a valid email.");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.forgotPassword(result.data.email);
      setMessage(
        response.message ||
          "If an account exists for that address, password reset instructions will be sent.",
      );
    } catch (err) {
      setError(
        typeof err === "object" && err !== null && "message" in err
          ? String(err.message)
          : "Unable to submit your request. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <MailCheck className="h-6 w-6" />
      </span>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
        Reset your password
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Enter the email address associated with your account. If it is
        registered, the configured reset service will send further instructions.
      </p>

      {error && (
        <div role="alert" className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {message && (
        <div role="status" className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <Input
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@university.edu"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <Button type="submit" fullWidth size="lg" loading={loading}>
          Send reset instructions
        </Button>
      </form>

      <Link
        to="/login"
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to sign in
      </Link>
    </div>
  );
}
