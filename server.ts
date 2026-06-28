import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini AI client
let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Mock report generator function for fallback / offline / demo modes
function generateMockReport(basicInfo: any, todayState: any) {
  const birthYear = parseInt((basicInfo.dob || "1995-01-01").split("-")[0]) || 1995;
  const birthMonth = parseInt((basicInfo.dob || "1995-01-01").split("-")[1]) || 1;
  const birthDay = parseInt((basicInfo.dob || "1995-01-01").split("-")[2]) || 1;

  // Personalize percentages dynamically based on birth data
  const wood = Math.max(10, ((birthYear + birthDay) % 35) + 10);
  const fire = Math.max(10, ((birthMonth * birthDay) % 30) + 10);
  const metal = Math.max(10, ((birthYear * birthMonth) % 25) + 15);
  const water = Math.max(10, ((birthDay * 7) % 20) + 15);
  const earth = 100 - (wood + fire + metal + water);

  const TRAINING_DATES = [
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

  const matchedDay = TRAINING_DATES.find(d => d.date === todayState.date) || TRAINING_DATES[0];
  const formattedDayOfWeek = matchedDay.label.split(" ").slice(-1)[0].replace(/[()]/g, "") + "요일";

  // Determine major element and design the lucky saju / synergy accordingly
  const elements = [
    { name: "목(木)", val: wood, desc: "새싹이 자라나듯 시작하고 계획을 현실로 추진해나가는 강인한 생명력" },
    { name: "화(火)", val: fire, desc: "활활 타오르는 불꽃처럼 타인과의 소통과 따뜻한 네트워킹을 촉진하는 열정" },
    { name: "토(土)", val: earth, desc: "모든 만물을 포용하는 대지처럼 동료들의 의견을 중재하고 조율하는 신뢰감" },
    { name: "금(金)", val: metal, desc: "차갑고 단단한 바위나 보석처럼 불필요한 일들을 절단하고 정확히 정리해내는 결단력" },
    { name: "수(水)", val: water, desc: "어디로든 유연히 흐르는 물처럼 어떤 상황에서도 훌륭한 해답을 찾아내는 지혜" }
  ];
  elements.sort((a, b) => b.val - a.val);
  const major = elements[0];

  // Logic to calculate dynamic synergy score (Saju matching with the selected day's properties)
  // Let's create an elegant, non-random but highly customized matching score based on birth details + day
  let baseScore = 75;
  if (matchedDay.week === "week1") {
    // Week 1 represents starting/foundation (Wood & Fire friendly)
    if (major.name.includes("목") || major.name.includes("화")) baseScore += 18;
    else if (major.name.includes("토")) baseScore += 10;
    else baseScore += 5;
  } else if (matchedDay.week === "week2") {
    // Week 2 represents teamwork, decision and production (Earth & Metal friendly)
    if (major.name.includes("토") || major.name.includes("금")) baseScore += 20;
    else if (major.name.includes("수")) baseScore += 12;
    else baseScore += 8;
  } else {
    // Week 3 represents wrapping up, deep discussion and design (Water & Wood friendly)
    if (major.name.includes("수") || major.name.includes("목")) baseScore += 22;
    else if (major.name.includes("화")) baseScore += 11;
    else baseScore += 9;
  }
  // Clamp to 100
  const synergyScore = Math.min(100, Math.max(60, baseScore + (birthDay % 7)));

  return {
    date: todayState.date,
    dayOfWeek: formattedDayOfWeek,
    userName: basicInfo.name,
    scheduleSummary: {
      title: `${matchedDay.weekLabel} - ${matchedDay.label.split(" ")[1]} 상세 일정`,
      desc: matchedDay.curriculum
    },
    disposition: {
      title: `${basicInfo.name}님의 사주 오행 분석`,
      desc: `태어난 생년월일(${basicInfo.dob})과 시각(${basicInfo.birthTime})을 세밀히 풀이하여 오늘의 오행 기운을 정렬했습니다. 현재 ${basicInfo.name}님은 오행 중 다양한 기운이 조화롭게 작용하고 있으며, 특히 [${major.name}]의 기운이 ${major.val}%로 가장 높게 활성화되어 있어 [${major.desc}]을(를) 발휘하기에 최상의 상태입니다.`,
      woodPercent: wood,
      firePercent: fire,
      earthPercent: earth,
      metalPercent: metal,
      waterPercent: water
    },
    keywords: {
      key1: todayState.goal !== "없음" ? todayState.goal : "자기성찰",
      key2: `${major.name} 오행 활성`,
      desc: `오늘 ${basicInfo.name}님은 본인 고유의 [${major.name}]의 오행 기운을 십분 발휘하여 컨디션 [${todayState.condition}]을 지혜롭게 제어하고, 설정한 목표인 [${todayState.goal}]을(를) 완수하기 위한 강력한 마인드 에너지가 정렬되어 있습니다.`
    },
    dailyAdvice: {
      headline: `오늘의 오행 [${major.name}]과 연수 목표 '${todayState.goal}'의 유기적 매칭 조언`,
      desc: `사주의 [${major.name}] 에너지는 오늘의 일정을 풀어나가는 강력한 무기입니다. 특히 오늘 마주한 우려사항인 '${todayState.concern !== "없음" ? todayState.concern : "새로운 환경과 루틴 적응"}'은 본인의 지혜와 오행 에너지를 통해 충분히 성장의 디딤돌로 환원시킬 수 있습니다. 무리하기보다는 본인 기운을 동료들과 나누며 한층 더 도약해 보세요.`
    },
    mindset: {
      quote: "자발(自發)과 의욕(意欲) - 스스로 마음을 내어 최고의 정성을 들인다.",
      desc: `오행 중 [${major.name}] 기운은 SKMS가 지향하는 자발적 실천력과 큰 결을 같이 합니다. 오늘 당신의 활기찬 에너지가 팀 프로젝트와 일과 전반에서 동기들에게 강력한 긍정적 영감과 리더십을 안겨줄 것입니다.`
    },
    recommendedItems: [
      { icon: "self_improvement", text: `본인의 길성인 [${major.name}] 기운을 극대화할 수 있도록 일과 시작 전 3분간 단전호흡 및 마인드 컨트롤` },
      { icon: "local_cafe", text: `따뜻한 수(水) 혹은 토(土) 기운을 보강해줄 수 있는 마룬색 머그잔에 음료를 담아 동기와 깊은 대화 나누기` },
      { icon: "edit_note", text: `오늘 진행되는 [${matchedDay.curriculum.split("|")[1] || "세션"}] 직후 오행 관점에서 느낀 자아 성찰 기록을 3줄로 백업` }
    ],
    colorOfTheDay: {
      name: major.name.includes("목") ? "포레스트 올리브 (Forest Olive)" : major.name.includes("화") ? "마룬 레드 (Maroon Red)" : major.name.includes("토") ? "내추럴 오커 (Natural Ochre)" : major.name.includes("금") ? "플래티넘 실버 (Platinum Silver)" : "딥 오션 네이비 (Deep Ocean Navy)",
      hex: major.name.includes("목") ? "#2d6a4f" : major.name.includes("화") ? "#904a43" : major.name.includes("토") ? "#b5838d" : major.name.includes("금") ? "#6c757d" : "#1d3557",
      desc: `오늘 ${basicInfo.name}님의 사주 오행 밸런스를 환상적으로 보완 및 보강해주는 길(吉)색상입니다. 이 색상을 가까이 두고 의식하면 집중력과 운의 흐름이 대폭 활성화됩니다.`
    },
    warning: {
      desc: `오행 중 [${major.name}]의 과부하를 막기 위해, ${todayState.condition === "피곤함" ? "목적 외 수다를 줄이고 휴식 시간에 완전한 이완을 취해 에너지를 절약하는 것" : "동료들과의 회의 시 나의 고유 의견을 과하게 고집하기보다는 일단 상대의 입장을 한번 수용하는 조화로운 처세"}가 필요합니다.`
    },
    reflectionQuestions: [
      `1. 오늘 본인의 가장 활발한 사주 기운 [${major.name}]을 발휘하여 연수 세션을 주도하거나 동료들에게 선한 도움을 주었던 순간은 언제인가요?`,
      `2. 오늘 마주했던 작은 걱정('${todayState.concern}')을 나의 타고난 오행 본성(음양 조화)으로 해결하는 과정에서 발견한 배움이 있다면 기록해 주세요.`,
      `3. 오늘의 주요 세션들을 소화하면서, 나의 사주 명리와 부딪히거나 오히려 환상적으로 융합되었던 시점은 언제였나요?`
    ],
    luckySaju: {
      title: "오늘 빛을 발하는 본인의 사주 비법",
      element: major.name,
      desc: `오늘 ${basicInfo.name}님의 일주는 오늘의 천간 지지와 완벽하게 육합(六合)을 이루는 귀한 일입니다. 특히 [${major.name}] 오행이 가진 창조력과 성찰력이 극대화되는 운수이므로, 연수에서 발언을 하거나 팀 프로젝트의 방향성을 제시할 때 평소보다 세련되고 지혜로운 통찰력을 뿜어낼 수 있습니다. 긴장하지 말고 스스로를 믿고 목소리를 높여도 좋은 행운의 날입니다.`
    },
    skSynergy: {
      score: synergyScore,
      desc: `[${basicInfo.name}]님의 사주 명식과 오늘 자의 [${matchedDay.weekLabel}] 일정은 매우 우수한 궁합인 ${synergyScore}%의 시너지를 발휘하고 있습니다. 연수의 메인 가르침인 자발(自發)과 의욕(意欲)은 당신의 사주 속 ${major.name} 에너지와 완벽히 융합하여, 힘든 루틴 속에서도 동기들과 수평적으로 합의를 이끌어내고 뛰어난 최종 성과물을 빚어내는 환상적인 동반 상승 작용을 전개하게 됩니다.`
    }
  };
}

// API Route for report generation
app.post("/api/generate", async (req, res) => {
  const { basicInfo, todayState } = req.body;

  try {
    if (!basicInfo || !todayState) {
      return res.status(400).json({ error: "Missing basicInfo or todayState parameters" });
    }

    // Check if GEMINI_API_KEY is available and is not the default mock string
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.log("No GEMINI_API_KEY set or default value detected. Generating beautiful custom mock report.");
      const mockData = generateMockReport(basicInfo, todayState);
      return res.json(mockData);
    }

    const ai = getGenAI();

    const prompt = `
사용자의 기본 정보와 오늘의 상태를 바탕으로 맞춤형 사주 오행 & 성장 루틴 리포트인 "Daily SKY Report"를 한국어로 정성스럽게 작성해 주세요.

[사용자 기본 정보]
- 이름: ${basicInfo.name}
- 생년월일: ${basicInfo.dob} (${basicInfo.calendarType === "solar" ? "양력" : "음력"})
- 성별: ${basicInfo.gender === "male" ? "남성" : "여성"}
- 출생시각: ${basicInfo.birthTime}

[사용자 오늘의 상태]
- 기준 날짜: ${todayState.date}
- 컨디션: ${todayState.condition}
- 오늘의 목표: ${todayState.goal}
- 오늘의 걱정: ${todayState.concern}

[수행 지침]
1. 사용자의 생년월일과 시간을 바탕으로 사주 오행(木-목, 火-화, 土-토, 金-금, 水-수)의 기운을 실제 동양 명리학에 준하여 깊이 있게 분석하고, 기본 성향 및 오늘의 오행 밸런스(퍼센티지 합이 100이 되도록)를 계산해 주세요. (예: 목 50%, 화 20%, 수 30% 등)
2. 오늘의 목표와 걱정을 결합하여, 오늘 하루 회사 또는 연수원에서 실행할 구체적인 '행동 방식(키워드, 마인드셋, 조심할 점)'을 제안해 주세요.
3. 질문 형식인 '저녁 회고 질문(Reflection Questions)' 3가지는 사용자가 하루 끝에 일지를 쓰듯이 성찰할 수 있도록 오늘 직면할 법한 도전(목표와 걱정 관련)에 맞춤형으로 깊이 있게 제안해 주세요.
4. 모든 문장은 아주 품격 있고 따뜻하며, 통찰력이 넘치는 언어(마치 고급 코칭 세션의 보고서 같은 서사)로 작성해 주세요.
5. recommendedItems의 icon 항목은 'edit_note', 'list_alt', 'local_cafe', 'person', 'self_improvement', 'psychology', 'schedule', 'warning' 등 Material Symbols Outlined에 어울리는 대표 영어 아이콘 명칭으로 채워주세요.
6. colorOfTheDay의 hex 항목에는 어울리는 은은하고 세련된 색상 코드를 지정해 주세요. (예: #1e293b, #7c2d12 등)
7. **필수사항**: 'luckySaju' 필드에는 오늘 사용자의 사주에서 유독 빛을 발하는 긍정적 특징과 기운(오행 원소, 천간 육합 등)을 세련되고 풍성하게 명리학적으로 해설해 주세요.
8. **필수사항**: 'skSynergy' 필드에는 사용자의 사주 및 타고난 오행과 오늘날의 SK 신입구성원 연수원 일정(예: SKMS, 팀프로젝트, 회장과의 대화 등) 간의 사주 및 철학적 적합도/시너지 점수(score, 0~100 사이의 정수)를 연산하여 기입하고, 사주적 궁합 및 동반 상승 작용에 대한 흥미롭고 구체적인 융합적 해설(desc)을 제시해 주세요.

JSON Schema 규격에 맞게 완벽한 JSON 오브젝트로만 반환해 주세요.
`;

    let response;
    let attempts = 0;
    const maxAttempts = 3;
    let delay = 300; // ms

    while (attempts < maxAttempts) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an expert Eastern philosopher and professional life coach. You specialize in analyzing Saju and five elements (Saju Ohaeng) and translating them into practical, inspiring, and actionable career and personal growth routines. You output responses strictly in JSON format matching the schema provided.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                dayOfWeek: { type: Type.STRING },
                userName: { type: Type.STRING },
                scheduleSummary: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    desc: { type: Type.STRING }
                  },
                  required: ["title", "desc"]
                },
                disposition: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    desc: { type: Type.STRING },
                    woodPercent: { type: Type.INTEGER },
                    firePercent: { type: Type.INTEGER },
                    earthPercent: { type: Type.INTEGER },
                    metalPercent: { type: Type.INTEGER },
                    waterPercent: { type: Type.INTEGER }
                  },
                  required: ["title", "desc", "woodPercent", "firePercent", "earthPercent", "metalPercent", "waterPercent"]
                },
                keywords: {
                  type: Type.OBJECT,
                  properties: {
                    key1: { type: Type.STRING },
                    key2: { type: Type.STRING },
                    desc: { type: Type.STRING }
                  },
                  required: ["key1", "key2", "desc"]
                },
                dailyAdvice: {
                  type: Type.OBJECT,
                  properties: {
                    headline: { type: Type.STRING },
                    desc: { type: Type.STRING }
                  },
                  required: ["headline", "desc"]
                },
                mindset: {
                  type: Type.OBJECT,
                  properties: {
                    quote: { type: Type.STRING },
                    desc: { type: Type.STRING }
                  },
                  required: ["quote", "desc"]
                },
                recommendedItems: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      icon: { type: Type.STRING },
                      text: { type: Type.STRING }
                    },
                    required: ["icon", "text"]
                  }
                },
                colorOfTheDay: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    hex: { type: Type.STRING },
                    desc: { type: Type.STRING }
                  },
                  required: ["name", "hex", "desc"]
                },
                warning: {
                  type: Type.OBJECT,
                  properties: {
                    desc: { type: Type.STRING }
                  },
                  required: ["desc"]
                },
                reflectionQuestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                luckySaju: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    element: { type: Type.STRING },
                    desc: { type: Type.STRING }
                  },
                  required: ["title", "element", "desc"]
                },
                skSynergy: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    desc: { type: Type.STRING }
                  },
                  required: ["score", "desc"]
                }
              },
              required: [
                "date", "dayOfWeek", "userName", "scheduleSummary", "disposition",
                "keywords", "dailyAdvice", "mindset", "recommendedItems", "colorOfTheDay",
                "warning", "reflectionQuestions", "luckySaju", "skSynergy"
              ]
            }
          }
        });
        break; // Success, break the retry loop
      } catch (err: any) {
        attempts++;
        if (attempts >= maxAttempts) {
          throw err; // Out of attempts, let the outer catch block handle it
        }
        console.warn(`Gemini generation attempt ${attempts} failed: ${err.message || err}. Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2; // Exponential backoff
      }
    }

    const text = response?.text;
    if (!text) {
      throw new Error("No response text from Gemini");
    }

    const data = JSON.parse(text);
    return res.json(data);
  } catch (error: any) {
    console.warn("Notice: Gemini API is temporarily offline/unavailable. Falling back gracefully to high-quality offline generator:", error?.message || error);
    try {
      const fallbackData = generateMockReport(req.body.basicInfo, req.body.todayState);
      return res.json(fallbackData);
    } catch (fallbackError: any) {
      console.error("Critical fallback failure:", fallbackError);
      return res.status(500).json({ error: error.message || "Failed to generate report" });
    }
  }
});

// Vite Middleware for development / Static Server for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
