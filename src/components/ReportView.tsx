import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Calendar, Clock, User, Award, Key, Sparkles, BookOpen, 
  HelpCircle, Coffee, AlertCircle, Edit3, CheckCircle, ArrowLeft, RefreshCw, Home
} from "lucide-react";
import { SkyReport, SavedReport } from "../types";

interface ReportViewProps {
  report: SkyReport;
  onBack: () => void;
  onSaveReflection: (answers: string[]) => void;
  initialAnswers?: string[];
  reflectionSavedAt?: string;
}

export default function ReportView({ 
  report, 
  onBack, 
  onSaveReflection, 
  initialAnswers = ["", "", ""],
  reflectionSavedAt 
}: ReportViewProps) {
  const [answers, setAnswers] = useState<string[]>(initialAnswers);
  const [isSaved, setIsSaved] = useState(!!reflectionSavedAt);

  const handleAnswerChange = (index: number, text: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = text;
    setAnswers(newAnswers);
    setIsSaved(false); // Reset saved status if changed
  };

  const handleSave = () => {
    onSaveReflection(answers);
    setIsSaved(true);
  };

  // Helper to map English icon name to Material Symbol or Lucide icon
  const renderItemIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case "edit_note":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">edit_note</span>;
      case "list_alt":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">list_alt</span>;
      case "local_cafe":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">local_cafe</span>;
      case "self_improvement":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">self_improvement</span>;
      case "psychology":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">psychology</span>;
      case "schedule":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">schedule</span>;
      case "warning":
        return <span className="material-symbols-outlined text-xl text-[#e60012]">warning</span>;
      default:
        return <span className="material-symbols-outlined text-xl text-[#e60012]">star</span>;
    }
  };

  // Safe percentage helper
  const getPercent = (val: number | undefined) => (val !== undefined ? val : 20);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto px-4 pb-20"
    >
      {/* Back Button / Navigation Header */}
      <div className="flex justify-between items-center px-1">
        <button
          id="btn-report-back"
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors py-2 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>다시 입력하기</span>
        </button>

        <span className="text-xs font-mono text-gray-400">
          SKY Report ID: {report.date?.replace(/-/g, "")}
        </span>
      </div>

      {/* Header Section */}
      <section className="mb-4 mt-2 text-center md:text-left">
        <h2 className="font-sans text-xs md:text-sm text-[#e60012] tracking-widest uppercase font-bold mb-1">
          Daily SKY REPORT
        </h2>
        <h3 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3 leading-tight">
          {report.userName}님,
          <br />
          새로운 하루를 준비합니다.
        </h3>
        <p className="font-sans text-sm text-gray-500">{report.date} {report.dayOfWeek}</p>
      </section>

      {/* Grid Cards Container */}
      <div className="flex flex-col gap-6">
        
        {/* Card 1: 주요 일정 요약 */}
        <article className="luxury-card rounded-2xl p-6 text-white border border-[#fed65b]/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0d1c32] via-[#181837] to-[#0d1c32] opacity-90" />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-sans text-base font-bold text-[#fed65b] mb-1">주요 일정 요약</h4>
                <p className="text-xs text-gray-300">{report.scheduleSummary?.title || "오늘의 주요 루틴"}</p>
              </div>
              <span className="material-symbols-outlined text-[#fed65b] text-2xl" style={{ fontVariationSettings: "'FILL' 0" }}>schedule</span>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10">
              <p className="font-sans text-sm leading-relaxed text-gray-200">
                "{report.scheduleSummary?.desc}"
              </p>
            </div>
          </div>
        </article>

        {/* Card 2: 나의 기본 오행 성향 */}
        <article className="luxury-card-light rounded-2xl p-6 flex flex-col justify-between border border-gray-100">
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <span className="material-symbols-outlined text-[#e60012] text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>psychology</span>
              <h4 className="font-sans text-xs text-gray-500 tracking-wider uppercase font-semibold">나의 기본 성향</h4>
            </div>
            <h5 className="font-sans text-lg font-bold text-gray-900 mb-3">{report.disposition?.title}</h5>
            <p className="font-sans text-sm text-gray-600 leading-relaxed mb-6">
              {report.disposition?.desc}
            </p>
          </div>

          {/* Saju Five Elements Proportion Visualizer */}
          <div className="flex flex-col gap-2 mt-2">
            <div className="flex justify-between text-[11px] font-mono text-gray-500">
              <span>오행 밸런스 (목 / 화 / 토 / 금 / 수)</span>
              <span>합계 100%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden flex shadow-inner">
              <div 
                className="h-full bg-emerald-600 transition-all duration-500" 
                style={{ width: `${getPercent(report.disposition?.woodPercent)}%` }} 
                title={`목(木): ${getPercent(report.disposition?.woodPercent)}%`}
              />
              <div 
                className="h-full bg-red-600 transition-all duration-500" 
                style={{ width: `${getPercent(report.disposition?.firePercent)}%` }} 
                title={`화(火): ${getPercent(report.disposition?.firePercent)}%`}
              />
              <div 
                className="h-full bg-yellow-500 transition-all duration-500" 
                style={{ width: `${getPercent(report.disposition?.earthPercent)}%` }} 
                title={`토(土): ${getPercent(report.disposition?.earthPercent)}%`}
              />
              <div 
                className="h-full bg-slate-400 transition-all duration-500" 
                style={{ width: `${getPercent(report.disposition?.metalPercent)}%` }} 
                title={`금(金): ${getPercent(report.disposition?.metalPercent)}%`}
              />
              <div 
                className="h-full bg-blue-600 transition-all duration-500" 
                style={{ width: `${getPercent(report.disposition?.waterPercent)}%` }} 
                title={`수(水): ${getPercent(report.disposition?.waterPercent)}%`}
              />
            </div>
            
            {/* Color Labels Indicators */}
            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-[11px] text-gray-500 font-mono">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> 목 {getPercent(report.disposition?.woodPercent)}%
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" /> 화 {getPercent(report.disposition?.firePercent)}%
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" /> 토 {getPercent(report.disposition?.earthPercent)}%
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> 금 {getPercent(report.disposition?.metalPercent)}%
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" /> 수 {getPercent(report.disposition?.waterPercent)}%
              </span>
            </div>
          </div>
        </article>

        {/* Card: 나의 SK 시너지 & 오늘 빛을 발하는 사주 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 나의 SK 시너지 */}
          <article className="luxury-card-light rounded-2xl p-6 border border-gray-100 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center gap-1.5 mb-3">
                <span className="material-symbols-outlined text-[#e60012] text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>join_inner</span>
                <h4 className="font-sans text-xs text-gray-500 tracking-wider uppercase font-semibold">나의 SK 시너지</h4>
              </div>
              <div className="flex items-center gap-4 mb-4">
                {/* Radial progress for synergy score */}
                <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#f3f4f6"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#904a43"
                      strokeWidth="5"
                      fill="transparent"
                      strokeDasharray={175}
                      strokeDashoffset={175 - (175 * (report.skSynergy?.score || 85)) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-[#904a43]">{report.skSynergy?.score || 85}%</span>
                </div>
                <div>
                  <h5 className="font-sans text-sm font-bold text-gray-900">오늘의 연수 궁합도</h5>
                  <p className="text-[11px] text-gray-500 font-mono">사주 명식 & 연수 일정 융합</p>
                </div>
              </div>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                {report.skSynergy?.desc}
              </p>
            </div>
          </article>

          {/* 오늘 빛을 발하는 사주 */}
          <article className="luxury-card rounded-2xl p-6 border border-[#fed65b]/20 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-[#121824] via-[#1c1e29] to-[#121824] opacity-95" />
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="material-symbols-outlined text-[#fed65b] text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>award</span>
                  <h4 className="font-sans text-xs text-[#fed65b] tracking-wider uppercase font-semibold">오늘 빛을 발하는 사주</h4>
                </div>
                <div className="flex items-center gap-2 mb-3 flex-wrap sm:flex-nowrap">
                  <span className="bg-[#fed65b]/10 text-[#fed65b] text-xs px-2.5 py-1 rounded-full border border-[#fed65b]/30 font-bold whitespace-nowrap shrink-0 inline-flex items-center justify-center">
                    {report.luckySaju?.element || "오행 활성화"}
                  </span>
                  <h5 className="font-sans text-sm font-bold text-white">{report.luckySaju?.title}</h5>
                </div>
                <p className="font-sans text-xs text-gray-300 leading-relaxed">
                  {report.luckySaju?.desc}
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Card 3: 오늘의 오행 키워드 */}
        <article className="luxury-card-light rounded-2xl p-6 border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <span className="material-symbols-outlined text-[#e60012] text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>vpn_key</span>
              <h4 className="font-sans text-xs text-gray-500 tracking-wider uppercase font-semibold">오늘의 키워드</h4>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-3 mb-4">
              <div className="bg-gray-50 px-3.5 py-1.5 rounded-full border border-gray-100 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#78909c]" />
                <span className="text-xs font-semibold text-gray-800">{report.keywords?.key1}</span>
              </div>
              <div className="bg-gray-50 px-3.5 py-1.5 rounded-full border border-gray-100 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#f37321]" />
                <span className="text-xs font-semibold text-gray-800">{report.keywords?.key2}</span>
              </div>
            </div>

            <p className="font-sans text-sm text-gray-600 leading-relaxed">
              {report.keywords?.desc}
            </p>
          </div>
        </article>

        {/* Card 4: 오늘의 데일리 조언 (Serene water background image mockup) */}
        <article className="relative rounded-2xl overflow-hidden min-h-[220px] flex items-center p-6 shadow-md">
          {/* Mock overlay with CSS gradient simulating water/morning mist */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d1c32] via-[#102b52] to-[#1a3a6b]" />
          
          <div className="relative z-10 w-full text-center">
            <span className="material-symbols-outlined text-[#f37321] text-4xl mb-3 animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <h4 className="font-serif text-xl md:text-2xl text-white mb-3 tracking-wide">
              "{report.dailyAdvice?.headline}"
            </h4>
            <p className="font-sans text-xs md:text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
              {report.dailyAdvice?.desc}
            </p>
          </div>
        </article>

        {/* Card 5 & 6: 오늘의 마인드셋 & 추천 아이템 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Mindset */}
          <article className="luxury-card-light rounded-2xl p-6 border-l-4 border-l-[#e60012] border-y border-r border-gray-100">
            <h4 className="font-sans text-xs text-gray-500 tracking-wider uppercase font-semibold mb-3">오늘의 마인드셋</h4>
            <p className="font-serif text-base italic text-[#904a43] mb-3 leading-relaxed font-bold">
              "{report.mindset?.quote}"
            </p>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              {report.mindset?.desc}
            </p>
          </article>

          {/* Recommended items */}
          <article className="luxury-card-light rounded-2xl p-6 border border-gray-100">
            <h4 className="font-sans text-xs text-gray-500 tracking-wider uppercase font-semibold mb-4">추천 아이템</h4>
            <div className="flex flex-col gap-3">
              {report.recommendedItems?.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="bg-red-50 p-2 rounded-xl">
                    {renderItemIcon(item.icon)}
                  </div>
                  <p className="font-sans text-xs md:text-sm text-gray-800 font-medium">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* Card 7: 오늘의 컬러 */}
        <article className="luxury-card-light rounded-2xl p-6 border border-gray-100 flex items-center gap-5">
          <div 
            className="w-14 h-14 rounded-full shadow-inner border border-gray-200 shrink-0 relative overflow-hidden"
            style={{ backgroundColor: report.colorOfTheDay?.hex || "#1e293b" }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20" />
          </div>
          <div>
            <h4 className="font-sans text-xs text-gray-500 tracking-wider uppercase font-semibold mb-1">오늘의 컬러</h4>
            <h5 className="font-sans text-base font-bold text-gray-900 mb-1">
              {report.colorOfTheDay?.name}
            </h5>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              {report.colorOfTheDay?.desc}
            </p>
          </div>
        </article>

        {/* Card 8: 오늘 조심할 점 */}
        <article className="bg-[#ffdad6]/20 border border-[#ffdad6]/80 rounded-2xl p-6">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="material-symbols-outlined text-[#e60012] text-xl" style={{ fontVariationSettings: "'FILL' 0" }}>warning</span>
            <h4 className="font-sans text-xs text-gray-600 tracking-wider uppercase font-semibold">조심해야 할 점</h4>
          </div>
          <p className="font-sans text-sm text-gray-800 leading-relaxed">
            {report.warning?.desc}
          </p>
        </article>

        {/* Card 9: Evening Reflection */}
        <article className="luxury-card rounded-2xl p-6 text-center border border-[#fed65b]/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1c32] via-[#102b52] to-[#181837] opacity-95" />
          
          <div className="relative z-10">
            <h4 className="font-serif text-xl md:text-2xl text-[#fed65b] mb-2">Evening Reflection</h4>
            <p className="font-sans text-xs text-gray-300 mb-6">
              오늘 하루를 마무리하며 스스로에게 던져볼 질문입니다.
            </p>
            
            <div className="space-y-5 text-left max-w-md mx-auto">
              {report.reflectionQuestions?.slice(0, 3).map((question, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <p className="font-sans text-xs text-gray-200">
                      {idx + 1}. {question}
                    </p>
                  </div>
                  <textarea
                    id={`textarea-reflection-q-${idx}`}
                    value={answers[idx] || ""}
                    onChange={(e) => handleAnswerChange(idx, e.target.value)}
                    className="w-full bg-white/10 border-0 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-400 focus:ring-1 focus:ring-[#fed65b] focus:bg-white/15 outline-none resize-none h-20 transition-all"
                    placeholder="오늘 하루를 돌아보며 당신의 솔직한 대답을 기록해 보세요..."
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              <button
                id="btn-save-reflection"
                onClick={handleSave}
                className="px-8 py-3 bg-[#ffd65b] text-[#241a00] rounded-full font-sans text-sm font-semibold hover:bg-yellow-400 transition-all shadow-lg active:scale-95 flex items-center gap-2"
              >
                {isSaved ? <CheckCircle className="w-4 h-4 text-emerald-800" /> : <Edit3 className="w-4 h-4" />}
                <span>{isSaved ? "기록 수정하기" : "회고 기록하기"}</span>
              </button>

              {isSaved && (
                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-xs text-emerald-400 font-medium"
                >
                  오늘의 성찰이 성공적으로 기록되었습니다!
                </motion.p>
              )}
            </div>
          </div>
        </article>

        {/* Go to Home Button */}
        <div className="flex justify-center mt-4">
          <button
            id="btn-go-to-home"
            onClick={onBack}
            className="px-10 py-3.5 bg-[#904a43] text-white hover:bg-[#7a3c36] rounded-full font-sans text-sm font-semibold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>홈으로 돌아가기</span>
          </button>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="w-full mt-10 mb-6 opacity-60 text-center">
        <p className="text-xs font-semibold text-gray-600 mb-1">SKY</p>
        <p className="text-[10px] text-gray-500 max-w-sm mx-auto leading-relaxed">
          본 Agent는 사주와 오행을 예언이 아닌 자기성찰과 성장 루틴을 위한 참고 프레임으로 활용합니다.
        </p>
      </footer>
    </motion.div>
  );
}
