import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight, LayoutDashboard, Menu, Moon, Sun, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { ROUTES } from "../../utils/constants";
import { useTheme } from "../../hooks/useTheme";

const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About" },
];

const HomeNavbar = ({ user, workspaceRoute }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--ts-border)] bg-[var(--ts-nav-bg)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <BrandMark showTag />

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-slate-900/[0.08] bg-slate-900/[0.03] px-2 py-1 dark:border-white/[0.07] dark:bg-white/[0.03]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-900/[0.05] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white/80 text-slate-700 shadow-2xs transition-all hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-600" />}
          </button>

          {user ? (
            <Link
              to={workspaceRoute}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all hover:brightness-110"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Open Workspace
            </Link>
          ) : (
            <>
              <Link
                to={ROUTES.LOGIN}
                className="rounded-lg px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-900/[0.05] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
              >
                Login
              </Link>
              <Link
                to={ROUTES.SIGNUP}
                className="group inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/25 transition-all hover:brightness-110"
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-600" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--ts-border)] bg-[var(--ts-surface)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--ts-border)] pt-4">
            {user ? (
              <Link
                to={workspaceRoute}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <LayoutDashboard className="h-4 w-4" />
                Open Workspace
              </Link>
            ) : (
              <>
                <Link
                  to={ROUTES.LOGIN}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-center text-sm font-medium text-slate-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
                >
                  Login
                </Link>
                <Link
                  to={ROUTES.SIGNUP}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default HomeNavbar;
