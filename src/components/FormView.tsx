import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { User, Calendar, Check, HelpCircle } from "lucide-react";
import { BasicInfo, TodayState } from "../types";

export const TRAINING_DATES = [
  { date: "2026-07-01", label: "7월 1일 (수)", week: "week1", weekLabel: "1주차: SK 구성원으로 전환", curriculum: "Opening, SKMS Overview, 기본 생활 안내, SK Biz 그룹 경영현황, SK History, Vision Building, Closing" },
  { date: "2026-07-02", label: "7월 2일 (목)", week: "week1", weekLabel: "1주차: SK 구성원으로 전환", curriculum: "Opening, AI 추진 현황, SV/ESG, SKMS Deep Dive, Closing" },
  { date: "2026-07-03", label: "7월 3일 (금)", week: "week1", weekLabel: "1주차: SK 구성원으로 전환", curriculum: "Opening, Play SKMS, Play SKMS 실천다짐, 팀 프로젝트 Kick-Off, 1주차 돌아보기" },
  { date: "2026-07-06", label: "7월 6일 (월)", week: "week2", weekLabel: "2주차: 일처리 역량 강화 + 팀 프로젝트", curriculum: "Opening, Meta Skill Overview, Meta Skill 일을 주도하는 기술①, Meta Skill 일을 주도하는 기술②, 팀 프로젝트 중간 점검, Closing" },
  { date: "2026-07-07", label: "7월 7일 (화)", week: "week2", weekLabel: "2주차: 일처리 역량 강화 + 팀 프로젝트", curriculum: "Biz Manner, Meta Skill 판단과 결정의 기술, 팀 프로젝트, 기념관 방문, Closing" },
  { date: "2026-07-08", label: "7월 8일 (수)", week: "week2", weekLabel: "2주차: 일처리 역량 강화 + 팀 프로젝트", curriculum: "Biz Manner, Meta Skill 조율과 합의의 기술, 팀 프로젝트 결과물 제작, Closing" },
  { date: "2026-07-09", label: "7월 9일 (목)", week: "week2", weekLabel: "2주차: 일처리 역량 강화 + 팀 프로젝트", curriculum: "Biz Manner, Meta Skill Self-awareness, 팀 프로젝트 결과물 발표, Closing" },
  { date: "2026-07-10", label: "7월 10일 (금)", week: "week2", weekLabel: "2주차: 일처리 역량 강화 + 팀 프로젝트", curriculum: "Opening, Mindfulness, Biz Manner, Meta Skill Review W/S, AI Agent 공모전 발표, 2주차 돌아보기, Closing" },
  { date: "2026-07-13", label: "7월 13일 (월)", week: "week3", weekLabel: "3주차: 회장과의 대화 + Wrap-up", curriculum: "Biz Simulation, Closing" },
  { date: "2026-07-14", label: "7월 14일 (화)", week: "week3", weekLabel: "3주차: 회장과의 대화 + Wrap-up", curriculum: "Opening, mySUNI, 성장 Design & 과정 돌아보기, 회장과의 대화" },
  { date: "2026-07-15", label: "7월 15일 (수)", week: "week3", weekLabel: "3주차: 회장과의 대화 + Wrap-up", curriculum: "Opening, 윤리의식, 과정 Closing" }
];

export const WEEKS = [
  { id: "week1", title: "1주차", desc: "구성원 전환" },
  { id: "week2", title: "2주차", desc: "일처리 역량 강화" },
  { id: "week3", title: "3주차", desc: "회장과의 대화" }
];

interface FormViewProps {
  initialBasicInfo: BasicInfo | null;
  onSubmit: (basicInfo: BasicInfo, todayState: TodayState) => void;
  isLoading: boolean;
}

