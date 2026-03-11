import React from "react";
import { BarChart2, User, Moon, Sun } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Navbar({ darkMode, onToggleDarkMode }: NavbarProps) {
  const navBase =
    "w-full px-8 py-4 flex items-center justify-between sticky top-0 z-10 backdrop-blur";
  const navTheme = darkMode
    ? "border-b border-slate-800 bg-slate-900/90"
    : "border-b border-gray-200 bg-white/95";

  return (
    <nav className={`${navBase} ${navTheme}`}>
      <div className="flex items-center space-x-3">
        <div
          className={`w-7 h-7 rounded flex items-center justify-center ${darkMode ? "bg-blue-500" : "bg-blue-600"}`}
        >
          <BarChart2 className="w-4 h-4 text-white" />
        </div>
        <span
          className={`font-bold text-xl tracking-tight ${
            darkMode ? "text-slate-100" : "text-gray-900"
          }`}
        >
          AI Analyzer Pro
        </span>
      </div>
      <div className="flex items-center space-x-8">
        <div
          className={`hidden md:flex space-x-8 text-sm font-medium ${
            darkMode ? "text-slate-400" : "text-gray-500"
          }`}
        >
          <a
            href="#"
            className={`border-b-2 pb-1 ${
              darkMode
                ? "text-blue-400 border-blue-500"
                : "text-blue-600 border-blue-600"
            }`}
          >
            Dashboard
          </a>
          <a
            href="#"
            className={`pb-1 transition-colors hover:text-${darkMode ? "slate-100" : "gray-900"}`}
          >
            History
          </a>
          <a
            href="#"
            className={`pb-1 transition-colors hover:text-${darkMode ? "slate-100" : "gray-900"}`}
          >
            Settings
          </a>
        </div>
        <button
          type="button"
          onClick={onToggleDarkMode}
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
            darkMode
              ? "bg-slate-800 border-slate-700 text-yellow-300 hover:bg-slate-700"
              : "bg-gray-100 border-gray-200 text-slate-700 hover:bg-gray-200"
          }`}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
        <div className="w-9 h-9 rounded-full bg-orange-200 flex items-center justify-center text-orange-600 cursor-pointer">
          <User className="w-5 h-5" />
        </div>
      </div>
    </nav>
  );
}
