import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { educationData, certificationsData } from "../../data/portfolioData";
import SectionHeader from "../common/SectionHeader";

export default function EducationCertificationsSection() {
  return (
    <section
      id="education"
      className="scroll-mt-28 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/60"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="Education & Certifications"
          title="Academic Foundation &"
          highlight="Credentials"
          subtitle="Formal computer applications degree paired with industry-recognized Java and full-stack certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              Education
            </h3>
            {educationData.map((edu) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4 }}
                className="surface-card rounded-2xl p-6 space-y-4 hover:border-blue-500/35 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/25">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.duration}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 text-slate-200 border border-slate-800">
                    Score: {edu.score}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                  <p className="text-sm font-medium text-blue-300">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {edu.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-400" />
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="surface-card rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-blue-500/35 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-white">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-blue-300">
                      {cert.issuer}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-1">
                      {cert.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
