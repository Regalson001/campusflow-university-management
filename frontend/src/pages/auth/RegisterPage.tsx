
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth, getRoleHome } from "@/context/AuthContext";
import { registerSchema } from "@/schemas/auth.schema";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const result = registerSchema.safeParse(form);

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Check your information.");
      return;
    }

    setLoading(true);

    try {
      const newUser = await register({
        firstName: result.data.firstName,
        lastName: result.data.lastName,
        email: result.data.email,
        password: result.data.password,
        role: "student",
      });

      navigate(getRoleHome(newUser.role), { replace: true });
    } catch (err) {
      setError(
        typeof err === "object" && err !== null && "message" in err
          ? String(err.message)
          : "Account creation failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold text-indigo-600">
          Join the campus community
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Create your account
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Set up your student profile to get started.
        </p>
      </div>

      {error && (
        <div role="alert" className="mb-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="First name"
            name="firstName"
            autoComplete="given-name"
            placeholder="First name"
            value={form.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
            required
          />
          <Input
            label="Last name"
            name="lastName"
            autoComplete="family-name"
            placeholder="Last name"
            value={form.lastName}
            onChange={(event) => updateField("lastName", event.target.value)}
            required
          />
        </div>

        <Input
          label="University email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@university.edu"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          hint="Use at least 8 characters, one uppercase letter and one number."
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          required
        />

        <Input
          label="Confirm password"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={(event) => updateField("confirmPassword", event.target.value)}
          required
        />

        <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-500">
          <input
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          I agree to the university's terms of use and acknowledge its privacy
          policy.
        </label>

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={loading}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          Create student account
        </Button>
      </form>

      <div className="mt-6 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-800">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
        Staff and administrator accounts should be provisioned through
        university administration.
      </div>

      <p className="mt-7 text-center text-sm text-slate-500">
        Already registered?{" "}
        <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-700">
          Sign in
        </Link>
      </p>
    </div>
  );
}
