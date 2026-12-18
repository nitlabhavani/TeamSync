import { useEffect, useRef } from "react";
import HomeNavbar from "../../components/home/HomeNavbar";
import HomeHero from "../../components/home/HomeHero";
import ProductShowcase from "../../components/home/ProductShowcase";
import FeaturesSection from "../../components/home/FeaturesSection";
import HowItWorksSection from "../../components/home/HowItWorksSection";
import AIIntelligenceSection from "../../components/home/AIIntelligenceSection";
import FinalCTASection from "../../components/home/FinalCTASection";
import Footer from "../../components/navbar/Footer";
import { ROLES, ROUTES } from "../../utils/constants";
import { useAuth } from "../../hooks/useAuth";

const Home = () => {
  const { user } = useAuth();
  const rootRef = useRef(null);

  const workspaceRoute = user
    ? user.role === ROLES.GUIDE
      ? ROUTES.GUIDE_DASHBOARD
      : user.joinedGroups > 0
        ? ROUTES.STUDENT_GROUPS
        : ROUTES.STUDENT_DASHBOARD
    : ROUTES.SIGNUP;

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return undefined;

    const elements = Array.from(container.querySelectorAll(".ts-reveal"));
    if (!elements.length) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    // Reveal elements already near/above viewport on load
    const safetyTimer = setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        }
      });
    }, 150);

    return () => {
      clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="ts-theme-transition min-h-screen bg-[var(--ts-bg-primary)] text-slate-900 dark:text-slate-100 antialiased selection:bg-violet-500/20 selection:text-indigo-900 dark:selection:bg-violet-500/30 dark:selection:text-white overflow-x-hidden"
    >
      <HomeNavbar user={user} workspaceRoute={workspaceRoute} />
      <main>
        <HomeHero user={user} workspaceRoute={workspaceRoute} />
        <ProductShowcase />
        <FeaturesSection />
        <HowItWorksSection />
        <AIIntelligenceSection />
        <FinalCTASection user={user} workspaceRoute={workspaceRoute} />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
