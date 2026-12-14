import React from "react";
import { FileDown } from "lucide-react";
import { downloadResumePdf } from "../../utils/resumeDownload";

export default function ResumeButton({
  variant = "primary",
  size = "md",
  className = "",
  label = "Download Resume",
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]";

  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-500 text-white shadow-accent-glow hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700/80 hover:border-blue-500/50",
    compact:
      "bg-blue-600/15 hover:bg-blue-600/25 text-blue-300 border border-blue-500/30 hover:border-blue-400/60",
  };

  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-3.5 text-sm sm:text-base",
  };

  return (
    <button
      type="button"
      onClick={downloadResumePdf}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      aria-label="Download Suganthan G Resume PDF"
    >
      <FileDown className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