export default function FormView({ initialBasicInfo, onSubmit, isLoading }: FormViewProps) {
  // Basic Info States
  const [name, setName] = useState(initialBasicInfo?.name || "");
  const [dob, setDob] = useState(initialBasicInfo?.dob || "1995-01-01");
  const [calendarType, setCalendarType] = useState<'solar' | 'lunar'>(initialBasicInfo?.calendarType || "solar");
  const [gender, setGender] = useState<'male' | 'female'>(initialBasicInfo?.gender || "male");
  const [birthTime, setBirthTime] = useState(initialBasicInfo?.birthTime || "unknown");

  // Today State States
  const [todayDate, setTodayDate] = useState("2026-07-01");
  const [selectedWeek, setSelectedWeek] = useState<string>("week1");
  const [condition, setCondition] = useState("좋음");
  const [goal, setGoal] = useState("집중하기");
  const [concern, setConcern] = useState("없음");
  const [customGoal, setCustomGoal] = useState("");
  const [customConcern, setCustomConcern] = useState("");

  // Update fields if initialBasicInfo changes (e.g. loaded from LocalStorage)
  useEffect(() => {
    if (initialBasicInfo) {
      setName(initialBasicInfo.name);
      setDob(initialBasicInfo.dob);
      setCalendarType(initialBasicInfo.calendarType);
      setGender(initialBasicInfo.gender);
      setBirthTime(initialBasicInfo.birthTime);
    }
  }, [initialBasicInfo]);

  // Sync selected week tab when todayDate changes
  useEffect(() => {
    const matchedDay = TRAINING_DATES.find((d) => d.date === todayDate);
    if (matchedDay) {
      setSelectedWeek(matchedDay.week);
    }
  }, [todayDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("이름을 입력해 주세요.");
      return;
    }

    const finalGoal = goal === "기타" ? (customGoal.trim() || "기타") : goal;
    const finalConcern = concern === "기타" ? (customConcern.trim() || "기타") : concern;
    
    onSubmit(
      { name: name.trim(), dob, calendarType, gender, birthTime },
      { date: todayDate, condition, goal: finalGoal, concern: finalConcern }
    );
  };

  const conditions = ["좋음", "보통", "피곤함", "긴장됨", "설렘"];
  const goals = ["집중하기", "질문하기", "친해지기", "발표 잘하기", "실수 줄이기", "회고하기", "기타", "없음"];
  const concerns = ["낯가림", "발표 부담", "체력 저하", "과제 부담", "인간관계", "기타", "없음"];

  const loadingMessages = [
    "우주의 오행 에너지를 정렬하는 중...",
    `${name || "사용자"}님의 사주 명식과 생년월일을 분석하고 있습니다...`,
    "오늘의 기업 일정과 루틴 극복 마인드셋을 조율하고 있습니다...",
    "맞춤 성찰 회고 질문을 도출하는 중입니다..."
  ];
  
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto text-center px-6">
        <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-[#904a43]/10 border-t-[#904a43] animate-spin" />
          <span className="material-symbols-outlined text-4xl text-[#904a43] animate-pulse">auto_awesome</span>
        </div>
        <motion.h3 
          key={loadingMsgIdx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="font-serif text-lg font-semibold text-gray-800 mb-2 min-h-[2.5rem]"
        >
          {loadingMessages[loadingMsgIdx]}
        </motion.h3>
        <p className="text-sm text-gray-500">잠시만 기다려 주시면 정성스러운 리포트가 완성됩니다.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto px-4 pb-16"
    >
      {/* Intro Subtitle Banner */}
      <div className="px-2">
        <h2 className="font-serif text-2xl font-bold text-[#904a43] mb-2">나를 기록하는 시간</h2>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          정확한 사주 분석과 오늘의 컨디션을 바탕으로<br />
          맞춤형 인사이트를 제공합니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Section 1: Basic Info */}
        <section className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 flex flex-col gap-5 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 border-b border-gray-50 pb-3">
            <span className="material-symbols-outlined text-[#904a43] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>person_book</span>
            기본 정보
          </h3>

          {/* Name Input */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">이름</label>
            <input
              id="input-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-[#904a43] transition-all outline-none"
              placeholder="이름을 입력해주세요 (예: 지윤)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* DOB Input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">생년월일</label>
              <input
                id="input-dob"
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-[#904a43] transition-all outline-none"
              />
            </div>

            {/* Calendar Type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">음력/양력</label>
              <div className="flex bg-[#f4f3f0] rounded-2xl p-1 h-[48px]">
                <button
                  id="btn-calendar-solar"
                  type="button"
                  onClick={() => setCalendarType("solar")}
                  className={`flex-1 rounded-xl text-xs font-semibold transition-all ${
                    calendarType === "solar"
                      ? "bg-white text-[#904a43] shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  양력
                </button>
                <button
                  id="btn-calendar-lunar"
                  type="button"
                  onClick={() => setCalendarType("lunar")}
                  className={`flex-1 rounded-xl text-xs font-semibold transition-all ${
                    calendarType === "lunar"
                      ? "bg-white text-[#904a43] shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  음력
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Gender Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">성별</label>
              <div className="flex bg-[#f4f3f0] rounded-2xl p-1 h-[48px]">
                <button
                  id="btn-gender-male"
                  type="button"
                  onClick={() => setGender("male")}
                  className={`flex-1 rounded-xl text-xs font-semibold transition-all ${
                    gender === "male"
                      ? "bg-white text-[#904a43] shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  남성
                </button>
                <button
                  id="btn-gender-female"
                  type="button"
                  onClick={() => setGender("female")}
                  className={`flex-1 rounded-xl text-xs font-semibold transition-all ${
                    gender === "female"
                      ? "bg-white text-[#904a43] shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  여성
                </button>
              </div>
            </div>

            {/* Birth Time Selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">출생시각</label>
              <select
                id="select-birthtime"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-[#904a43] transition-all outline-none cursor-pointer"
              >
                <option value="unknown">모름 (시간 모름)</option>
                <option value="자시">자시 (23:30 ~ 01:29)</option>
                <option value="축시">축시 (01:30 ~ 03:29)</option>
                <option value="인시">인시 (03:30 ~ 05:29)</option>
                <option value="묘시">묘시 (05:30 ~ 07:29)</option>
                <option value="진시">진시 (07:30 ~ 09:29)</option>
                <option value="사시">사시 (09:30 ~ 11:29)</option>
                <option value="오시">오시 (11:30 ~ 13:29)</option>
                <option value="미시">미시 (13:30 ~ 15:29)</option>
                <option value="신시">신시 (15:30 ~ 17:29)</option>
                <option value="유시">유시 (17:30 ~ 19:29)</option>
                <option value="술시">술시 (19:30 ~ 21:29)</option>
                <option value="해시">해시 (21:30 ~ 23:29)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Section 2: Today's Condition */}
        <section className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 flex flex-col gap-5 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 border-b border-gray-50 pb-3">
            <span className="material-symbols-outlined text-[#904a43] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
            오늘의 상태
          </h3>

          {/* Today's Date */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">오늘의 연수 일정 선택 (7/1 ~ 7/15)</label>
            
            {/* Week Tab Switcher */}
            <div className="grid grid-cols-3 gap-2 bg-[#f4f3f0] rounded-2xl p-1">
              {WEEKS.map((w) => (
                <button
                  id={`btn-week-tab-${w.id}`}
                  key={w.id}
                  type="button"
                  onClick={() => setSelectedWeek(w.id)}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all cursor-pointer ${
                    selectedWeek === w.id
                      ? "bg-white text-[#904a43] shadow-sm font-semibold"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <span className="text-xs font-bold">{w.title}</span>
                  <span className="text-[9px] text-gray-400 font-normal leading-none mt-0.5">{w.desc}</span>
                </button>
              ))}
            </div>

            {/* Selected Week's Daily Curriculum list */}
            <div className="flex flex-col gap-2 max-h-[280px] overflow-y-auto pr-1">
              {TRAINING_DATES.filter((d) => d.week === selectedWeek).map((d) => {
                const isSelected = todayDate === d.date;
                return (
                  <button
                    id={`btn-training-day-${d.date}`}
                    key={d.date}
                    type="button"
                    onClick={() => setTodayDate(d.date)}
                    className={`flex items-start text-left p-3 rounded-2xl border transition-all cursor-pointer duration-150 active:scale-[0.99] gap-3 ${
                      isSelected
                        ? "border-[#904a43] bg-[#904a43]/5 shadow-[0_4px_12px_rgba(144,74,67,0.05)]"
                        : "border-gray-100 hover:border-gray-200 bg-gray-50/50 hover:bg-gray-50"
                    }`}
                  >
                    {/* Calendar Day Badge */}
                    <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0 border transition-all ${
                      isSelected
                        ? "bg-[#904a43] border-[#904a43] text-white"
                        : "bg-white border-gray-100 text-gray-700"
                    }`}>
                      <span className="text-[10px] font-medium leading-none mb-0.5">7월</span>
                      <span className="text-sm font-bold leading-none">{d.date.split("-")[2]}</span>
                    </div>

                    {/* Day details */}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5 self-center">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs font-semibold ${isSelected ? "text-[#904a43]" : "text-gray-800"}`}>
                          {d.label}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#904a43] text-white">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 leading-normal line-clamp-2 md:line-clamp-none">
                        {d.curriculum}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Condition Select chips */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">오늘 컨디션 선택</label>
            <div className="flex flex-wrap gap-2">
              {conditions.map((item) => (
                <button
                  id={`btn-cond-${item}`}
                  key={item}
                  type="button"
                  onClick={() => setCondition(item)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-150 active:scale-95 ${
                    condition === item
                      ? "bg-white text-[#904a43] border border-[#904a43] shadow-sm font-semibold"
                      : "bg-[#f4f3f0] text-gray-500 hover:text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Goal Select chips */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">오늘 목표 선택</label>
            <div className="flex flex-wrap gap-2">
              {goals.map((item) => (
                <button
                  id={`btn-goal-${item}`}
                  key={item}
                  type="button"
                  onClick={() => setGoal(item)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-150 active:scale-95 ${
                    goal === item
                      ? "bg-white text-[#904a43] border border-[#904a43] shadow-sm font-semibold"
                      : "bg-[#f4f3f0] text-gray-500 hover:text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            {goal === "기타" && (
              <input
                id="input-custom-goal"
                type="text"
                required
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-[#904a43] transition-all outline-none mt-1 shadow-inner"
                placeholder="오늘의 연수 목표를 직접 입력해주세요"
              />
            )}
          </div>

          {/* Concern Select chips */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">오늘 걱정 선택</label>
            <div className="flex flex-wrap gap-2">
              {concerns.map((item) => (
                <button
                  id={`btn-concern-${item}`}
                  key={item}
                  type="button"
                  onClick={() => setConcern(item)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-150 active:scale-95 ${
                    concern === item
                      ? "bg-white text-[#904a43] border border-[#904a43] shadow-sm font-semibold"
                      : "bg-[#f4f3f0] text-gray-500 hover:text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            {concern === "기타" && (
              <input
                id="input-custom-concern"
                type="text"
                required
                value={customConcern}
                onChange={(e) => setCustomConcern(e.target.value)}
                className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-[#904a43] transition-all outline-none mt-1 shadow-inner"
                placeholder="오늘 걱정되는 부분을 직접 입력해주세요"
              />
            )}
          </div>
        </section>

        {/* Submit Button */}
        <button
          id="btn-form-submit"
          type="submit"
          className="w-full bg-[#904a43] hover:bg-[#ba1a1a] text-white font-serif text-lg py-4 rounded-2xl shadow-lg hover:shadow-red-900/10 transition-all duration-200 active:scale-[0.99] font-medium flex items-center justify-center gap-2 mt-4"
        >
          <span>오늘의 SKY 확인하기</span>
          <span className="material-symbols-outlined text-[20px]">arrow_right_alt</span>
        </button>
      </form>
    </motion.div>
  );
}
