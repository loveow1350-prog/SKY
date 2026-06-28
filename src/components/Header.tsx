import React from "react";
import { Settings, User } from "lucide-react";
import { BasicInfo } from "../types";

interface HeaderProps {
  onNavigate: (tab: "today" | "log" | "settings") => void;
  activeTab: "today" | "log" | "settings";
  basicInfo: BasicInfo | null;
  onGoHome: () => void;
  todaySubScreen: "splash" | "form" | "report";
}

const DEFAULT_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuCORVBwKMMZjyaj2JZ7kqqb1U1OoSAyF-kIxyIrc1RmTB_9aXIJ09c-m7cxAXdwX6wEg5YX2pz0eI3XJiQBCjSAd7_j-gbKDjranr9ArQu3sD7CiPEZMxjFy4IjDDQz-hNoifpjWTG9WggbE2daTQkLfp3rGtyq2VSvaxGMZe_-w75LlWDEcdduESCAGLtqoL61Z-FGCxSS9ePJ-8b_ubveplasAXLHKBzqs32W7zJbt-G6PNLPoVVGsLdG8CEk3sSbs-aWD12MD6U";

export default function Header({ onNavigate, activeTab, basicInfo, onGoHome, todaySubScreen }: HeaderProps) {
  const avatarSrc = basicInfo?.avatarUrl || DEFAULT_AVATAR;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#faf9f6]/90 backdrop-blur-xl border-b border-gray-100 px-4 md:px-8 py-3 flex justify-between items-center max-w-4xl mx-auto">
      {/* Settings Button (Mobile Only) */}
      <button 
        id="btn-header-settings-mobile"
        onClick={() => onNavigate("settings")}
        className={`md:hidden p-2 rounded-full transition-all active:scale-95 ${
          activeTab === "settings" ? "text-[#904a43] bg-[#904a43]/10" : "text-gray-500 hover:text-gray-800"
        }`}
        aria-label="Settings"
      >
        <Settings className="w-5 h-5" />
      </button>

      {/* Logo Container (Centered on Mobile, Left-aligned on Desktop) */}
      <div className="flex items-center gap-2 absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 cursor-pointer" onClick={onGoHome}>
        <h1 className="font-serif text-xl md:text-2xl font-bold text-[#904a43] tracking-tighter">SKY</h1>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
        <button 
          id="btn-nav-home-desktop"
          onClick={onGoHome}
          className={`transition-colors py-1 ${
            activeTab === "today" && todaySubScreen === "splash" ? "text-[#904a43] font-bold border-b-2 border-[#904a43]" : "text-gray-500 hover:text-[#904a43]"
          }`}
        >
          Home
        </button>
        <button 
          id="btn-nav-today-desktop"
          onClick={() => onNavigate("today")}
          className={`transition-colors py-1 ${
            activeTab === "today" && todaySubScreen !== "splash" ? "text-[#904a43] font-bold border-b-2 border-[#904a43]" : "text-gray-500 hover:text-[#904a43]"
          }`}
        >
          Diagnosis
        </button>
        <button 
          id="btn-nav-log-desktop"
          onClick={() => onNavigate("log")}
          className={`transition-colors py-1 ${
            activeTab === "log" ? "text-[#904a43] font-bold border-b-2 border-[#904a43]" : "text-gray-500 hover:text-[#904a43]"
          }`}
        >
          Log
        </button>
        <button 
          id="btn-nav-settings-desktop"
          onClick={() => onNavigate("settings")}
          className={`transition-colors py-1 ${
            activeTab === "settings" ? "text-[#904a43] font-bold border-b-2 border-[#904a43]" : "text-gray-500 hover:text-[#904a43]"
          }`}
        >
          Settings
        </button>
      </nav>

      {/* User profile photo */}
      <button 
        id="btn-header-profile"
        onClick={() => onNavigate("settings")}
        className="w-8 h-8 rounded-full overflow-hidden hover:opacity-80 transition-opacity active:scale-95 border border-gray-200"
        aria-label="User Profile"
      >
        <img 
          id="img-header-profile-avatar"
          alt="User Profile" 
          className="w-full h-full object-cover" 
          src={avatarSrc}
        />
      </button>
    </header>
  );
}
