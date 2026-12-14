import React from "react";

export default function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="max-w-2xl space-y-3">
      {eyebrow && (
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-400">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}{" "}
        {highlight && <span className="text-gradient-accent">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
