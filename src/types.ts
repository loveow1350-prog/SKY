export interface BasicInfo {
  name: string;
  dob: string;
  calendarType: 'solar' | 'lunar';
  gender: 'male' | 'female';
  birthTime: string;
  avatarUrl?: string;
}

export interface TodayState {
  date: string;
  condition: string;
  goal: string;
  concern: string;
}

export interface RecommendedItem {
  icon: string;
  text: string;
}

export interface SkyReport {
  date: string;
  dayOfWeek: string;
  userName: string;
  scheduleSummary: {
    title: string;
    desc: string;
  };
  disposition: {
    title: string;
    desc: string;
    woodPercent: number;
    firePercent: number;
    earthPercent: number;
    metalPercent: number;
    waterPercent: number;
  };
  keywords: {
    key1: string;
    key2: string;
    desc: string;
  };
  dailyAdvice: {
    headline: string;
    desc: string;
  };
  mindset: {
    quote: string;
    desc: string;
  };
  recommendedItems: RecommendedItem[];
  colorOfTheDay: {
    name: string;
    hex: string;
    desc: string;
  };
  warning: {
    desc: string;
  };
  reflectionQuestions: string[];
  luckySaju: {
    title: string;
    element: string;
    desc: string;
  };
  skSynergy: {
    score: number;
    desc: string;
  };
}

export interface SavedReport {
  id: string;
  timestamp: string;
  basicInfo: BasicInfo;
  todayState: TodayState;
  report: SkyReport;
  reflectionAnswers?: string[];
  reflectionSavedAt?: string;
}
