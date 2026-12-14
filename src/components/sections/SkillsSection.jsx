import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Layout,
  Network,
  Database,
  Plug,
  Wrench,
} from "lucide-react";
import { skillsData } from "../../data/portfolioData";
import SectionHeader from "../common/SectionHeader";

const iconMap = {
  Code2,
  Server,
  Layout,
  Network,
  Database,
  Plug,
  Wrench,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-28 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/60"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Technologies &"
          highlight="Architecture Stack"
          subtitle="Production-tested tools and frameworks across Java backend services, React/Next.js frontends, relational databases, and third-party APIs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillsData.map((group, idx) => {
            const Icon = iconMap[group.icon] || Server;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="surface-card rounded-2xl p-6 space-y-4 hover:border-blue-500/35 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-blue-500/40 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
