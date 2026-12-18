import { Link } from "@/lib/router-compat";
import BrandMark from "../home/BrandMark";
import { ROUTES } from "../../utils/constants";

const Footer = () => (
  <footer className="border-t border-[var(--ts-border)] bg-[var(--ts-footer-bg)] text-slate-600 dark:text-slate-400">
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-3">
          <BrandMark size="sm" />
          <p className="max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            AI-powered collaboration, task execution, and supervision workspace built for student project teams and faculty guides.
          </p>
        </div>

        <div className="lg:col-span-3 space-y-2.5 text-xs">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Platform</p>
          <ul className="space-y-2">
            <li><a href="#product" className="hover:text-slate-950 dark:hover:text-white transition-colors">Product</a></li>
            <li><a href="#features" className="hover:text-slate-950 dark:hover:text-white transition-colors">Features</a></li>
            <li><a href="#how-it-works" className="hover:text-slate-950 dark:hover:text-white transition-colors">How It Works</a></li>
            <li><a href="#about" className="hover:text-slate-950 dark:hover:text-white transition-colors">AI Intelligence</a></li>
          </ul>
        </div>

        <div className="lg:col-span-4 space-y-2.5 text-xs">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Workspace Access</p>
          <ul className="space-y-2">
            <li><Link to={ROUTES.LOGIN} className="hover:text-slate-950 dark:hover:text-white transition-colors">Sign In to Workspace</Link></li>
            <li><Link to={ROUTES.SIGNUP} className="hover:text-slate-950 dark:hover:text-white transition-colors">Create Student or Guide Account</Link></li>
            <li><Link to={ROUTES.FORGOT_PASSWORD} className="hover:text-slate-950 dark:hover:text-white transition-colors">Reset Password</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--ts-border)] pt-6 text-xs text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} TeamSync AI. Built for academic teams who ship together.</p>
        <p className="font-mono text-[11px] text-slate-500">React · Express · MongoDB · Flask AI</p>
      </div>
    </div>
  </footer>
);

export default Footer;
