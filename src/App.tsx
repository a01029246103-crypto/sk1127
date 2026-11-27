import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Header, SENIOR_CLUB_URL } from './components/Header';
import { JobTrackGuide } from './components/JobTrackGuide';
import { QuizRunner } from './components/QuizRunner';
import { ResultView } from './components/ResultView';
import { SafeImage } from './components/SafeImage';
import {
  SavedResultsDrawer,
  SavedTestEntry,
} from './components/SavedResultsDrawer';
import { TypeExplorer } from './components/TypeExplorer';
import { AxisScore, CalculatedMbti } from './data/mbtiQuestions';
import { IMAGE_ASSETS } from './data/mbtiTypes';

type AppView = 'landing' | 'quiz' | 'result';

const STORAGE_KEY = 'naeil_senior_mbti_history_v1';

const FOUR_AXES_INTRO = [
  {
    num: '01',
    title: '소통과 에너지 방향 (E / I)',
    desc: '현장에서 사람들과 어울리며 에너지를 얻는지, 차분히 집중할 때 힘을 발휘하는지 봅니다.',
  },
  {
    num: '02',
    title: '업무 처리와 관점 (S / N)',
    desc: '손에 잡히는 실무와 절차가 편한지, 새로운 시도와 의미 있는 기획이 즐거운지 구분합니다.',
  },
  {
    num: '03',
    title: '판단과 협업 기준 (T / F)',
    desc: '명확한 기준과 효율을 우선하는지, 함께 뛰는 동료와의 온기와 배려를 중시하는지 살핍니다.',
  },
  {
    num: '04',
    title: '일정과 생활 리듬 (J / P)',
    desc: '규칙적인 주간 일정표가 좋은지, 현장 상황에 맞춰 유연하게 움직이는 일이 맞는지 찾습니다.',
  },
];

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [activeCode, setActiveCode] = useState<string>('ESFJ');
  const [activeAxes, setActiveAxes] = useState<AxisScore[] | undefined>(
    undefined
  );
  const [isFromExplorer, setIsFromExplorer] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [savedEntries, setSavedEntries] = useState<SavedTestEntry[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedTestEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedEntries]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = () => {
    setView('quiz');
    scrollToTop();
  };

  const handleGoHome = () => {
    setView('landing');
    scrollToTop();
  };

  const handleNavigateSection = (sectionId: string) => {
    if (view !== 'landing') {
      setView('landing');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCompleteQuiz = (result: CalculatedMbti) => {
    setActiveCode(result.code);
    setActiveAxes(result.axes);
    setIsFromExplorer(false);

    const newEntry: SavedTestEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      code: result.code,
      axes: result.axes,
      createdAt: new Date().toISOString(),
    };
    setSavedEntries((prev) => [newEntry, ...prev].slice(0, 12));
    setView('result');
    scrollToTop();
  };

  const handleSelectType = (code: string) => {
    setActiveCode(code);
    setActiveAxes(undefined);
    setIsFromExplorer(true);
    setView('result');
    scrollToTop();
  };

  const handleOpenSavedEntry = (entry: SavedTestEntry) => {
    setActiveCode(entry.code);
    setActiveAxes(entry.axes);
    setIsFromExplorer(false);
    setView('result');
    scrollToTop();
  };

  const handleDeleteSavedEntry = (id: string) => {
    setSavedEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleBrowseAllTypes = () => {
    handleNavigateSection('types');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        onGoHome={handleGoHome}
        onStartQuiz={handleStartQuiz}
        onNavigateSection={handleNavigateSection}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <main className="flex-1">
        {view === 'landing' && (
          <>
            {/* Hero Split Section */}
            <section
              id="intro"
              className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 flex flex-col justify-center space-y-6"
                >
                  <div className="text-sm font-medium text-slate-500">
                    <span>액티브 시니어 일자리 진단</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="text-[#C2410C] font-semibold">
                      12문항 MBTI 커리어 매칭
                    </span>
                  </div>

                  <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.24] tracking-tight text-slate-900 break-keep">
                    활기찬 인생 2막의 시작,
                    <br />
                    내 성향에 딱 맞는 시니어 일자리 찾기
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch] break-keep">
                    움직이고 소통하는 현장부터 전문성을 나누는 활동까지,
                    <br className="hidden sm:inline" /> 12가지 생활 질문으로 나의
                    일하는 에너지를 분석해
                    <br className="hidden sm:inline" /> 가장 보람차고 활력 넘치는
                    시니어 일자리를 추천해 드립니다.
                  </p>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <button
                      type="button"
                      onClick={handleStartQuiz}
                      className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#C2410C] rounded-xl hover:bg-[#9A3412] hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[54px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                    >
                      <span>성향 테스트 시작하기</span>
                      <ArrowRight
                        className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigateSection('types')}
                      className="text-base font-semibold text-slate-700 hover:text-[#C2410C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
                    >
                      16가지 유형 먼저 둘러보기
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                    <span>소요 시간 약 3분</span>
                    <span aria-hidden="true">·</span>
                    <span>회원가입 없이 무료 이용</span>
                    <span aria-hidden="true">·</span>
                    <span>큰 글씨 보기 지원</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <div className="group h-full min-h-[280px] sm:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                    <SafeImage
                      src={IMAGE_ASSETS.hero.src}
                      alt={IMAGE_ASSETS.hero.alt}
                      fallbackTitle="활기차게 걷는 액티브 시니어"
                      className="w-full h-full lg:h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Full-width 4-column diagnostic axes strip below hero */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-10 border-t border-slate-200">
                {FOUR_AXES_INTRO.map((axis) => (
                  <div key={axis.num} className="space-y-2">
                    <div className="font-mono-nums text-xs font-semibold text-[#C2410C]">
                      {axis.num}
                    </div>
                    <h2 className="text-base font-bold text-slate-900">
                      {axis.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {axis.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 16 Types Explorer */}
            <TypeExplorer onSelectType={handleSelectType} />

            {/* 4 Senior Job Tracks Guide */}
            <JobTrackGuide onSelectType={handleSelectType} />
          </>
        )}

        {view === 'quiz' && (
          <QuizRunner
            onComplete={handleCompleteQuiz}
            onExit={handleGoHome}
          />
        )}

        {view === 'result' && (
          <ResultView
            mbtiCode={activeCode}
            axes={activeAxes}
            isFromExplorer={isFromExplorer}
            onRetakeQuiz={handleStartQuiz}
            onSelectType={handleSelectType}
            onBrowseAllTypes={handleBrowseAllTypes}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-display text-lg font-bold text-slate-900">
              내일찾기
            </div>
            <p className="text-sm text-slate-500">
              실제 지원 공고는 거주지 시니어클럽 · 노인일자리여기 · 고용24에서 확인하실 수 있습니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleNavigateSection('intro')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              테스트 소개
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('types')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              16가지 유형
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('tracks')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              일자리 분류
            </button>
            <button
              type="button"
              onClick={() => setSavedDrawerOpen(true)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              저장된 결과
            </button>
            <a
              href={SENIOR_CLUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#C2410C] hover:text-[#9A3412] hover:underline underline-offset-4 transition-colors"
            >
              <span>천안시시니어클럽 홈페이지</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <SavedResultsDrawer
        isOpen={savedDrawerOpen}
        entries={savedEntries}
        onClose={() => setSavedDrawerOpen(false)}
        onOpenEntry={handleOpenSavedEntry}
        onDeleteEntry={handleDeleteSavedEntry}
        onStartQuiz={handleStartQuiz}
      />
    </div>
  );
}
