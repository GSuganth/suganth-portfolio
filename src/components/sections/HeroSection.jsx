import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import ResumeButton from "../common/ResumeButton";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="scroll-mt-28 pt-32 sm:pt-36 lg:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <motion.div
          className="lg:col-span-7 space-y-6"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Availability & Location Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              {personalInfo.availability} · {personalInfo.experience} Experience
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              {personalInfo.location}
            </span>
          </div>

          {/* Name & Roles */}
          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              {personalInfo.name}
            </h1>
            <p className="text-lg sm:text-2xl font-heading font-semibold text-gradient-accent">
              {personalInfo.primaryRole} · {personalInfo.secondaryRole}
            </p>
          </div>

          {/* Headline & Intro */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {personalInfo.summary}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <ResumeButton variant="primary" size="lg" label="Download Resume" />

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base border border-slate-700/80 hover:border-blue-500/40 transition-all group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 font-semibold text-sm sm:text-base border border-slate-800 hover:border-slate-700 transition-all"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-blue-300 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              <span>linkedin.com/in/suganthan-g</span>
            </a>
            <span className="text-slate-700" aria-hidden="true">•</span>
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-blue-300 transition-colors"
            >
              <Github className="w-4 h-4 text-slate-300" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
            {personalInfo.stats.map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <p className="text-2xl sm:text-3xl font-bold font-heading text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Clean Engineering Profile Card */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-5 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">developer.profile</p>
                  <p className="text-sm font-semibold text-white">Production Stack</p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                Java 21 · Spring 3.x
              </span>
            </div>

            <div className="font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 text-slate-300 bg-[#070B16] p-4 rounded-xl border border-slate-800/90 overflow-x-auto">
              <div>
                <span className="text-indigo-400">const</span>{" "}
                <span className="text-blue-300">engineer</span> = {"{"}
              </div>
              <div className="pl-4">
                <span className="text-slate-400">role:</span>{" "}
                <span className="text-slate-100">"Java Full Stack Developer"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">backend:</span>{" "}
                <span className="text-slate-100">["Java 21", "Spring Boot 3.x", "JPA"]</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">frontend:</span>{" "}
                <span className="text-slate-100">["React.js", "Next.js", "Vite"]</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">databases:</span>{" "}
                <span className="text-slate-100">["PostgreSQL", "MySQL", "Flyway"]</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">security:</span>{" "}
                <span className="text-slate-100">["JWT", "OAuth 2.0", "RBAC", "MCP"]</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">status:</span>{" "}
                <span className="text-blue-400">"Immediate Joiner"</span>
              </div>
              <div>{"};"}</div>
            </div>

            <div className="space-y-2.5 pt-1">
              {[
                "5+ live platforms across logistics & e-commerce",
                "Razorpay, Cashfree, Zoho Billing & courier APIs",
                "WebSockets, FCM push alerts & AWS S3 storage",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
