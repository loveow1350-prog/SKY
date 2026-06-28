import React from "react";
import { Home, Calendar, History, User } from "lucide-react";

interface BottomNavBarProps {
  activeTab: "today" | "log" | "settings";
  onNavigate: (tab: "today" | "log" | "settings") => void;
  onGoHome: () => void;
  todaySubScreen: "splash" | "form" | "report";
}

export default function BottomNavBar({ activeTab, onNavigate, onGoHome, todaySubScreen }: BottomNavBarProps) {
  const isHomeActive = activeTab === "today" && todaySubScreen === "splash";

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-4 pb-8 pt-2 bg-white/90 backdrop-blur-xl border-t border-gray-100 shadow-[0_-4px_20px_0_rgba(13,28,50,0.04)] rounded-t-2xl">
      {/* Home Tab */}
      <button
        id="btn-bottom-home"
        onClick={onGoHome}
        className={`flex flex-col items-center justify-center py-1 w-14 transition-all duration-150 active:scale-95 ${
          isHomeActive
            ? "text-[#904a43] font-semibold -translate-y-0.5"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <Home className={`w-5 h-5 mb-1 ${isHomeActive ? "fill-[#904a43]/10" : ""}`} />
        <span className="text-[10px]">Home</span>
      </button>

      {/* Diagnostic Tab */}
      <button
        id="btn-bottom-today"
        onClick={() => onNavigate("today")}
        className={`flex flex-col items-center justify-center py-1 w-14 transition-all duration-150 active:scale-95 ${
          activeTab === "today" && !isHomeActive
            ? "text-[#904a43] font-semibold -translate-y-0.5"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <Calendar className={`w-5 h-5 mb-1 ${activeTab === "today" && !isHomeActive ? "fill-[#904a43]/10" : ""}`} />
        <span className="text-[10px]">Diagnosis</span>
      </button>

      {/* Log Tab */}
      <button
        id="btn-bottom-log"
        onClick={() => onNavigate("log")}
        className={`flex flex-col items-center justify-center py-1 w-14 transition-all duration-150 active:scale-95 ${
          activeTab === "log"
            ? "text-[#904a43] font-semibold -translate-y-0.5"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <History className="w-5 h-5 mb-1" />
        <span className="text-[10px]">Log</span>
      </button>

      {/* Settings Tab */}
      <button
        id="btn-bottom-settings"
        onClick={() => onNavigate("settings")}
        className={`flex flex-col items-center justify-center py-1 w-14 transition-all duration-150 active:scale-95 ${
          activeTab === "settings"
            ? "text-[#904a43] font-semibold -translate-y-0.5"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <User className="w-5 h-5 mb-1" />
        <span className="text-[10px]">Settings</span>
      </button>
    </nav>
  );
}
