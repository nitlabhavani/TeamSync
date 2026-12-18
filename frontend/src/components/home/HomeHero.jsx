import { Link } from "@/lib/router-compat";
import {
  ArrowRight,
  CheckCircle2,
  FolderArchive,
  GitPullRequest,
  MessageSquare,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ROUTES } from "../../utils/constants";

const HERO_TASKS = [
  {
    title: "Auth & JWT Middleware",
    status: "Completed",
    owner: "AV",
    tone: "text-cyan-700 bg-cyan-50 border-cyan-200 dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-400/20",
  },
  {
    title: "MongoDB Schema & Seeding",
    status: "Guide Review",
    owner: "RP",
    tone: "text-violet-700 bg-violet-50 border-violet-200 dark:text-violet-300 dark:bg-violet-500/10 dark:border-violet-400/20",
  },
  {
    title: "Calendar & Meeting Sync",
    status: "In Progress",
    owner: "NK",
    tone: "text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-300 dark:bg-blue-500/10 dark:border-blue-400/20",
  },
];

const HERO_ACTIVITY = [
  { actor: "Aisha Verma", action: "submitted auth-api.zip", meta: "PASS · 100% specs", dot: "bg-cyan-500 dark:bg-cyan-400" },
  { actor: "Dr. Meera Rao", action: "approved Schema Design", meta: "2m ago", dot: "bg-violet-500 dark:bg-violet-400" },
  { actor: "Team Solaris", action: "started audio sprint sync", meta: "3 active", dot: "bg-blue-500 dark:bg-blue-400" },
];

const HomeHero = ({ user, workspaceRoute }) => {
  const startRoute = user ? workspaceRoute : ROUTES.SIGNUP;

  return (
    <section className="relative overflow-hidden border-b border-[var(--ts-border)] bg-[var(--ts-bg-primary)]">
      {/* Architectural background field */}
      <div className="pointer-events-none absolute inset-0 ts-home-grid opacity-80" />
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-[520px]"
        style={{ background: "var(--ts-hero-glow)" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-28">
        {/* Left editorial column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1 text-xs font-medium text-indigo-700 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" />
            <span>AI-Powered Academic Collaboration</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            Where Student Teams{" "}
            <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-600 dark:from-violet-300 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent">
              Think, Build &amp; Achieve Together.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            Unite Kanban task execution, real-time group chat, WebRTC meetings, and AI progress intelligence in one focused workspace built for student teams and faculty guides.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              to={startRoute}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 hover:-translate-y-0.5"
            >
              <span>{user ? "Open Workspace" : "Start Collaborating"}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:backdrop-blur-md dark:hover:border-white/25 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              Explore Platform
            </a>
          </div>

          {/* Grounded technical baseline strip */}
          <div className="grid grid-cols-3 gap-3 border-t border-[var(--ts-border)] pt-6 text-xs">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Execution</p>
              <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">Kanban + Dependencies</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Intelligence</p>
              <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">AI Verification &amp; Risk</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Sync</p>
              <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">Chat, Calls &amp; Calendar</p>
            </div>
          </div>
        </div>

        {/* Right custom dashboard composition */}
        <div className="lg:col-span-7 relative">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/[0.07] dark:border-white/[0.12] dark:bg-[#0B1120]/90 dark:shadow-2xl dark:shadow-black/60 dark:backdrop-blur-xl">
            {/* Top window bar */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                </div>
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-400">
                  workspace / team-solaris / sprint-04
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {["AV", "RP", "NK"].map((initials, idx) => (
                    <span
                      key={initials}
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full border border-white text-[10px] font-semibold text-white dark:border-[#0B1120] ${
                        idx === 0 ? "bg-violet-600" : idx === 1 ? "bg-blue-600" : "bg-cyan-600"
                      }`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[10px] font-medium text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-500/10 dark:text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" /> Guide Connected
                </span>
              </div>
            </div>

            {/* Inner multi-pane workspace */}
            <div className="grid gap-px bg-slate-200/70 sm:grid-cols-12 dark:bg-white/[0.06]">
              {/* Left Tasks Pane */}
              <div className="bg-white p-4 sm:col-span-7 sm:p-5 space-y-3.5 dark:bg-[#0B1120]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <GitPullRequest className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" /> Active Sprint Tasks
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">4 / 5 on schedule</span>
                </div>

                <div className="space-y-2.5">
                  {HERO_TASKS.map((task) => (
                    <div
                      key={task.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 transition-colors hover:border-indigo-200 hover:bg-slate-50 dark:border-white/[0.07] dark:bg-white/[0.025] dark:hover:border-white/15 dark:hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-slate-400" />
                        <span className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                          {task.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${task.tone}`}>
                          {task.status}
                        </span>
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-[9px] font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300">
                          {task.owner}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Deliverable bundle strip */}
                <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 dark:border-indigo-400/20 dark:bg-indigo-500/[0.07]">
                  <div className="flex items-center gap-2.5">
                    <FolderArchive className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                    <div>
                      <p className="text-xs font-medium text-slate-900 dark:text-slate-100">Master Project Archive</p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        Auto-bundled from verified submissions
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">Ready</span>
                </div>
              </div>

              {/* Right Activity + AI Insight Pane */}
              <div className="bg-slate-50/80 p-4 sm:col-span-5 sm:p-5 flex flex-col justify-between space-y-4 dark:bg-[#080D1A]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <MessageSquare className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" /> Team Activity
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">LIVE</span>
                  </div>
                  <div className="space-y-2.5">
                    {HERO_ACTIVITY.map((ev) => (
                      <div key={ev.actor + ev.action} className="flex items-start gap-2.5">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${ev.dot}`} />
                        <div className="min-w-0">
                          <p className="text-xs text-slate-600 leading-snug dark:text-slate-300">
                            <span className="font-semibold text-slate-900 dark:text-white">{ev.actor}</span> {ev.action}
                          </p>
                          <p className="font-mono text-[10px] text-slate-500 mt-0.5">{ev.meta}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Embedded AI Health Readout */}
                <div className="rounded-xl border border-indigo-200/80 bg-gradient-to-br from-violet-50 via-blue-50/70 to-white p-3.5 dark:border-white/[0.08] dark:from-violet-500/[0.09] dark:via-blue-500/[0.06] dark:to-transparent">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700 dark:text-violet-200">
                      <TrendingUp className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-300" /> AI Collaboration Score
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">92%</span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 dark:from-violet-500 dark:via-blue-400 dark:to-cyan-400" />
                  </div>
                  <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
                    All deliverables aligned · 0 high-risk blockers detected
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
