import React from "react";
import { motion } from "motion/react";

interface SplashViewProps {
  onStart: () => void;
}

export default function SplashView({ onStart }: SplashViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[80vh]"
    >
      {/* Hero Card */}
      <section className="relative w-full min-h-[480px] md:min-h-[520px] bg-[#0d1c32] rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-6 sm:p-10 md:p-12 text-center group border border-[#fed65b]/20">
        {/* Subtle radial texture background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0d1c32] via-[#181837] to-[#0d1c32] opacity-90" />
        <div className="absolute inset-0 texture-bg mix-blend-screen pointer-events-none opacity-40" />

        {/* Abstract 5 Elements representation */}
        <div className="relative z-10 flex items-end justify-center gap-4 md:gap-8 mb-8 h-16 shrink-0">
          {/* Wood (Green vertical bar) */}
          <div className="w-1.5 h-12 bg-[#2e7d32] rounded-full animate-float shadow-[0_0_10px_rgba(46,125,50,0.5)]" />
          
          {/* Fire (Red candle element) */}
          <div className="flex flex-col items-center justify-end h-16 animate-float-delay-1">
            <div className="w-2.5 h-2.5 bg-[#d84315] rounded-full mb-1 shadow-[0_0_12px_rgba(216,67,21,0.8)]" />
            <div className="w-1.5 h-8 bg-[#d84315]/70 rounded-full" />
          </div>
          
          {/* Earth (Yellow diagonal square) */}
          <div className="w-6 h-6 border-[1.5px] border-[#fbc02d] rounded-sm transform rotate-45 animate-float-delay-2 flex items-center justify-center shadow-[0_0_8px_rgba(251,192,45,0.4)]">
            <div className="w-2 h-2 bg-[#fbc02d] rounded-full" />
          </div>
          
          {/* Metal (Metallic silver circle) */}
          <div className="w-10 h-10 border-[1.5px] border-[#78909c] rounded-full animate-float-delay-1 flex items-center justify-center shadow-[0_0_8px_rgba(120,144,156,0.3)]">
            <div className="w-4 h-4 rounded-full bg-[#78909c]/20 border border-[#78909c]/30" />
          </div>
          
          {/* Water (Deep blue wave columns) */}
          <div className="flex gap-1.5 items-end h-8 animate-float">
            <div className="w-1.5 h-4 bg-[#1565c0]/60 rounded-full" />
            <div className="w-1.5 h-6 bg-[#1565c0] rounded-full shadow-[0_0_10px_rgba(21,101,192,0.5)]" />
            <div className="w-1.5 h-3 bg-[#1565c0]/40 rounded-full" />
          </div>
        </div>

        {/* Title and branding */}
        <h2 className="relative z-10 font-serif text-3xl md:text-4xl text-white mb-6 leading-tight">
          <span className="block text-[#d84315] font-sans text-xs md:text-sm tracking-widest mb-3 uppercase font-bold">
            Daily Reflection
          </span>
          <span className="text-[#d84315] font-bold">SKY</span>:
          <span className="font-light text-gray-300 block mt-2 text-lg md:text-xl">
            <span className="text-[#d84315] font-semibold">S</span>uper luc<span className="text-[#d84315] font-semibold">K</span>y new emplo<span className="text-[#d84315] font-semibold">Y</span>ee
          </span>
        </h2>

        {/* Subtext */}
        <p className="relative z-10 font-sans text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed mb-8 max-w-sm mx-auto">
          사주 오행과 연수원 일정을 연결해
          <br /> 오늘의 마인드셋을 정리해드립니다.
        </p>

        {/* Button */}
        <button
          id="btn-splash-start"
          onClick={onStart}
          className="relative z-10 bg-[#ffd8ea] text-[#2f1123] hover:bg-[#ba1a1a] hover:text-white transition-all duration-300 rounded-full px-6 sm:px-8 py-3.5 flex items-center justify-center gap-2 shadow-lg hover:shadow-[#ba1a1a]/20 hover:-translate-y-0.5 font-semibold text-sm active:scale-95 whitespace-nowrap shrink-0"
        >
          <span className="whitespace-nowrap shrink-0">오늘의 SKY 확인하기</span>
          <span className="material-symbols-outlined text-[18px] shrink-0">arrow_right_alt</span>
        </button>

        {/* Creator credit text below the button */}
        <span className="relative z-10 block text-[11px] text-gray-400/60 font-sans tracking-wide mt-5 font-normal">
          SK하이닉스 차승현 제작
        </span>
      </section>
    </motion.div>
  );
}
