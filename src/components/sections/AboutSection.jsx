import React from "react";
import { motion } from "framer-motion";
import { Server, Layout, Database, ShieldCheck } from "lucide-react";
import { personalInfo, aboutHighlights } from "../../data/portfolioData";
import SectionHeader from "../common/SectionHeader";

const iconMap = {
  Server,
  Layout,
  Database,
  ShieldCheck,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-28 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/60"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="About Me"
          title="Full Stack Engineering"
          highlight="Built for Production"
          subtitle="Focused on clean architecture, transactional data integrity, and reliable end-to-end delivery from database schema to React UI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Overview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h3 className="text-lg font-bold text-white">Engineering Overview</h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {personalInfo.summary}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experienced in payment gateways (Razorpay, Cashfree, Zoho Billing), logistics APIs
              (Delhivery, Shiprocket, Shadowfax), real-time WebSockets, and OAuth-authenticated
              Model Context Protocol (MCP) integrations within Agile/Scrum teams.
            </p>
          </motion.div>

          {/* 4 Engineering Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || Server;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="surface-card rounded-2xl p-5 sm:p-6 space-y-3 hover:border-blue-500/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
