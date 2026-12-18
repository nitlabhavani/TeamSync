import { Link } from "@/lib/router-compat";
import { ROUTES } from "../../utils/constants";

/**
 * Custom geometric emblem for TeamSync AI — interlocking collaboration nodes
 * adapted cleanly for both light and dark themes.
 */
const BrandMark = ({ size = "md", showTag = false, to = ROUTES.HOME }) => {
  const box = size === "sm" ? "w-8 h-8 rounded-lg" : "w-9 h-9 rounded-xl";
  const svg = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  const content = (
    <span className="inline-flex items-center gap-2.5 group select-none">
      <span
        className={`${box} relative flex items-center justify-center bg-gradient-to-br from-violet-600/15 via-indigo-600/15 to-cyan-600/15 dark:from-violet-500/20 dark:via-indigo-500/20 dark:to-cyan-500/20 border border-slate-900/10 dark:border-white/15 shadow-xs transition-transform duration-200 group-hover:scale-105`}
      >
        <svg viewBox="0 0 24 24" fill="none" className={svg} aria-hidden="true">
          <defs>
            <linearGradient id="ts-brand-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <path
            d="M7 16.5C4.8 15.2 3.5 12.8 4 10.2C4.6 7.1 7.4 5 10.6 5.2C12.1 5.3 13.4 6 14.4 7"
            stroke="url(#ts-brand-grad)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17 7.5C19.2 8.8 20.5 11.2 20 13.8C19.4 16.9 16.6 19 13.4 18.8C11.9 18.7 10.6 18 9.6 17"
            stroke="url(#ts-brand-grad)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="8.5" cy="12" r="2" fill="#7C3AED" />
          <circle cx="15.5" cy="12" r="2" fill="#06B6D4" />
          <path
            d="M10.5 12H13.5"
            className="stroke-slate-700 dark:stroke-slate-200"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex items-center gap-2">
        <span className="font-display text-base font-bold tracking-tight text-slate-950 dark:text-white">
          TeamSync AI
        </span>
        {showTag && (
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400" /> v2
          </span>
        )}
      </span>
    </span>
  );

  if (!to) return content;
  return <Link to={to}>{content}</Link>;
};

export default BrandMark;
