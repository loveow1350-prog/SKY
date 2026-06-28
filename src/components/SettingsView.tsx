import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { User, Settings, Save, CheckCircle, RefreshCw, Link as LinkIcon, Upload } from "lucide-react";
import { BasicInfo } from "../types";

interface SettingsViewProps {
  initialBasicInfo: BasicInfo | null;
  onSave: (basicInfo: BasicInfo) => void;
  onClearAllData: () => void;
}

const PRESET_AVATARS = [
  { id: "avatar-1", name: "SK 로고 (기본)", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCORVBwKMMZjyaj2JZ7kqqb1U1OoSAyF-kIxyIrc1RmTB_9aXIJ09c-m7cxAXdwX6wEg5YX2pz0eI3XJiQBCjSAd7_j-gbKDjranr9ArQu3sD7CiPEZMxjFy4IjDDQz-hNoifpjWTG9WggbE2daTQkLfp3rGtyq2VSvaxGMZe_-w75LlWDEcdduESCAGLtqoL61Z-FGCxSS9ePJ-8b_ubveplasAXLHKBzqs32W7zJbt-G6PNLPoVVGsLdG8CEk3sSbs-aWD12MD6U" }
];

const DEFAULT_AVATAR = PRESET_AVATARS[0].url;

export default function SettingsView({ initialBasicInfo, onSave, onClearAllData }: SettingsViewProps) {
  const [name, setName] = useState(initialBasicInfo?.name || "");
  const [dob, setDob] = useState(initialBasicInfo?.dob || "1995-01-01");
  const [calendarType, setCalendarType] = useState<'solar' | 'lunar'>(initialBasicInfo?.calendarType || "solar");
  const [gender, setGender] = useState<'male' | 'female'>(initialBasicInfo?.gender || "male");
  const [birthTime, setBirthTime] = useState(initialBasicInfo?.birthTime || "unknown");
  const [avatarUrl, setAvatarUrl] = useState(initialBasicInfo?.avatarUrl || DEFAULT_AVATAR);
  const [customAvatarInput, setCustomAvatarInput] = useState(initialBasicInfo?.avatarUrl || "");
  const [isSaved, setIsSaved] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 업로드할 수 있습니다.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setAvatarUrl(dataUrl);
        setCustomAvatarInput(dataUrl);
        setIsSaved(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim(),
      dob,
      calendarType,
      gender,
      birthTime,
      avatarUrl,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleClear = () => {
    if (confirm("정말로 모든 성장 일지와 프로필 데이터를 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      onClearAllData();
      setName("");
      setDob("1995-01-01");
      setCalendarType("solar");
      setGender("male");
      setBirthTime("unknown");
      setAvatarUrl(DEFAULT_AVATAR);
      setCustomAvatarInput("");
      alert("모든 데이터가 초기화되었습니다.");
    }
  };

  const handleCustomAvatarChange = (url: string) => {
    setCustomAvatarInput(url);
    if (url.trim()) {
      setAvatarUrl(url.trim());
    } else {
      setAvatarUrl(DEFAULT_AVATAR);
    }
    setIsSaved(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto px-4 pb-20"
    >
      <div className="px-2">
        <h2 className="font-serif text-2xl font-bold text-[#904a43] mb-2">환경 설정</h2>
        <p className="text-sm text-gray-600">
          사주 및 개인정보를 관리하여 매일 일지 작성 시 편의성을 높일 수 있습니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Card: Profile Saju info */}
        <section className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 flex flex-col gap-5 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 border-b border-gray-50 pb-3">
            <span className="material-symbols-outlined text-[#904a43] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
            기본 사주 프로필
          </h3>

          {/* Profile Avatar Picker */}
          <div className="flex flex-col gap-4 border-b border-gray-50 pb-5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">프로필 사진 설정</label>
            <div className="flex flex-col md:flex-row gap-6 items-center">
              {/* Current Avatar Circle Preview */}
              <div className="relative w-20 h-20 rounded-full overflow-hidden border border-gray-200 shadow-sm shrink-0">
                <img
                  id="img-settings-avatar-preview"
                  src={avatarUrl}
                  alt="Avatar Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to default if load fails
                    (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
                  }}
                />
              </div>

              {/* Selection Presets */}
              <div className="flex flex-col gap-3 w-full">
                <div className="flex flex-wrap gap-2">
                  {PRESET_AVATARS.map((preset) => {
                    const isSelected = avatarUrl === preset.url;
                    return (
                      <button
                        id={`btn-preset-avatar-${preset.id}`}
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setAvatarUrl(preset.url);
                          setCustomAvatarInput(preset.url);
                          setIsSaved(false);
                        }}
                        className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all active:scale-90 ${
                          isSelected ? "border-[#904a43] scale-105 shadow-md" : "border-gray-200 opacity-70 hover:opacity-100"
                        }`}
                        title={preset.name}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                      </button>
                    );
                  })}
                </div>

                {/* Drag and Drop File Upload Area */}
                <div
                  id="div-avatar-upload-dropzone"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5 ${
                    isDragging
                      ? "border-[#904a43] bg-[#904a43]/5"
                      : "border-gray-200 hover:border-gray-300 bg-gray-50/55 hover:bg-gray-50"
                  }`}
                >
                  <input
                    id="input-avatar-file-upload"
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <Upload className="w-4 h-4 text-gray-400" />
                  <p className="text-xs font-semibold text-gray-700">갤러리에서 사진 불러오기</p>
                  <p className="text-[10px] text-gray-400">사진을 여기에 드래그하거나 클릭하여 파일 선택</p>
                </div>

                {/* Custom Avatar URL Field */}
                <div className="flex items-center gap-2 bg-[#f4f3f0] px-3.5 py-2.5 rounded-2xl w-full">
                  <LinkIcon className="w-4 h-4 text-gray-400 shrink-0" />
                  <input
                    id="input-custom-avatar-url"
                    type="url"
                    value={customAvatarInput && customAvatarInput.startsWith("data:") ? "" : customAvatarInput}
                    onChange={(e) => handleCustomAvatarChange(e.target.value)}
                    className="bg-transparent border-0 outline-none text-xs text-gray-700 w-full placeholder-gray-400"
                    placeholder="직접 이미지 URL 주소를 입력할 수도 있습니다"
                  />
                  {customAvatarInput && (
                    <button
                      id="btn-clear-custom-avatar"
                      type="button"
                      onClick={() => {
                        setAvatarUrl(DEFAULT_AVATAR);
                        setCustomAvatarInput("");
                        setIsSaved(false);
                      }}
                      className="text-[10px] text-gray-400 hover:text-gray-600 font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
                    >
                      기본값
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">이름</label>
            <input
              id="input-settings-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setIsSaved(false);
              }}
              className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-[#904a43] transition-all outline-none"
              placeholder="이름을 입력해주세요 (예: 지윤)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* DOB */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">생년월일</label>
              <input
                id="input-settings-dob"
                type="date"
                required
                value={dob}
                onChange={(e) => {
                  setDob(e.target.value);
                  setIsSaved(false);
                }}
                className="w-full bg-[#f4f3f0] border-0 rounded-2xl px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-[#904a43] transition-all outline-none"
              />
            </div>

            {/* Solar/Lunar Toggle */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">음력/양력</label>
              <div className="flex bg-[#f4f3f0] rounded-2xl p-1 h-[48px]">
                <button
                  id="btn-settings-solar"
                  type="button"
                  onClick={() => {
                    setCalendarType("solar");
                    setIsSaved(false);
                  }}
                  className={`flex-1 rounded-xl text-xs font-semibold transition-all ${
                    calendarType === "solar"
                      ? "bg-white text-[#904a43] shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  양력
                </button>
                <button
                  id="btn-settings-lunar"
                  type="button"
                  onClick={() => {
                    setCalendarType("lunar");
                    setIsSaved(false);
                  }}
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
            {/* Gender Toggle */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">성별</label>
              <div className="flex bg-[#f4f3f0] rounded-2xl p-1 h-[48px]">
                <button
                  id="btn-settings-male"
                  type="button"
                  onClick={() => {
                    setGender("male");
                    setIsSaved(false);
                  }}
                  className={`flex-1 rounded-xl text-xs font-semibold transition-all ${
                    gender === "male"
                      ? "bg-white text-[#904a43] shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  남성
                </button>
                <button
                  id="btn-settings-female"
                  type="button"
                  onClick={() => {
                    setGender("female");
                    setIsSaved(false);
                  }}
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

            {/* Birth Time */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">출생시각</label>
              <select
                id="select-settings-birthtime"
                value={birthTime}
                onChange={(e) => {
                  setBirthTime(e.target.value);
                  setIsSaved(false);
                }}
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

        {/* Save button */}
        <div className="flex flex-col items-center gap-3">
          <button
            id="btn-settings-save"
            type="submit"
            className="w-full bg-[#904a43] hover:bg-[#ba1a1a] text-white font-serif text-base py-3.5 rounded-2xl shadow-md transition-all font-medium flex items-center justify-center gap-2 active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>기본 프로필 저장하기</span>
          </button>
          
          {isSaved && (
            <motion.p 
              initial={{ opacity: 0, y: 5 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-xs text-emerald-600 font-semibold flex items-center gap-1"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>프로필이 저장되었습니다. 이제 Today 성찰 양식 작성 시 자동으로 입력됩니다.</span>
            </motion.p>
          )}
        </div>
      </form>

      {/* Danger Zone */}
      <section className="bg-red-50/50 border border-red-100 rounded-2xl p-6 mt-6">
        <h3 className="text-sm font-semibold text-red-900 mb-2">데이터 초기화 영역</h3>
        <p className="text-xs text-red-700 mb-4 leading-relaxed">
          브라우저 LocalStorage에 저장된 모든 일지 생성 기록 및 회고 답변, 기본 프로필 설정 정보가 기기에서 완전히 제거됩니다.
        </p>
        <button
          id="btn-settings-clear-all"
          onClick={handleClear}
          className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-semibold rounded-xl active:scale-95 transition-all"
        >
          모든 데이터 삭제하기
        </button>
      </section>
    </motion.div>
  );
}
