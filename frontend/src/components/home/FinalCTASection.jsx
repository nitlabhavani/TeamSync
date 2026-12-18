import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "../../utils/constants";

const FinalCTASection = ({ user, workspaceRoute }) => {
  return (
    <section className="relative overflow-hidden bg-[var(--ts-bg-secondary)] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{ background: "var(--ts-cta-glow)" }}
      />

      <div className="ts-reveal relative mx-auto max-w-4xl px-5 text-center sm:px-8 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
          Ready When Your Team Is
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Build clearer projects. Ship together with confidence.
        </h2>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Bring your student team and faculty guide into one structured workspace for tasks, chat, meetings, and AI-backed project insights.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            to={user ? workspaceRoute : ROUTES.SIGNUP}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 hover:-translate-y-0.5"
          >
            <span>{user ? "Go to Workspace" : "Start Collaborating"}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          {!user && (
            <Link
              to={ROUTES.LOGIN}
              className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/25 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
