import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import BottomNavBar from "./components/BottomNavBar";
import SplashView from "./components/SplashView";
import FormView from "./components/FormView";
import ReportView from "./components/ReportView";
import HistoryView from "./components/HistoryView";
import SettingsView from "./components/SettingsView";
import { BasicInfo, TodayState, SkyReport, SavedReport } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"today" | "log" | "settings">("today");
  
  // "Today" flow sub-screens: "splash" | "form" | "report"
  const [todaySubScreen, setTodaySubScreen] = useState<"splash" | "form" | "report">("splash");

  // Profile Basic Info State
  const [basicInfo, setBasicInfo] = useState<BasicInfo | null>(() => {
    try {
      const saved = localStorage.getItem("sky_basic_info");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // History Logs State
  const [logs, setLogs] = useState<SavedReport[]>(() => {
    try {
      const saved = localStorage.getItem("sky_logs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Current active report displayed on report subscreen
  const [activeReport, setActiveReport] = useState<SkyReport | null>(null);
  const [activeLogId, setActiveLogId] = useState<string | null>(null);
  const [activeLogAnswers, setActiveLogAnswers] = useState<string[]>(["", "", ""]);
  const [activeLogSavedAt, setActiveLogSavedAt] = useState<string | undefined>(undefined);

  // Loading state for API generation
  const [isLoading, setIsLoading] = useState(false);

  // Sync basic profile data to localStorage
  const handleSaveProfile = (info: BasicInfo) => {
    setBasicInfo(info);
    localStorage.setItem("sky_basic_info", JSON.stringify(info));
  };

  // Sync logs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("sky_logs", JSON.stringify(logs));
  }, [logs]);

  // Handle deletion of a log
  const handleDeleteLog = (id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
    if (activeLogId === id) {
      setActiveReport(null);
      setActiveLogId(null);
      setTodaySubScreen("splash");
    }
  };

  // Clear all data (factory reset)
  const handleClearAllData = () => {
    localStorage.removeItem("sky_basic_info");
    localStorage.removeItem("sky_logs");
    setBasicInfo(null);
    setLogs([]);
    setActiveReport(null);
    setActiveLogId(null);
    setTodaySubScreen("splash");
    setActiveTab("today");
  };

  // Submit diagnosis form to fetch dynamic Gemini report
  const handleFormSubmit = async (info: BasicInfo, todayState: TodayState) => {
    setIsLoading(true);
    
    // Automatically save profile if not already set or updated
    handleSaveProfile(info);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ basicInfo: info, todayState }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error ${response.status}`);
      }

      const generatedReport: SkyReport = await response.json();
      
      // Save newly generated report to history logs
      const logId = `log-${Date.now()}`;
      const newSavedReport: SavedReport = {
        id: logId,
        timestamp: new Date().toISOString(),
        basicInfo: info,
        todayState,
        report: generatedReport,
        reflectionAnswers: ["", "", ""],
      };

      setLogs((prev) => [newSavedReport, ...prev]);
      
      // Update active states to display report
      setActiveReport(generatedReport);
      setActiveLogId(logId);
      setActiveLogAnswers(["", "", ""]);
      setActiveLogSavedAt(undefined);
      setTodaySubScreen("report");
    } catch (err: any) {
      console.error(err);
      alert(`리포트 생성 중 요류가 발생했습니다: ${err.message || err}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Save/Update evening reflection answers
  const handleSaveReflection = (answers: string[]) => {
    if (!activeLogId) return;

    setLogs((prev) => 
      prev.map((log) => {
        if (log.id === activeLogId) {
          return {
            ...log,
            reflectionAnswers: answers,
            reflectionSavedAt: new Date().toISOString(),
          };
        }
        return log;
      })
    );
    setActiveLogAnswers(answers);
    setActiveLogSavedAt(new Date().toISOString());
  };

  // Select a past log to view
  const handleSelectLog = (savedReport: SavedReport) => {
    setActiveReport(savedReport.report);
    setActiveLogId(savedReport.id);
    setActiveLogAnswers(savedReport.reflectionAnswers || ["", "", ""]);
    setActiveLogSavedAt(savedReport.reflectionSavedAt);
    setTodaySubScreen("report");
    setActiveTab("today");
  };

  // Render current view depending on tab and subscreen
  const renderTabContent = () => {
    switch (activeTab) {
      case "settings":
        return (
          <SettingsView
            initialBasicInfo={basicInfo}
            onSave={handleSaveProfile}
            onClearAllData={handleClearAllData}
          />
        );
      case "log":
        return (
          <HistoryView
            logs={logs}
            onSelect={handleSelectLog}
            onDelete={handleDeleteLog}
            onNavigateToForm={() => {
              setTodaySubScreen("form");
              setActiveTab("today");
            }}
          />
        );
      case "today":
      default:
        if (todaySubScreen === "splash") {
          return (
            <SplashView
              onStart={() => {
                // If they have saved basic profile info, prefill it!
                setTodaySubScreen("form");
              }}
            />
          );
        } else if (todaySubScreen === "form" || isLoading) {
          return (
            <FormView
              initialBasicInfo={basicInfo}
              onSubmit={handleFormSubmit}
              isLoading={isLoading}
            />
          );
        } else if (todaySubScreen === "report" && activeReport) {
          return (
            <ReportView
              report={activeReport}
              initialAnswers={activeLogAnswers}
              reflectionSavedAt={activeLogSavedAt}
              onBack={() => {
                // Return to form or splash
                setTodaySubScreen("form");
              }}
              onSaveReflection={handleSaveReflection}
            />
          );
        }
        return <SplashView onStart={() => setTodaySubScreen("form")} />;
    }
  };

  const handleGoHome = () => {
    setActiveTab("today");
    setTodaySubScreen("splash");
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-800 font-sans flex flex-col selection:bg-[#ffd8ea] selection:text-[#2f1123]">
      {/* Universal Header */}
      <Header 
        activeTab={activeTab} 
        onNavigate={(tab) => {
          setActiveTab(tab);
          // If navigating to today, default to form if we already exited splash once, but logo/Home button is required for splash
          if (tab === "today" && todaySubScreen === "splash") {
            setTodaySubScreen("form");
          }
        }} 
        basicInfo={basicInfo} 
        onGoHome={handleGoHome}
        todaySubScreen={todaySubScreen}
      />

      {/* Main Container */}
      <main className="flex-1 w-full pt-20 pb-24 md:pt-28 md:pb-8 max-w-4xl mx-auto flex flex-col justify-start px-4">
        {renderTabContent()}
      </main>

      {/* Persistent Elegant Footer with Home Button (at the absolute bottom) */}
      <footer className="w-full max-w-4xl mx-auto pb-32 md:pb-10 px-6 flex flex-col items-center justify-center gap-2 border-t border-gray-100/80 pt-6 mt-auto">
        {!(activeTab === "today" && todaySubScreen === "splash") && (
          <button
            id="btn-global-footer-home"
            onClick={handleGoHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#904a43] bg-[#904a43]/5 hover:bg-[#904a43]/10 px-5 py-2.5 rounded-full transition-all active:scale-95 border border-[#904a43]/10 hover:border-[#904a43]/20 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">home</span>
            <span>Home (처음 화면으로 돌아가기)</span>
          </button>
        )}
        <p className="text-[10px] text-gray-400 font-mono mt-1">© 2026 SKY (Super lucKy new emploYee). All rights reserved.</p>
      </footer>

      {/* Responsive bottom navigation */}
      <BottomNavBar 
        activeTab={activeTab} 
        onNavigate={(tab) => {
          setActiveTab(tab);
          if (tab === "today" && todaySubScreen === "splash") {
            setTodaySubScreen("form");
          }
        }} 
        onGoHome={handleGoHome}
        todaySubScreen={todaySubScreen}
      />
    </div>
  );
}
