import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar, { navSections } from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import FeaturedProjectsSection from "./components/sections/FeaturedProjectsSection";
import OtherProjectsSection from "./components/sections/OtherProjectsSection";
import EducationCertificationsSection from "./components/sections/EducationCertificationsSection";
import ContactSection from "./components/sections/ContactSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = navSections.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col relative overflow-x-hidden">
        {/* Subtle Ambient Background */}
        <div
          className="fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
        >
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[32rem] h-[24rem] rounded-full bg-indigo-600/8 blur-[120px]" />
        </div>

        {/* Sticky Responsive Navigation */}
        <Navbar activeSection={activeSection} />

        {/* Single-Page Vertical Scrolling Portfolio */}
        <main className="flex-grow flex flex-col relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <FeaturedProjectsSection />
          <OtherProjectsSection />
          <EducationCertificationsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
