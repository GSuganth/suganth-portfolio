import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Layers, Lightbulb, UserCheck } from "lucide-react";
import { featuredProjects } from "../../data/portfolioData";
import SectionHeader from "../common/SectionHeader";

export default function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-28 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/60"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Production Systems &"
          highlight="Flagship Builds"
          subtitle="Real-world full-stack and backend systems engineered with Java 21, Spring Boot 3.x, PostgreSQL, React.js, WebSockets, and automated payment & logistics APIs."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 hover:border-blue-500/40 transition-colors"
            >
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/25">
                    <Layers className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Problem Solved & Contribution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/75 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-blue-400 flex items-center gap-1.5 font-semibold">
                    <Lightbulb className="w-3.5 h-3.5" />
                    Problem Solved
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/75 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-1.5 font-semibold">
                    <UserCheck className="w-3.5 h-3.5" />
                    My Contribution
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.contribution}
                  </p>
                </div>
              </div>

              {/* Important Features */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Key Features &amp; Engineering Highlights
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 text-slate-200 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
