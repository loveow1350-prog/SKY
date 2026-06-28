import React from "react";
import { motion } from "motion/react";
import { Trash2, Calendar, Sparkles, BookOpen, ChevronRight, History } from "lucide-react";
import { SavedReport } from "../types";

interface HistoryViewProps {
  logs: SavedReport[];
  onSelect: (log: SavedReport) => void;
  onDelete: (id: string) => void;
  onNavigateToForm: () => void;
}

export default function HistoryView({ logs, onSelect, onDelete, onNavigateToForm }: HistoryViewProps) {
  const handleDeleteClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Avoid triggering card selection
    if (confirm("정말로 이 기록을 삭제하시겠습니까?")) {
      onDelete(id);
    }
  };

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] max-w-md mx-auto text-center px-6">
        <div className="w-16 h-16 bg-[#904a43]/5 rounded-full flex items-center justify-center mb-6 border border-[#904a43]/10">
          <History className="w-8 h-8 text-[#904a43]/70" />
        </div>
        <h3 className="font-serif text-lg font-bold text-gray-800 mb-2">저장된 기록이 없습니다</h3>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          생년월일 분석과 오늘 컨디션을 연결하여 하루를 기록하고 맞춤형 마인드셋을 처방받아 보세요.
        </p>
        <button
          id="btn-history-start"
          onClick={onNavigateToForm}
          className="px-6 py-3 bg-[#904a43] hover:bg-[#ba1a1a] text-white font-serif rounded-full text-sm font-semibold shadow-md active:scale-95 transition-all"
        >
          첫 일지 작성하기
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto px-4 pb-20"
    >
      <div className="px-2">
        <h2 className="font-serif text-2xl font-bold text-[#904a43] mb-2">나의 성장 일지</h2>
        <p className="text-sm text-gray-600">
          그동안 저장된 사주 오행 리포트와 나의 저녁 성찰 내역입니다.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {logs.map((log) => {
          const hasReflection = log.reflectionAnswers && log.reflectionAnswers.some((ans) => ans.trim() !== "");
          const primaryElement = log.report?.disposition?.title?.split(" ")[0] || "목(木)";

          return (
            <div
              id={`history-card-${log.id}`}
              key={log.id}
              onClick={() => onSelect(log)}
              className="bg-white hover:bg-gray-50/50 rounded-2xl p-5 border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.01)] transition-all cursor-pointer group flex items-start justify-between gap-4"
            >
              <div className="flex flex-col gap-2.5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#904a43] bg-[#904a43]/5 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{log.todayState.date}</span>
                  </span>
                  
                  {hasReflection && (
                    <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      <span>성찰 완료</span>
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="font-sans text-base font-bold text-gray-900 group-hover:text-[#904a43] transition-colors mb-1 truncate">
                    {log.report?.userName}님의 하루 처방: "{log.report?.dailyAdvice?.headline}"
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed truncate">
                    컨디션: {log.todayState.condition} | 목표: {log.todayState.goal} | 오행: {primaryElement}
                  </p>
                </div>

                {hasReflection && (
                  <div className="bg-[#faf9f6] rounded-xl p-3 border border-gray-50 text-xs text-gray-600 leading-relaxed italic truncate">
                    " {log.reflectionAnswers?.find(ans => ans.trim() !== "")} ... "
                  </div>
                )}
              </div>

              <div className="flex flex-col items-end justify-between h-full py-1 shrink-0 self-stretch">
                <button
                  id={`btn-delete-${log.id}`}
                  onClick={(e) => handleDeleteClick(e, log.id)}
                  className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-all"
                  title="기록 삭제"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all mt-auto" />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
