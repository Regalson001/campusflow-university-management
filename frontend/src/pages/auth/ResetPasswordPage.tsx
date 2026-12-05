
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { api } from "@/services/api";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("This password reset link is missing its token.");
      return;
    }

    if (password.length < 8) {
      setError("Your new password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await api.post(
        "/auth/reset-password",
        { token, newPassword: password },
        { authenticated: false },
      );
      setSuccess(true);
    } catch (err) {
      setError(
        typeof err === "object" && err !== null && "message" in err
          ? String(err.message)
          : "Unable to reset your password. Request a new reset link.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <LockKeyhole className="h-6 w-6" />
      </span>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
        Choose a new password
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Create a new password for your CampusFlow account.
      </p>

      {success ? (
        <div className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="font-semibold text-emerald-800">Password updated</p>
          <p className="mt-1 text-sm text-emerald-700">
            Your password has been changed. You can now sign in.
          </p>
          <Link to="/login" className="mt-4 inline-block text-sm font-bold text-emerald-800 underline">
            Go to sign in
          </Link>
        </div>
      ) : (
        <>
          {error && (
            <div role="alert" className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <Input
              label="New password"
              type="password"
              name="newPassword"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <Input
              label="Confirm new password"
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Enter the password again"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
            <Button type="submit" fullWidth size="lg" loading={loading}>
              Update password
            </Button>
          </form>
        </>
      )}

      <Link
        to="/login"
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>
    </div>
  );
}
