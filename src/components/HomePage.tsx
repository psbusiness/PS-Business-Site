import { useEffect } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { BackToTop } from "@/components/BackToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/home/About";
import { CallToAction } from "@/components/home/CallToAction";
import { Companies } from "@/components/home/Companies";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Management } from "@/components/home/Management";
import { Principles } from "@/components/home/Principles";

/** Scrolls to the section in the address (/#sobre), on load and whenever it changes. */
function useScrollToHash() {
  useEffect(() => {
    const scrollToHash = () => {
      const h = window.location.hash.replace("#", "");
      if (!h) return;
      const el = document.getElementById(h);
      if (el)
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);
}

export function HomePage() {
  useScrollToHash();

  return (
    // Only the animation features the page uses; honours the "reduce motion" system setting.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-background text-foreground">
          <SiteHeader />

          <main id="conteudo">
            <Hero />
            <Principles />
            <About />
            <Companies />
            <Management />
            <CallToAction />
            <Contact />
          </main>

          <SiteFooter />
          <BackToTop />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
