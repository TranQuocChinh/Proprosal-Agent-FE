import React from "react";
import { motion } from "motion/react";
import { UploadCloud, FileText } from "lucide-react";

interface UploadSectionProps {
  file: File | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUpload: () => void;
  onBrowseClick: () => void;
  darkMode: boolean;
}

export function UploadSection({
  file,
  fileInputRef,
  onDragOver,
  onDrop,
  onFileSelect,
  onUpload,
  onBrowseClick,
  darkMode,
}: UploadSectionProps) {
  const dropZoneClasses = darkMode
    ? "w-full border-2 border-dashed border-blue-500/40 bg-slate-900 rounded-xl p-16 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 transition-colors"
    : "w-full border-2 border-dashed border-blue-200 bg-[#f0f4f8] rounded-xl p-16 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors";

  const recentCardClasses = darkMode
    ? "bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between"
    : "bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between";

  return (
    <>
      <div
        className={dropZoneClasses}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onClick={onBrowseClick}
      >
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
            darkMode ? "bg-slate-800" : "bg-white"
          }`}
        >
          <UploadCloud className="w-8 h-8 text-blue-600" />
        </div>
        <h3
          className={`text-xl font-semibold mb-2 ${
            darkMode ? "text-slate-100" : "text-gray-900"
          }`}
        >
          Drag and Drop files here
        </h3>
        <p className={darkMode ? "text-slate-400 mb-6" : "text-gray-500 mb-6"}>
          or click to browse your computer
        </p>
        <button className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Browse files
        </button>
        <p
          className={`text-sm mt-6 ${darkMode ? "text-slate-500" : "text-gray-400"}`}
        >
          Supported file types: DOC, DOCX (Max 50MB)
        </p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileSelect}
          accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
        />
      </div>

      {file && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12"
        >
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`text-lg font-semibold ${
                darkMode ? "text-slate-100" : "text-gray-900"
              }`}
            >
              Recent Uploads
            </h3>
            <button className="text-sm text-blue-500 font-medium hover:underline">
              View all
            </button>
          </div>
          <div className={recentCardClasses}>
            <div className="flex items-center space-x-4">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  darkMode ? "bg-slate-800" : "bg-blue-50"
                }`}
              >
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p
                  className={`text-sm font-semibold ${
                    darkMode ? "text-slate-100" : "text-gray-900"
                  }`}
                >
                  {file.name}
                </p>
                <p
                  className={`text-xs mt-0.5 ${darkMode ? "text-slate-400" : "text-gray-500"}`}
                >
                  {(file.size / 1024 / 1024).toFixed(2)} MB • Ready to analyze
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpload();
              }}
              className={
                darkMode
                  ? "px-5 py-2 bg-emerald-500/10 text-emerald-300 font-semibold rounded-lg hover:bg-emerald-500/20 transition-colors text-sm"
                  : "px-5 py-2 bg-green-50 text-green-700 font-semibold rounded-lg hover:bg-green-100 transition-colors text-sm"
              }
            >
              Analyze Now
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}
