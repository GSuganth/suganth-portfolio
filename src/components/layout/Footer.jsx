import React from "react";
import { personalInfo } from "../../data/portfolioData";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import { downloadResumePdf } from "../../utils/resumeDownload";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left space-y-1">
          <p className="font-heading font-bold text-base text-white">
            {personalInfo.name}
          </p>
          <p className="text-xs text-slate-400">
            {personalInfo.primaryRole} · {personalInfo.secondaryRole}
          </p>
          <p className="text-xs text-slate-500 pt-1">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
          <a href="#about" className="hover:text-blue-400 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">
            Skills
          </a>
          <a href="#experience" className="hover:text-blue-400 transition-colors">
            Experience
          </a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-blue-400 transition-colors">
            Education
          </a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-xs text-slate-200 hover:text-blue-300 transition-colors cursor-pointer"
            aria-label="Download Resume"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-400 hover:text-blue-300 transition-colors"
            aria-label="Email Suganthan G"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-400 hover:text-blue-300 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-400 hover:text-blue-300 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
