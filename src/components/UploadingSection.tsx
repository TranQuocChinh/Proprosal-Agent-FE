import React from "react";
import { Loader2 } from "lucide-react";

interface UploadingSectionProps {
  darkMode: boolean;
}

export function UploadingSection({ darkMode }: UploadingSectionProps) {
  const containerClasses = darkMode
    ? "w-full border border-slate-800 bg-slate-900 rounded-xl p-16 flex flex-col items-center justify-center py-24"
    : "w-full border border-gray-200 bg-white rounded-xl p-16 flex flex-col items-center justify-center py-24";

  return (
    <div className={containerClasses}>
      <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-6" />
      <h3
        className={`text-xl font-semibold mb-2 ${
          darkMode ? "text-slate-100" : "text-gray-900"
        }`}
      >
        Analyzing Document...
      </h3>
      <p
        className={`text-center max-w-md ${
          darkMode ? "text-slate-400" : "text-gray-500"
        }`}
      >
        Our AI is processing your document to generate the requirement,
        architecture, and estimate reports.
      </p>
    </div>
  );
}
