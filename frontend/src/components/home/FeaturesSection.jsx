import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FolderLock,
  GitBranch,
  LineChart,
  MessagesSquare,
  Mic,
  PhoneCall,
  ShieldCheck,
  Video,
} from "lucide-react";

const FeaturesSection = () => {
  return (
    <section id="features" className="scroll-mt-20 border-b border-[var(--ts-border)] bg-[var(--ts-bg-primary)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
        <div className="ts-reveal max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
            Platform Capabilities
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Built for serious team execution, supervision, and delivery.
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Every workflow runs on real persisted state, real-time sockets, and AI verification tailored to academic teams.
          </p>
        </div>

        {/* BAND 1: Asymmetric 7/5 Spotlight Split */}
        <div className="ts-reveal grid gap-6 lg:grid-cols-12">
          {/* Feature 1: Smart Task Management */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-slate-50/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6 transition-colors hover:border-violet-300 dark:border-white/[0.09] dark:from-[#0D1324] dark:to-[#080C18] dark:shadow-none dark:hover:border-violet-400/30">
            <div className="space-y-2.5 max-w-lg">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-violet-300">
                <GitBranch className="h-4 w-4" /> Smart Task Management
              </div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                AI sprint generation, dependencies &amp; structured review stages
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Turn a project brief into prioritized Kanban tasks with deadlines, assignee tracking, prerequisite dependencies, and preserved completion history.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 space-y-3 dark:border-white/[0.07] dark:bg-[#060913]/90">
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  {
                    step: "DB Schema",
                    state: "Completed",
                    cls: "border-cyan-200 bg-cyan-50 text-cyan-700 dark:bg-transparent dark:border-cyan-400/30 dark:text-cyan-300",
                  },
                  {
                    step: "Auth API ZIP",
                    state: "Guide Review",
                    cls: "border-violet-200 bg-violet-50 text-violet-700 dark:bg-transparent dark:border-violet-400/30 dark:text-violet-300",
                  },
                  {
                    step: "Frontend UI",
                    state: "In Progress",
                    cls: "border-blue-200 bg-blue-50 text-blue-700 dark:bg-transparent dark:border-blue-400/30 dark:text-blue-300",
                  },
                ].map((node, i) => (
                  <div
                    key={node.step}
                    className="rounded-lg border border-slate-200/80 bg-white p-3 dark:border-white/[0.07] dark:bg-white/[0.025]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-slate-500">0{i + 1}</span>
                      <span className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${node.cls}`}>
                        {node.state}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-white">{node.step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Feature 2: Real-Time Collaboration */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-slate-50/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6 transition-colors hover:border-cyan-300 dark:border-white/[0.09] dark:from-[#0D1324] dark:to-[#080C18] dark:shadow-none dark:hover:border-cyan-400/30">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                <MessagesSquare className="h-4 w-4" /> Real-Time Collaboration
              </div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                Group channels, private peer chat &amp; voice notes
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Coordinate immediately with Socket.io channels, private mentor/peer discussions, file attachments, and instant voice recordings.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 space-y-2.5 dark:border-white/[0.07] dark:bg-[#060913]/90">
              <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs text-slate-700 dark:border-transparent dark:bg-white/[0.04] dark:text-slate-200">
                <span className="font-semibold text-cyan-700 dark:text-cyan-300">Aisha:</span> Uploaded task-03 ZIP for AI check.
              </div>
              <div className="flex items-center justify-between rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs text-violet-900 dark:border-violet-400/20 dark:bg-violet-500/15 dark:text-violet-100">
                <span className="flex items-center gap-2">
                  <Mic className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" /> Voice message · 0:24
                </span>
                <span className="font-mono text-[10px] text-violet-700 dark:text-violet-300">Delivered</span>
              </div>
            </div>
          </div>
        </div>

        {/* BAND 2: Asymmetric Bento Grid */}
        <div className="ts-reveal grid gap-6 lg:grid-cols-12">
          {/* Feature 3: AI Performance Analysis */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6 hover:border-blue-300 transition-colors dark:border-white/[0.08] dark:bg-[#0A101E] dark:shadow-none dark:hover:border-white/20">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-md">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-300">
                  <LineChart className="h-4 w-4" /> AI Performance Analysis
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Measure real team velocity &amp; contribution balance
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Tracks completion rates, on-time submissions, and peer review quality from verified task history—never synthetic mock scores.
                </p>
              </div>
              <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300">
                +18% Sprint Pace
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3 pt-2">
              {[
                { label: "Completion", val: "92%", h: "h-16" },
                { label: "On-Time", val: "89%", h: "h-14" },
                { label: "Reviews", val: "95%", h: "h-20" },
                { label: "Alignment", val: "94%", h: "h-16" },
              ].map((bar) => (
                <div
                  key={bar.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 flex flex-col justify-end dark:border-white/[0.06] dark:bg-white/[0.02]"
                >
                  <div className={`w-full ${bar.h} rounded-md bg-gradient-to-t from-indigo-600/80 via-blue-500/80 to-cyan-500/85 mb-2`} />
                  <p className="font-mono text-xs font-bold text-slate-950 dark:text-white">{bar.val}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{bar.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feature 4: Intelligent Risk Detection */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5 hover:border-amber-300 transition-colors dark:border-white/[0.08] dark:bg-[#0A101E] dark:shadow-none dark:hover:border-amber-400/25">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" /> Intelligent Risk Detection
              </div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Catch stalled tasks before deadlines slip
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Automated deadline scans and inactivity detectors surface early warnings on the Risk Radar.
              </p>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between rounded-lg border border-slate-200/80 border-l-2 border-l-rose-500 bg-slate-50/80 px-3 py-2.5 dark:border-white/[0.06] dark:border-l-rose-400 dark:bg-white/[0.025]">
                <span className="text-slate-800 dark:text-slate-200">Overdue blocker flagged</span>
                <span className="text-rose-600 dark:text-rose-300">HIGH</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-200/80 border-l-2 border-l-amber-500 bg-slate-50/80 px-3 py-2.5 dark:border-white/[0.06] dark:border-l-amber-400 dark:bg-white/[0.025]">
                <span className="text-slate-800 dark:text-slate-200">Missing requirement file</span>
                <span className="text-amber-700 dark:text-amber-300">REVIEW</span>
              </div>
            </div>
          </div>

          {/* Feature 5: Secure File Sharing */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5 hover:border-cyan-300 transition-colors dark:border-white/[0.08] dark:bg-[#0A101E] dark:shadow-none dark:hover:border-cyan-400/25">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                <FolderLock className="h-4 w-4" /> Secure File Sharing
              </div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Protected archives &amp; sandboxed ZIP checks
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Authenticated file access, safe ZIP extraction, and complete submission version history per task.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 space-y-2 text-xs dark:border-white/[0.07] dark:bg-[#060913]">
              <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                <ShieldCheck className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>In-memory safe extraction verified</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <span>Role-scoped access on all uploaded files</span>
              </div>
            </div>
          </div>

          {/* Feature 6: Guide Dashboard */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5 hover:border-violet-300 transition-colors dark:border-white/[0.08] dark:bg-[#0A101E] dark:shadow-none dark:hover:border-violet-400/30">
            <div className="space-y-2 max-w-lg">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-violet-300">
                <ClipboardCheck className="h-4 w-4" /> Guide Dashboard
              </div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Multi-team supervision, submission approval &amp; executive reports
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Faculty guides create groups, invite leaders &amp; members, inspect AI-verified submissions, approve deliverables, and export team reports.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 flex flex-wrap items-center justify-between gap-3 dark:border-white/[0.07] dark:bg-[#060913]">
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">Submission: task-02-api.zip</p>
                <p className="font-mono text-[11px] text-cyan-700 dark:text-cyan-300">AI Verification: PASS · 100% specs</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  Request Changes
                </span>
                <span className="rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
                  Approve Task
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BAND 3: Paired Horizontal Capability Strips */}
        <div className="ts-reveal grid gap-6 lg:grid-cols-2">
          {/* Feature 7: Audio and Video Meetings */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:border-blue-300 transition-colors dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none dark:hover:border-blue-400/25">
            <div className="space-y-1.5 max-w-sm">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-300">
                <Video className="h-4 w-4" /> Audio and Video Meetings
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Built-in team &amp; 1-on-1 calls
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Launch live WebRTC audio/video sessions directly from group meetings or private peer chats without external links.
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 flex items-center gap-3 dark:border-white/10 dark:bg-[#060913]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                <PhoneCall className="h-4 w-4" />
              </span>
              <div className="text-xs">
                <p className="font-semibold text-slate-900 dark:text-white">Sprint Sync Room</p>
                <p className="font-mono text-[10px] text-cyan-700 dark:text-cyan-300">WebRTC · Live Audio/Video</p>
              </div>
            </div>
          </div>

          {/* Feature 8: Calendar and Scheduling */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:border-cyan-300 transition-colors dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none dark:hover:border-cyan-400/25">
            <div className="space-y-1.5 max-w-sm">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                <CalendarDays className="h-4 w-4" /> Calendar and Scheduling
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Unified task &amp; milestone timeline
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Keep task due dates, project milestones, and scheduled team meetings visible across every team member&apos;s calendar.
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-3 grid grid-cols-5 gap-1.5 text-center font-mono text-[10px] dark:border-white/10 dark:bg-[#060913]">
              {["M", "T", "W", "T", "F"].map((d, i) => (
                <div
                  key={d + i}
                  className={`w-7 py-1.5 rounded-md border ${
                    i === 2
                      ? "border-violet-300 bg-violet-100 text-violet-900 font-bold dark:border-violet-400/40 dark:bg-violet-500/20 dark:text-white"
                      : i === 4
                        ? "border-cyan-300 bg-cyan-50 text-cyan-800 font-bold dark:border-cyan-400/40 dark:bg-cyan-500/15 dark:text-cyan-300"
                        : "border-slate-200 bg-white text-slate-500 dark:border-white/[0.06] dark:bg-transparent dark:text-slate-500"
                  }`}
                >
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
