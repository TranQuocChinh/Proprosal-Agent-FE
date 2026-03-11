import React from "react";
import { motion } from "motion/react";
import {
  Check,
  FolderArchive,
  RefreshCw,
  FileText,
  Eye,
  Download,
  Network,
  Code2,
} from "lucide-react";

interface SuccessViewProps {
  downloadUrl: string | null;
  onReset: () => void;
  darkMode: boolean;
}

export function SuccessView({
  downloadUrl,
  onReset,
  darkMode,
}: SuccessViewProps) {
  return (
    <motion.div
      key="success-view"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto pt-16 pb-24 px-6"
    >
      <div
        className={`flex flex-col md:flex-row md:items-start justify-between mb-12 border-b pb-10 ${
          darkMode ? "border-slate-800" : "border-gray-200"
        }`}
      >
        <div className="max-w-2xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-6 h-6 text-white" strokeWidth={3} />
            </div>
            <h1
              className={`text-4xl font-bold tracking-tight ${
                darkMode ? "text-slate-100" : "text-gray-900"
              }`}
            >
              Analysis Complete!
            </h1>
          </div>
          <p
            className={`text-lg leading-relaxed ${
              darkMode ? "text-slate-400" : "text-gray-600"
            }`}
          >
            Your documents have been processed successfully. Our AI has
            generated comprehensive insights. You can view or download the
            specific reports below.
          </p>
        </div>
        <div className="mt-8 md:mt-0 flex flex-col space-y-3 min-w-[200px]">
          {downloadUrl && (
            <a
              href={downloadUrl}
              download="Proposal_Documents.zip"
              className="flex items-center justify-center space-x-2 px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FolderArchive className="w-5 h-5" />
              <span>Download All (ZIP)</span>
            </a>
          )}
          <button
            onClick={onReset}
            className={
              darkMode
                ? "flex items-center justify-center space-x-2 px-6 py-3.5 bg-slate-900 border border-slate-700 text-slate-100 font-semibold rounded-lg hover:bg-slate-800 transition-colors"
                : "flex items-center justify-center space-x-2 px-6 py-3.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            }
          >
            <RefreshCw className="w-5 h-5" />
            <span>Analyze Another File</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div
          className={`rounded-xl overflow-hidden flex flex-col border ${
            darkMode
              ? "bg-slate-900 border-slate-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div
            className={`h-48 flex items-center justify-center ${
              darkMode ? "bg-slate-800" : "bg-[#f0f4f8]"
            }`}
          >
            <FileText className="w-20 h-20 text-[#8ba3d4]" />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3
                className={`text-xl font-bold ${
                  darkMode ? "text-slate-100" : "text-gray-900"
                }`}
              >
                Requirement
              </h3>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                DOCX
              </span>
            </div>
            <p
              className={`text-sm mb-8 flex-1 leading-relaxed ${
                darkMode ? "text-slate-400" : "text-gray-500"
              }`}
            >
              A concise overview of the main findings, key takeaways, and
              strategic recommendations extracted from your document.
            </p>
            <div className="flex items-center space-x-3">
              <button
                className={
                  darkMode
                    ? "flex-1 flex items-center justify-center space-x-2 py-2.5 bg-slate-900 border border-slate-700 text-slate-100 rounded-lg hover:bg-slate-800 transition-colors text-sm font-semibold"
                    : "flex-1 flex items-center justify-center space-x-2 py-2.5 bg-[#f8f9fa] border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm font-semibold"
                }
              >
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-semibold">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          className={`rounded-xl overflow-hidden flex flex-col border ${
            darkMode
              ? "bg-slate-900 border-slate-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div
            className={`h-48 flex items-center justify-center ${
              darkMode ? "bg-slate-800" : "bg-[#fdf5ff]"
            }`}
          >
            <Network className="w-20 h-20 text-[#d4b3e6]" />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3
                className={`text-xl font-bold ${
                  darkMode ? "text-slate-100" : "text-gray-900"
                }`}
              >
                Architecture
              </h3>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                DOCX
              </span>
            </div>
            <p
              className={`text-sm mb-8 flex-1 leading-relaxed ${
                darkMode ? "text-slate-400" : "text-gray-500"
              }`}
            >
              An in-depth breakdown of the system architecture, applied
              methodologies, and structural design.
            </p>
            <div className="flex items-center space-x-3">
              <button
                className={
                  darkMode
                    ? "flex-1 flex items-center justify-center space-x-2 py-2.5 bg-slate-900 border border-slate-700 text-slate-100 rounded-lg hover:bg-slate-800 transition-colors text-sm font-semibold"
                    : "flex-1 flex items-center justify-center space-x-2 py-2.5 bg-[#f8f9fa] border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm font-semibold"
                }
              >
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-semibold">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div
          className={`rounded-xl overflow-hidden flex flex-col border ${
            darkMode
              ? "bg-slate-900 border-slate-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div
            className={`h-48 flex items-center justify-center ${
              darkMode ? "bg-slate-800" : "bg-[#f4f6f8]"
            }`}
          >
            <Code2 className="w-20 h-20 text-[#b0b8c1]" />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3
                className={`text-xl font-bold ${
                  darkMode ? "text-slate-100" : "text-gray-900"
                }`}
              >
                Estimate
              </h3>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                XLSX
              </span>
            </div>
            <p
              className={`text-sm mb-8 flex-1 leading-relaxed ${
                darkMode ? "text-slate-400" : "text-gray-500"
              }`}
            >
              Raw data points, effort estimations, performance metrics, and
              structured cost breakdowns.
            </p>
            <div className="flex items-center space-x-3">
              <button
                className={
                  darkMode
                    ? "flex-1 flex items-center justify-center space-x-2 py-2.5 bg-slate-900 border border-slate-700 text-slate-100 rounded-lg hover:bg-slate-800 transition-colors text-sm font-semibold"
                    : "flex-1 flex items-center justify-center space-x-2 py-2.5 bg-[#f8f9fa] border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm font-semibold"
                }
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-semibold">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
