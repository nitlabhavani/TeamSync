import { Link, Outlet } from "@/lib/router-compat";
import { Sprout, Sparkles, ShieldCheck, MessagesSquare, FolderArchive, ArrowLeft, Moon, Sun } from "lucide-react";
import VantaNetBackground from "../components/animations/VantaNetBackground";
import AuthAnimationShowcase from "../components/animations/AuthAnimationShowcase";
import { ROUTES } from "../utils/constants";
import { useTheme } from "../hooks/useTheme";

const AuthLayout = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="auth-dark-shell ts-theme-transition relative min-h-screen w-full bg-[#F8FAFC] text-slate-900 dark:bg-[#060913] dark:text-slate-100 flex items-center justify-center overflow-x-hidden p-4 sm:p-6 lg:p-10">
      {/* Subtle architectural background */}
      <div className="pointer-events-none absolute inset-0 ts-home-grid opacity-70" />
      <VantaNetBackground
        particleCount={45}
        connectionDistance={135}
        primaryColor="99, 102, 241"
        secondaryColor="217, 70, 239"
        accentColor="16, 185, 129"
        className="opacity-20 dark:opacity-45"
      />

      {/* Centered auth container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column — Brand & Simulation Showcase */}
        <div className="hidden lg:flex lg:col-span-7 flex-col justify-center space-y-6 rounded-3xl border border-slate-200/90 bg-white/90 p-8 xl:p-10 shadow-xl shadow-slate-900/[0.06] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-2xl">
          {/* Top Logo & Nav Controls */}
          <div className="flex items-center justify-between gap-3">
            <Link to={ROUTES.HOME} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand via-purple-600 to-mint flex items-center justify-center shadow-lg shadow-brand/25 text-white transition-transform group-hover:scale-105">
                <Sprout className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-display font-bold text-xl text-slate-950 dark:text-white tracking-tight">
                  TeamSync AI
                </span>
                <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full dark:border-transparent dark:bg-brand/20 dark:text-brand-soft">
                  Secured
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              </button>
              <Link
                to={ROUTES.HOME}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Home
              </Link>
            </div>
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-brand/30 dark:bg-brand/10 dark:text-brand-soft">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-mint" /> Autonomous AI Workspace
            </span>
            <h1 className="font-display text-3xl xl:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-snug">
              Collaborate, submit &amp;{" "}
              <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-600 dark:from-brand dark:via-purple-400 dark:to-mint bg-clip-text text-transparent">
                auto-bundle
              </span>{" "}
              project code.
            </h1>
            <p className="text-slate-600 dark:text-white/65 text-sm leading-relaxed max-w-lg">
              AI checks your task ZIP archives, highlights missing requirements, and combines all student submissions into a unified master project archive.
            </p>
          </div>

          {/* Animated Simulation Widget (framed cleanly on light mode) */}
          <div className="rounded-2xl bg-[#0B1120] p-3.5 border border-slate-200 dark:bg-transparent dark:p-0 dark:border-transparent">
            <AuthAnimationShowcase />
          </div>

          {/* Bottom Feature Badges */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-white/50 border-t border-slate-200/80 dark:border-white/10 pt-4">
            <span className="inline-flex items-center gap-1.5">
              <FolderArchive className="w-3.5 h-3.5 text-emerald-600 dark:text-mint" /> Final ZIP Consolidator
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessagesSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-brand-soft" /> Real-time Sockets
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> Private Peer Chat
            </span>
          </div>
        </div>

        {/* Right Column — Auth Card */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-center items-center">
          <div className="w-full max-w-md animate-fade-up">
            {/* Mobile Header */}
            <div className="lg:hidden flex items-center justify-between gap-2.5 mb-6">
              <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center text-white">
                  <Sprout className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <span className="font-display font-bold text-xl text-slate-950 dark:text-white">TeamSync AI</span>
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 cursor-pointer"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
                </button>
                <Link
                  to={ROUTES.HOME}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Home
                </Link>
              </div>
            </div>

            {/* Card Container */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand via-purple-600 to-mint opacity-10 dark:opacity-25 blur-xl group-hover:opacity-20 dark:group-hover:opacity-40 transition-opacity" />
              <div className="relative rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-xl shadow-slate-900/[0.07] text-slate-900 dark:border-white/15 dark:bg-slate-900/95 dark:shadow-2xl dark:backdrop-blur-2xl dark:text-white">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
