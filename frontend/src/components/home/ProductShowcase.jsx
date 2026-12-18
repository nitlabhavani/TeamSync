import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  FolderArchive,
  KanbanSquare,
  Layers,
  Mic,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";

const VIEWS = [
  { id: "workspace", label: "Team Workspace", icon: Layers },
  { id: "kanban", label: "Kanban Task Board", icon: KanbanSquare },
  { id: "activity", label: "Live Team Activity", icon: Activity },
  { id: "insights", label: "AI Performance Insights", icon: BarChart3 },
  { id: "risks", label: "Team Risk Alerts", icon: ShieldAlert },
];

const KANBAN_COLUMNS = [
  {
    name: "To Do",
    dot: "bg-slate-400",
    items: [
      { title: "Export Sprint Report PDF", owner: "NK", due: "Dec 21" },
      { title: "Peer Review Round #2", owner: "RP", due: "Dec 23" },
    ],
  },
  {
    name: "In Progress",
    dot: "bg-blue-500 dark:bg-blue-400",
    items: [
      { title: "Calendar Deadline Sync", owner: "AV", due: "Tomorrow" },
      { title: "WebRTC Call Signaling", owner: "NK", due: "Dec 20" },
    ],
  },
  {
    name: "Guide Review",
    dot: "bg-violet-500 dark:bg-violet-400",
    items: [{ title: "JWT & RBAC Auth API", owner: "AV", due: "PASS · AI Verified" }],
  },
  {
    name: "Completed",
    dot: "bg-cyan-500 dark:bg-cyan-400",
    items: [
      { title: "MongoDB Persistence Layer", owner: "RP", due: "Approved" },
      { title: "Group Chat Socket Core", owner: "AV", due: "Approved" },
    ],
  },
];

const ACTIVITY_ITEMS = [
  {
    who: "Aisha Verma",
    role: "Team Leader",
    verb: "uploaded task-04-auth.zip (v2)",
    detail: "AI Verification: PASS — JWT rotation & validation specs matched.",
    time: "Just now",
    accent: "border-cyan-200 bg-cyan-50/70 dark:border-cyan-400/25 dark:bg-cyan-500/[0.06]",
  },
  {
    who: "Dr. Meera Rao",
    role: "Faculty Guide",
    verb: "approved MongoDB Persistence Layer",
    detail: "Marked Completed · ActivityLog updated & contributor credited.",
    time: "14m ago",
    accent: "border-violet-200 bg-violet-50/70 dark:border-violet-400/25 dark:bg-violet-500/[0.06]",
  },
  {
    who: "Rohan Patel",
    role: "Member",
    verb: "shared a 0:38 voice note in #team-solaris",
    detail: "Walkthrough of schema migration before the evening sync meeting.",
    time: "42m ago",
    accent: "border-blue-200 bg-blue-50/70 dark:border-blue-400/25 dark:bg-blue-500/[0.06]",
  },
];

const PERFORMANCE_MEMBERS = [
  { name: "Aisha Verma", role: "Leader", tasks: "9 / 10 done", onTime: "96%", score: 94 },
  { name: "Rohan Patel", role: "Backend", tasks: "7 / 8 done", onTime: "91%", score: 88 },
  { name: "Nikhil Kumar", role: "Frontend", tasks: "6 / 8 done", onTime: "84%", score: 81 },
];

const RISK_ALERTS = [
  {
    level: "Medium",
    team: "Team Vega",
    issue: "2 dependencies waiting on API schema sign-off",
    action: "Review pending submission before Friday milestone",
    badge: "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-500/10 dark:border-amber-400/25",
  },
  {
    level: "Low",
    team: "Team Solaris",
    issue: "Nikhil Kumar has 1 upcoming deadline in 24h",
    action: "Calendar reminder queued automatically",
    badge: "text-cyan-700 bg-cyan-50 border-cyan-200 dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-400/25",
  },
  {
    level: "Resolved",
    team: "Team Nimbus",
    issue: "Missing test folder flagged by AI ZIP Inspector",
    action: "Resubmitted with tests and approved by guide",
    badge: "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-500/10 dark:border-emerald-400/25",
  },
];

