import React from "react";
import { AlertCircle } from "lucide-react";

interface ErrorSectionProps {
  errorMessage: string;
  onRetry: () => void;
  darkMode: boolean;
}

export function ErrorSection({
  errorMessage,
  onRetry,
  darkMode,
}: ErrorSectionProps) {
  const containerClasses = darkMode
    ? "w-full border border-red-500/40 bg-red-950/40 rounded-xl p-16 flex flex-col items-center justify-center py-20"
    : "w-full border border-red-200 bg-red-50 rounded-xl p-16 flex flex-col items-center justify-center py-20";

  return (
    <div className={containerClasses}>
      <AlertCircle className="w-16 h-16 text-red-500 mb-6" />
      <h3
        className={`text-xl font-semibold mb-2 ${
          darkMode ? "text-slate-100" : "text-gray-900"
        }`}
      >
        Analysis Failed
      </h3>
      <p
        className={`text-center max-w-md mb-8 ${
          darkMode ? "text-red-300" : "text-red-600"
        }`}
      >
        {errorMessage}
      </p>
      <button
        onClick={onRetry}
        className={
          darkMode
            ? "px-6 py-2.5 bg-slate-900 border border-slate-700 text-slate-100 font-medium rounded-lg hover:bg-slate-800 transition-colors"
            : "px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        }
      >
        Try Again
      </button>
    </div>
  );
}
