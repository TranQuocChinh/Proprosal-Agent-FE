import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { UploadSection } from "./components/UploadSection";
import { UploadingSection } from "./components/UploadingSection";
import { ErrorSection } from "./components/ErrorSection";
import { SuccessView } from "./components/SuccessView";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<
    "idle" | "uploading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSetFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    const validExtensions = [".doc", ".docx"];
    const fileName = selectedFile.name.toLowerCase();
    const isValid = validExtensions.some((ext) => fileName.endsWith(ext));

    if (!isValid) {
      setErrorMessage("Chỉ hỗ trợ định dạng .doc hoặc .docx");
      setStatus("error");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setStatus("idle");
    setErrorMessage("");
  };

  const handleUpload = async () => {
    if (!file) return;

    setStatus("uploading");
    setErrorMessage("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || ""}/api/v1/agents/workflow/run-download`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        try {
          const data = JSON.parse(errorText);
          // Backend trả về lỗi 400 với message trong field "detail" cho trường hợp file không hợp lệ
          if (data.detail) {
            throw new Error(data.detail);
          }
          throw new Error(`Lỗi server: ${response.status}`);
        } catch (e: any) {
          // Nếu đã throw Error với message cụ thể thì ném tiếp
          if (e.message && e.message !== `Lỗi server: ${response.status}` && !e.message.startsWith("Unexpected")) {
            throw e;
          }
          throw new Error(`Lỗi server: ${response.status}`);
        }
      }

      const blob = await response.blob();

      // Check if response is actually JSON (invalid request case)
      if (blob.size < 10000 && (blob.type.includes("json") || blob.type === "" || blob.type.includes("text"))) {
        const text = await blob.text();
        try {
          const data = JSON.parse(text);
          if (data?.parser_output?.is_valid_request === false) {
            throw new Error(
              data.parser_output.refusal_reason ||
                "Nội dung file không hợp lệ, không liên quan đến yêu cầu dự án.",
            );
          }
        } catch (e: any) {
          if (e instanceof SyntaxError) {
            // Not JSON, treat as normal file - continue below
          } else {
            throw e;
          }
        }
      }

      if (blob.size === 0) {
        throw new Error("File trả về rỗng. Vui lòng kiểm tra lại nội dung tài liệu.");
      }

      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
      setStatus("success");
    } catch (error: any) {
      console.error("Upload error:", error);
      setErrorMessage(
        error.message || "Đã xảy ra lỗi trong quá trình xử lý file.",
      );
      setStatus("error");
    }
  };

  const handleReset = () => {
    setFile(null);
    setStatus("idle");
    setErrorMessage("");
    if (downloadUrl) {
      window.URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
        isDarkMode
          ? "bg-[#020617] text-slate-100"
          : "bg-[#f8f9fa] text-gray-900"
      }`}
    >
      <Navbar
        darkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {(status === "idle" ||
            status === "uploading" ||
            status === "error") && (
            <motion.div
              key="upload-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl mx-auto pt-16 pb-24 px-6"
            >
              <h1
                className={`text-4xl font-bold mb-4 tracking-tight ${
                  isDarkMode ? "text-slate-100" : "text-gray-900"
                }`}
              >
                AI Document Analysis
              </h1>
              <p
                className={`text-lg mb-12 max-w-2xl ${
                  isDarkMode ? "text-slate-400" : "text-gray-500"
                }`}
              >
                Upload your documents for AI analysis and download results in
                ZIP or individual formats.
              </p>

              {status === "idle" && (
                <UploadSection
                  file={file}
                  fileInputRef={fileInputRef}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onFileSelect={handleFileSelect}
                  onUpload={handleUpload}
                  onBrowseClick={handleBrowseClick}
                  darkMode={isDarkMode}
                />
              )}

              {status === "uploading" && (
                <UploadingSection darkMode={isDarkMode} />
              )}

              {status === "error" && (
                <ErrorSection
                  errorMessage={errorMessage}
                  onRetry={handleReset}
                  darkMode={isDarkMode}
                />
              )}
            </motion.div>
          )}

          {status === "success" && (
            <SuccessView
              downloadUrl={downloadUrl}
              onReset={handleReset}
              darkMode={isDarkMode}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
