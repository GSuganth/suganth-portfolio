import React from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { otherProjects } from "../../data/portfolioData";
import SectionHeader from "../common/SectionHeader";

export default function OtherProjectsSection() {
  return (
    <section
      id="other-projects"
      className="scroll-mt-28 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/60"
    >
      <div className="space-y-8">
        <SectionHeader
          eyebrow="Other Projects & Modules"
          title="Additional Production"
          highlight="Integrations"
          subtitle="Core cross-platform backend modules engineered for payment automation, OAuth-authenticated AI tooling, and real-time notifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card rounded-2xl p-6 space-y-4 hover:border-blue-500/35 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-400">
                    <Code2 className="w-4 h-4" />
                    {item.context}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