const ProductShowcase = () => {
  const [activeView, setActiveView] = useState("workspace");

  return (
    <section id="product" className="scroll-mt-20 border-b border-[var(--ts-border)] bg-[var(--ts-bg-secondary)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section intro */}
        <div className="ts-reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              Interactive Product Tour
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Every team workflow, unified inside one command center.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Switch views below to explore how TeamSync AI connects daily team execution with guide oversight and real-time risk intelligence.
          </p>
        </div>

        {/* Interactive Switcher Tabs */}
        <div className="ts-reveal mt-10 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs dark:border-white/[0.08] dark:bg-[#0B1120] dark:shadow-none">
          {VIEWS.map(({ id, label, icon: Icon }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveView(id)}
                className={`flex flex-1 min-w-[155px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Realistic SaaS App Frame */}
        <div className="ts-reveal mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/[0.06] dark:border-white/[0.1] dark:bg-[#0A101E] dark:shadow-2xl dark:shadow-black/50">
          {/* App Window Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/90 px-5 py-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-500 dark:bg-violet-400" />
              <span className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                Team Solaris · Smart Campus Telemetry
              </span>
              <span className="hidden sm:inline-block rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                Guide: Dr. Meera Rao
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" /> MongoDB Persisted
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-white/15">|</span>
              <span className="hidden sm:inline">View: {VIEWS.find((v) => v.id === activeView)?.label}</span>
            </div>
          </div>

          {/* Dynamic Workspace Canvas */}
          <div className="p-5 sm:p-7 min-h-[360px]">
            {activeView === "workspace" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-4">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <Users className="h-4 w-4 text-violet-600 dark:text-violet-400" /> Accepted Team Roster
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">3 active</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { name: "Aisha Verma", tag: "Team Leader", status: "Online" },
                        { name: "Rohan Patel", tag: "Member", status: "Online" },
                        { name: "Nikhil Kumar", tag: "Member", status: "In Task" },
                      ].map((m) => (
                        <div
                          key={m.name}
                          className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-white px-3 py-2 text-xs dark:border-transparent dark:bg-white/[0.03]"
                        >
                          <div>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{m.name}</p>
                            <p className="text-[11px] text-slate-500">{m.tag}</p>
                          </div>
                          <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[10px] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-500/10 dark:text-cyan-300">
                            {m.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-400/20 dark:bg-indigo-500/[0.06]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <FolderArchive className="h-4 w-4 text-indigo-600 dark:text-indigo-300" /> Final ZIP Bundle
                      </span>
                      <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-300">4 / 5 modules</span>
                    </div>
                    <div className="mt-3 h-1.5 rounded-full bg-indigo-200/70 dark:bg-white/10 overflow-hidden">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-500 dark:to-cyan-400" />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
                      Verified student task ZIPs auto-merge into a consolidated project archive in Group Chat.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 flex flex-col justify-between space-y-5 dark:border-white/[0.08] dark:bg-[#070B16]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.07]">
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                        Sprint #4 · Core Platform &amp; Verification
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        OTP-verified invitations · AI sprint tasks · Persistent MongoDB milestones
                      </p>
                    </div>
                    <span className="rounded-lg border border-violet-200 bg-violet-50 px-3 py-1 font-mono text-[11px] text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/10 dark:text-violet-200">
                      80% Milestone Progress
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { k: "Completed Tasks", v: "12 Done", sub: "Stored with completedBy" },
                      { k: "Pending Reviews", v: "2 ZIPs", sub: "AI Verified PASS" },
                      { k: "Next Sync Call", v: "18:00", sub: "Audio / Video Room" },
                    ].map((card) => (
                      <div
                        key={card.k}
                        className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-white/[0.07] dark:bg-white/[0.025]"
                      >
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{card.k}</p>
                        <p className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">{card.v}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-cyan-700 dark:text-cyan-300">{card.sub}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center justify-between gap-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-4 w-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-slate-900 dark:text-white">AI Summary:</span> Core auth, group persistence, and task submissions are verified. Calendar sync task is actively progressing ahead of schedule.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === "kanban" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {KANBAN_COLUMNS.map((col) => (
                  <div
                    key={col.name}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 space-y-3 dark:border-white/[0.07] dark:bg-[#070B16]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                        {col.name}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">{col.items.length}</span>
                    </div>
                    <div className="space-y-2.5">
                      {col.items.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-lg border border-slate-200/80 bg-white p-3 space-y-2 hover:border-indigo-300 dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:border-violet-400/30 transition-colors"
                        >
                          <p className="text-xs font-medium text-slate-900 dark:text-white leading-snug">{item.title}</p>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-mono text-slate-500 dark:text-slate-400">{item.due}</span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                              {item.owner}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeView === "activity" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8 space-y-3">
                  {ACTIVITY_ITEMS.map((item) => (
                    <div key={item.who + item.verb} className={`rounded-xl border p-4 transition-colors ${item.accent}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-slate-950 dark:text-white">{item.who}</span>
                          <span className="rounded border border-slate-200 bg-white/90 px-1.5 py-0.5 text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                            {item.role}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">{item.verb}</span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">{item.time}</span>
                      </div>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 space-y-4 dark:border-white/[0.08] dark:bg-[#070B16]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">Real-Time Socket Channel</span>
                    <span className="rounded-full bg-cyan-50 border border-cyan-200 px-2 py-0.5 font-mono text-[10px] text-cyan-700 dark:border-transparent dark:bg-cyan-500/15 dark:text-cyan-300">
                      Connected
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2 dark:border-white/[0.07] dark:bg-white/[0.03]">
                    <div className="flex items-center gap-2 text-xs text-slate-800 dark:text-slate-200">
                      <Mic className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                      <span>Voice Note · 0:38</span>
                    </div>
                    <div className="flex items-end gap-1 h-7">
                      {[35, 70, 50, 90, 65, 80, 40, 85, 60, 45, 75, 55, 95, 50].map((h, i) => (
                        <span
                          key={i}
                          className="flex-1 rounded-full bg-gradient-to-t from-violet-600 to-cyan-500 dark:from-violet-500 dark:to-cyan-400 opacity-85"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Group chat, private peer messaging, file sharing, and WebRTC meeting invites stream instantaneously across all active members.
                  </p>
                </div>
              </div>
            )}

            {activeView === "insights" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Member Contribution Breakdown
                    </h4>
                    <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-300">
                      Computed from MongoDB tasks
                    </span>
                  </div>
                  {PERFORMANCE_MEMBERS.map((member) => (
                    <div
                      key={member.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 space-y-2.5 dark:border-white/[0.07] dark:bg-[#070B16]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-white">{member.name}</span>
                          <span className="ml-2 text-slate-500">· {member.role}</span>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span className="text-slate-700 dark:text-slate-300">{member.tasks}</span>
                          <span className="text-cyan-700 dark:text-cyan-300">{member.onTime} on-time</span>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/[0.07] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 dark:from-violet-500 dark:via-blue-500 dark:to-cyan-400"
                          style={{ width: `${member.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-5 flex flex-col justify-between space-y-4 dark:border-white/[0.08] dark:bg-[#070B16]">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-violet-700 dark:text-violet-300">
                      Weekly Velocity Signal
                    </p>
                    <p className="font-display text-2xl font-bold text-slate-950 dark:text-white">90.3% On-Time Delivery</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      AI tracks verified submissions, review turnaround, and peer-review consistency.
                    </p>
                  </div>
                  <svg viewBox="0 0 260 90" className="w-full h-24 overflow-visible" aria-hidden="true">
                    <defs>
                      <linearGradient id="ts-spark-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 4 72 L 48 64 L 92 58 L 136 42 L 180 34 L 224 18 L 256 12 L 256 88 L 4 88 Z"
                      fill="url(#ts-spark-fill)"
                    />
                    <path
                      d="M 4 72 L 48 64 L 92 58 L 136 42 L 180 34 L 224 18 L 256 12"
                      fill="none"
                      className="stroke-indigo-600 dark:stroke-cyan-400"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            )}

            {activeView === "risks" && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                    <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300" /> AI Risk Radar &amp; Deadline Monitor
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Scans overdue tasks, blocked dependencies &amp; missing deliverables
                  </span>
                </div>

                <div className="grid gap-3 lg:grid-cols-3">
                  {RISK_ALERTS.map((alert) => (
                    <div
                      key={alert.team + alert.issue}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 flex flex-col justify-between space-y-3 dark:border-white/[0.08] dark:bg-[#070B16]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{alert.team}</span>
                          <span className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${alert.badge}`}>
                            {alert.level}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white leading-snug">{alert.issue}</p>
                      </div>
                      <p className="border-t border-slate-200/80 pt-2.5 text-xs text-slate-600 dark:border-white/[0.06] dark:text-slate-400">
                        <span className="text-slate-800 dark:text-slate-300 font-medium">Next step:</span> {alert.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
