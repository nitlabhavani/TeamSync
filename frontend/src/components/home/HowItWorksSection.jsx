import { BarChart3, MessagesSquare, UserPlus } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Create a team",
    subtitle: "Structured onboarding with OTP invitations",
    description:
      "A faculty guide defines the project scope, sets deadlines, and invites students. Every member—including the designated Team Leader—accepts their verified invitation before accessing the team.",
    icon: UserPlus,
    accent:
      "text-violet-700 border-violet-200 bg-violet-50 dark:text-violet-300 dark:border-violet-400/25 dark:bg-violet-500/10",
    schematic: ["Invite sent (Leader)", "Members verify OTP", "AI generates initial tasks"],
  },
  {
    num: "02",
    title: "Collaborate",
    subtitle: "Tasks, chat, meetings & ZIP submissions in sync",
    description:
      "Students execute tasks across Kanban columns, coordinate in real-time group or private chat, join audio/video calls, and upload task ZIP archives for instant automated checks.",
    icon: MessagesSquare,
    accent:
      "text-blue-700 border-blue-200 bg-blue-50 dark:text-blue-300 dark:border-blue-400/25 dark:bg-blue-500/10",
    schematic: ["Kanban task progress", "Group chat & voice notes", "WebRTC calls & ZIP upload"],
  },
  {
    num: "03",
    title: "Analyze and improve",
    subtitle: "AI insights, risk alerts & final project bundling",
    description:
      "Guides and students review performance metrics, resolve early risk alerts, approve deliverables, and generate a consolidated Master Project ZIP archive once tasks complete.",
    icon: BarChart3,
    accent:
      "text-cyan-700 border-cyan-200 bg-cyan-50 dark:text-cyan-300 dark:border-cyan-400/25 dark:bg-cyan-500/10",
    schematic: ["AI performance & risk radar", "Guide review approval", "Master ZIP consolidated"],
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-b border-[var(--ts-border)] bg-[var(--ts-bg-secondary)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="ts-reveal text-center max-w-2xl mx-auto space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            How It Works
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            From team setup to verified project delivery.
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Three connected stages keep students aligned and faculty informed without manual chasing.
          </p>
        </div>

        {/* Connected Process Rail */}
        <div className="ts-reveal relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-violet-400/50 via-blue-400/50 to-cyan-400/50 dark:from-violet-500/40 dark:via-blue-500/40 dark:to-cyan-400/40"
          />

          <div className="grid gap-8 lg:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative flex flex-col">
                  {/* Step node header */}
                  <div className="flex items-center gap-3.5 mb-5">
                    <div
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${step.accent} shadow-xs backdrop-blur-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        Step {step.num}
                      </span>
                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  {/* Step body */}
                  <div className="flex-1 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm flex flex-col justify-between space-y-5 dark:border-white/[0.08] dark:bg-[#0B1120] dark:shadow-none">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{step.subtitle}</p>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.description}</p>
                    </div>

                    <div className="space-y-1.5 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                      {step.schematic.map((line, i) => (
                        <div
                          key={line}
                          className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700 dark:border-transparent dark:bg-white/[0.025] dark:text-slate-300"
                        >
                          <span>{line}</span>
                          <span className="text-slate-400 dark:text-slate-500">0{i + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
