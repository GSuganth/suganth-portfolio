import React, { useState } from "react";
import { Menu, X, FileDown } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { downloadResumePdf } from "../../utils/resumeDownload";

export const navSections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection }) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 surface-nav">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-heading font-bold text-sm shadow-accent-glow">
            SG
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-blue-400 transition-colors">
              {personalInfo.name}
            </span>
            <span className="text-[11px] font-mono text-slate-400 hidden sm:block">
              Java Full Stack Dev
            </span>
          </div>
        </a>

        {/* Desktop Section Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {navSections.slice(1).map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-blue-500/15 text-blue-300 border border-blue-500/30"
                    : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-accent-glow cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-semibold transition-colors"
          >
            Contact
          </a>

          {/* Optional Mobile Hamburger Shortcut */}
          <button
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 border border-slate-800"
            aria-label={mobileDrawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileDrawerOpen}
          >
            {mobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Quick-Jump Strip (always accessible without opening a menu) */}
      <nav
        aria-label="Section Quick Navigation"
        className="lg:hidden border-t border-slate-800/80 bg-[#060913]/90 px-4 py-2 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-1.5 min-w-max">
          {navSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-slate-900/90 text-slate-300 border border-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Optional Mobile Shortcut Drawer */}
      {mobileDrawerOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#0B1120] px-4 py-4 space-y-1.5 shadow-2xl">
          {navSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600/20 text-blue-300 border border-blue-500/30"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
