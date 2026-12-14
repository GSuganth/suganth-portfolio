import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  ExternalLink,
} from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import ResumeButton from "../common/ResumeButton";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/60"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="surface-card rounded-3xl p-6 sm:p-10 lg:p-12 space-y-10 relative overflow-hidden"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-400">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s Build Something{" "}
            <span className="text-gradient-accent">Great Together</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Immediate Joiner based in {personalInfo.location}. Open to Java Full Stack,
            Spring Boot Backend, and Microservices engineering roles.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}?subject=Opportunity%20for%20Java%20Full%20Stack%20Developer`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-accent-glow transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Email {personalInfo.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700/80 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-blue-400" />
                <span className="text-blue-300">Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <ResumeButton variant="secondary" size="md" label="Download Resume" />
        </div>

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-colors space-y-1.5"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-blue-400">
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </div>
            <p className="text-sm font-medium text-white break-all">
              {personalInfo.email}
            </p>
          </a>

          <a
            href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
            className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-colors space-y-1.5"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-blue-400">
              <Phone className="w-4 h-4" />
              <span>Phone</span>
            </div>
            <p className="text-sm font-medium text-white">{personalInfo.phone}</p>
          </a>

          <a
            href={personalInfo.socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-colors space-y-1.5 group"
          >
            <div className="flex items-center justify-between text-xs font-mono text-blue-400">
              <span className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
            </div>
            <p className="text-sm font-medium text-white">linkedin.com/in/suganthan-g</p>
          </a>

          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-colors space-y-1.5 group"
          >
            <div className="flex items-center justify-between text-xs font-mono text-blue-400">
              <span className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
            </div>
            <p className="text-sm font-medium text-white flex items-center gap-1.5">
              <span>github.com</span>
            </p>
          </a>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <MapPin className="w-4 h-4 text-slate-500" />
          <span>{personalInfo.location}</span>
        </div>
      </motion.div>
    </section>
  );
}
