import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import About from "@client/src/components/portfolio/About";
import Contact from "@client/src/components/portfolio/Contact";
import Experience from "@client/src/components/portfolio/Experience";
import Hero from "@client/src/components/portfolio/Hero";
import ImpactMetrics from "@client/src/components/portfolio/ImpactMetrics";
import Projects from "@client/src/components/portfolio/Projects";
import SiteHeader from "@client/src/components/portfolio/SiteHeader";
import { PROFILE } from "@client/src/data/portfolio";
import "./home.css";

const HomePage = () => {
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect((): (() => void) => {
    const onScroll = (): void => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return (): void => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f2eb]">
      <SiteHeader />
      <main>
        <Hero />
        <ImpactMetrics />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="bg-[#0c292b] py-8 text-white/45">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 text-xs leading-6 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
          <p>© 2026 {PROFILE.name} · Designed around real work and verified outcomes.</p>
          <p>公司标识归各品牌所有，仅用于说明个人经历，不代表企业背书。</p>
        </div>
      </footer>
      {showBackToTop ? (
        <Button
          asChild
          size="icon"
          className="fixed bottom-5 right-5 z-40 rounded-full border-[#c7f46b] bg-[#c7f46b] text-[#123638] shadow-xl"
        >
          <a href="#top" aria-label="返回顶部">
            <ArrowUp />
          </a>
        </Button>
      ) : null}
    </div>
  );
};

export default HomePage;
