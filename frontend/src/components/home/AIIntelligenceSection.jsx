import { useState } from "react";
import { Cpu, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";

const INTELLIGENCE_MODES = [
  {
    id: "verification",
    label: "Task & ZIP Verification",
    icon: Sparkles,
    summary:
      "Every submitted ZIP archive is checked against task scope and project context—showing clear satisfied vs missing requirements so students know exactly what to fix.",
    signals: ["Task Scope", "Uploaded ZIP", "Project Context"],
    outputTitle: "Clear Pass / Revision Guidance",
    outputMetric: "Requirement Alignment · Missing Files List",
  },
  {
    id: "performance",
    label: "Participation & Velocity",
    icon: TrendingUp,
    summary:
      "Aggregates persisted task completions, on-time delivery, and peer review scores into transparent contribution profiles for both students and faculty guides.",
    signals: ["Completed Tasks", "On-Time Rate", "Peer Reviews"],
    outputTitle: "Balanced Team Contribution Index",
    outputMetric: "Individual Progress · Sprint Momentum",
  },
  {
    id: "risk",
    label: "Early Risk Radar",
    icon: ShieldAlert,
    summary:
      "Detects stalled tasks, overdue deadlines, and blocked dependencies early so teams can intervene days before final project submission.",
    signals: ["Due Deadlines", "Task History", "Activity Gaps"],
    outputTitle: "Actionable Risk Warnings",
    outputMetric: "Severity Level · Recommended Action",
  },
];

const AIIntelligenceSection = () => {
  const [selectedId, setSelectedId] = useState("verification");
  const active = INTELLIGENCE_MODES.find((m) => m.id === selectedId) || INTELLIGENCE_MODES[0];

  return (
    <section id="about" className="scroll-mt-20 border-b border-[var(--ts-border)] bg-[var(--ts-bg-primary)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="ts-reveal grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative + Interactive Lens Switcher */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                AI Intelligence Layer
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Clarity into progress, risks, and real contribution.
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                Instead of noisy dashboards, TeamSync AI synthesizes workspace activity into clear answers for students and early intervention signals for guides.
              </p>
            </div>

            <div className="space-y-2.5">
              {INTELLIGENCE_MODES.map((mode) => {
                const Icon = mode.icon;
                const isSelected = mode.id === selectedId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedId(mode.id)}
                    className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
                      isSelected
                        ? "border-indigo-300 bg-indigo-50/70 shadow-xs dark:border-violet-400/40 dark:bg-violet-500/[0.08] dark:shadow-none"
                        : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.07] dark:bg-white/[0.02] dark:hover:border-white/15 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-950 dark:text-white">
                      <Icon
                        className={`h-4 w-4 ${
                          isSelected
                            ? "text-indigo-600 dark:text-cyan-300"
                            : "text-slate-400"
                        }`}
                      />
                      <span>{mode.label}</span>
                    </div>
                    {isSelected && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {mode.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Custom Hub-and-Spoke Signal Pipeline Diagram */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/[0.06] dark:border-white/[0.1] dark:bg-[#0A101E] dark:shadow-2xl dark:shadow-black/50">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08), transparent 65%)",
                }}
              />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-white/[0.08]">
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                    signal-pipeline / {active.id}
                  </span>
                  <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 font-mono text-[10px] text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
                    Flask AI Engine + MongoDB
                  </span>
                </div>

                {/* Architectural Flow Diagram */}
                <div className="grid items-center gap-4 sm:grid-cols-11">
                  {/* Input Signals */}
                  <div className="sm:col-span-4 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Workspace Signals
                    </p>
                    {active.signals.map((sig) => (
                      <div
                        key={sig}
                        className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs font-medium text-slate-800 flex items-center justify-between dark:border-white/[0.09] dark:bg-[#060913] dark:text-slate-200"
                      >
                        <span>{sig}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-violet-400" />
                      </div>
                    ))}
                  </div>

                  {/* Connector + AI Core Hub */}
                  <div className="sm:col-span-3 flex flex-col items-center justify-center py-2">
                    <div className="hidden sm:block h-px w-full bg-gradient-to-r from-violet-400/60 via-blue-500/70 to-cyan-500/60 mb-4" />
                    <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-indigo-200 bg-gradient-to-br from-violet-100 via-indigo-50 to-cyan-50 shadow-sm dark:border-indigo-400/35 dark:from-violet-600/25 dark:via-indigo-600/20 dark:to-cyan-500/20 dark:shadow-lg">
                      <Cpu className="h-6 w-6 text-indigo-600 dark:text-cyan-300" />
                      <span className="mt-1 font-mono text-[10px] font-semibold text-slate-900 dark:text-white">
                        AI Core
                      </span>
                    </div>
                    <div className="hidden sm:block h-px w-full bg-gradient-to-r from-violet-400/60 via-blue-500/70 to-cyan-500/60 mt-4" />
                  </div>

                  {/* Actionable Output */}
                  <div className="sm:col-span-4 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Team Outcome
                    </p>
                    <div className="rounded-xl border border-cyan-200 bg-gradient-to-br from-cyan-50 via-indigo-50/60 to-white p-4 space-y-2 dark:border-cyan-400/25 dark:from-cyan-500/[0.08] dark:to-indigo-500/[0.08]">
                      <span className="inline-block rounded border border-cyan-200 bg-white px-2 py-0.5 font-mono text-[10px] text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
                        Verified Output
                      </span>
                      <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                        {active.outputTitle}
                      </p>
                      <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                        {active.outputMetric}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom capability strip */}
                <div className="grid gap-3 border-t border-slate-200/80 pt-4 text-xs sm:grid-cols-3 dark:border-white/[0.08]">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Plain-Word Feedback</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                      Actionable revision guidance for students
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Guide Supervision</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                      Summaries &amp; team analytics at a glance
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Permanent History</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                      All attempts &amp; completions stored in DB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIIntelligenceSection;
