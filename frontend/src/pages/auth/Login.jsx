import { useState } from "react";
import { Link, useNavigate } from "@/lib/router-compat";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../utils/constants";
import { consumePostLoginRedirect } from "../../services/authService";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form);
      let resume = null;
      if (typeof window !== "undefined") {
        const searchParams = new URLSearchParams(window.location.search);
        resume = searchParams.get("redirect") || consumePostLoginRedirect();
      } else {
        resume = consumePostLoginRedirect();
      }
      if (resume) {
        navigate(resume);
        return;
      }
      navigate(
        user.role === "guide"
          ? ROUTES.GUIDE_DASHBOARD
          : user.joinedGroups > 0
            ? ROUTES.STUDENT_GROUPS
            : ROUTES.STUDENT_DASHBOARD
      );
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-brand/20 dark:border-brand/30 dark:text-brand-soft mb-3">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-mint" /> Workspace Login
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
          Welcome back
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Sign in to access your projects, tasks, and real-time chat.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 block">
            Email Address
          </label>
          <div className="flex items-center gap-2.5 border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/15 dark:border-white/15 dark:bg-slate-950/80 dark:focus-within:border-brand dark:focus-within:bg-slate-950 dark:focus-within:ring-brand/20 transition-all">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              autoFocus
              required
              placeholder="you@college.edu"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="flex-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 border-0 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 font-medium caret-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:caret-white"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-password" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
              Password
            </label>
            <Link
              to={ROUTES.FORGOT_PASSWORD}
              className="text-xs text-indigo-600 dark:text-brand-soft font-semibold hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="flex items-center gap-2.5 border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/15 dark:border-white/15 dark:bg-slate-950/80 dark:focus-within:border-brand dark:focus-within:bg-slate-950 dark:focus-within:ring-brand/20 transition-all">
            <Lock className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="flex-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 border-0 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 font-medium caret-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:caret-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-1 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {error && (
          <div className="text-xs text-coral font-medium bg-coral/10 border border-coral/30 rounded-xl p-3 animate-fade-up">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-brand via-purple-600 to-indigo-600 w-full py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-all hover:shadow-brand/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Authenticating…
              </>
            ) : (
              <>
                Sign in to workspace <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </button>
      </form>

      <div className="pt-2 text-center text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-white/10">
        New to TeamSync AI?{" "}
        <Link to={ROUTES.SIGNUP} className="text-indigo-600 dark:text-brand-soft font-bold hover:underline ml-1">
          Create an account
        </Link>
      </div>
    </div>
  );
};

export default Login;
