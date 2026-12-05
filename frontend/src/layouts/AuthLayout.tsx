
import { Link, Outlet } from "react-router-dom";
import { ArrowLeft, GraduationCap, ShieldCheck } from "lucide-react";

export default function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-slate-950 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <Link to="/" className="relative z-10 inline-flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-white">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            CampusFlow
          </span>
        </Link>

        <div className="relative z-10 max-w-xl py-12">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-indigo-200">
            <ShieldCheck className="h-4 w-4" />
            A smarter campus experience
          </span>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight xl:text-6xl">
            Your university.
            <span className="block text-indigo-300">One connected</span>
            experience.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Access learning, academic services, campus updates and university
            resources through one simple digital platform.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-bold">01</p>
              <p className="mt-1 text-xs text-slate-400">Learn</p>
            </div>
            <div>
              <p className="text-2xl font-bold">02</p>
              <p className="mt-1 text-xs text-slate-400">Connect</p>
            </div>
            <div>
              <p className="text-2xl font-bold">03</p>
              <p className="mt-1 text-xs text-slate-400">Progress</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-500">
          © {new Date().getFullYear()} CampusFlow. University platform.
        </p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="mb-10 flex items-center justify-between lg:justify-end">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to website
          </Link>
          <Link to="/" className="font-extrabold tracking-tight text-slate-900 lg:hidden">
            Campus<span className="text-indigo-600">Flow</span>
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center pb-12">
          <Outlet />
        </div>

        <p className="pt-6 text-center text-xs text-slate-400">
          Secure access to your university workspace
        </p>
      </section>
    </main>
  );
}
