import { useEffect, useState } from 'react';
import { ArrowLeft, RotateCcw, Type } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MBTI_QUESTIONS,
  QuizAnswer,
  CalculatedMbti,
  calculateMbtiResult,
} from '../data/mbtiQuestions';

interface QuizRunnerProps {
  onComplete: (result: CalculatedMbti, answers: QuizAnswer[]) => void;
  onExit: () => void;
}

const RESPONSE_OPTIONS: {
  weight: QuizAnswer['weight'];
  label: string;
  side: 'A' | 'B';
  keyHint: string;
}[] = [
  { weight: -2, label: 'A에 훨씬 가깝다', side: 'A', keyHint: '1' },
  { weight: -1, label: 'A에 조금 더 가깝다', side: 'A', keyHint: '2' },
  { weight: 1, label: 'B에 조금 더 가깝다', side: 'B', keyHint: '3' },
  { weight: 2, label: 'B에 훨씬 가깝다', side: 'B', keyHint: '4' },
];

export function QuizRunner({ onComplete, onExit }: QuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [largeText, setLargeText] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = MBTI_QUESTIONS.length;
  const question = MBTI_QUESTIONS[currentIndex];
  const existingAnswer = answers.find((a) => a.questionId === question.id);
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);

  const handleSelect = (weight: QuizAnswer['weight']) => {
    const updated = [
      ...answers.filter((a) => a.questionId !== question.id),
      { questionId: question.id, weight },
    ];
    setAnswers(updated);

    if (currentIndex < total - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      const result = calculateMbtiResult(updated);
      onComplete(result, updated);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setDirection(-1);
    setAnswers([]);
    setCurrentIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') handleSelect(-2);
      else if (e.key === '2') handleSelect(-1);
      else if (e.key === '3') handleSelect(1);
      else if (e.key === '4') handleSelect(2);
      else if (e.key === 'Backspace' && currentIndex > 0) {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Workspace utility toolbar (not in top header) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={currentIndex > 0 ? handlePrev : onExit}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{currentIndex > 0 ? '이전 문항' : '처음으로'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>다시 시작</span>
          </button>
        </div>

        <button
          type="button"
          aria-pressed={largeText}
          onClick={() => setLargeText((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer min-h-[44px] ${
            largeText
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Type className="w-4 h-4" aria-hidden="true" />
          <span>{largeText ? '기본 글씨로' : '큰 글씨 보기'}</span>
        </button>
      </div>

      {/* Progress indicator */}
      <div className="mt-6 mb-8">
        <div className="flex items-baseline justify-between gap-4 mb-2.5">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="font-semibold text-[#C2410C]">
              문항 {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-mono-nums">{total}</span>
            <span aria-hidden="true">·</span>
            <span>{question.axisLabel}</span>
          </div>
          <span className="font-mono-nums text-sm font-semibold text-slate-800">
            {progressPercent}%
          </span>
        </div>
        <div
          className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#C2410C] transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      {/* Scenario Question with kinetic slide transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: direction * 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -20 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs"
        >
          <h2
            className={`font-semibold text-slate-900 leading-snug mb-8 ${
              largeText ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {question.scenario}
          </h2>

          {/* Option A vs Option B comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="bg-orange-50/40 border border-orange-200/80 rounded-xl p-5 sm:p-6">
              <div className="text-sm font-semibold text-[#C2410C] mb-2">
                선택 A · {question.optionA.pole} 성향
              </div>
              <h3
                className={`font-semibold text-slate-900 mb-2 leading-snug ${
                  largeText ? 'text-xl' : 'text-lg'
                }`}
              >
                {question.optionA.title}
              </h3>
              <p
                className={`text-slate-600 leading-relaxed ${
                  largeText ? 'text-lg' : 'text-[15px]'
                }`}
              >
                {question.optionA.detail}
              </p>
            </div>

            <div className="bg-emerald-50/40 border border-emerald-200/80 rounded-xl p-5 sm:p-6">
              <div className="text-sm font-semibold text-emerald-700 mb-2">
                선택 B · {question.optionB.pole} 성향
              </div>
              <h3
                className={`font-semibold text-slate-900 mb-2 leading-snug ${
                  largeText ? 'text-xl' : 'text-lg'
                }`}
              >
                {question.optionB.title}
              </h3>
              <p
                className={`text-slate-600 leading-relaxed ${
                  largeText ? 'text-lg' : 'text-[15px]'
                }`}
              >
                {question.optionB.detail}
              </p>
            </div>
          </div>

          {/* 4 Tactile Choice Buttons */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-600">
              평소 나의 모습에 더 가까운 쪽을 눌러주세요.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {RESPONSE_OPTIONS.map((opt) => {
                const isSelected = existingAnswer?.weight === opt.weight;
                const isSideA = opt.side === 'A';
                return (
                  <button
                    key={opt.weight}
                    type="button"
                    onClick={() => handleSelect(opt.weight)}
                    className={`min-h-[56px] px-4 py-3.5 rounded-xl border text-left sm:text-center font-semibold transition-all duration-150 cursor-pointer flex sm:flex-col items-center justify-between sm:justify-center gap-1.5 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
                      isSelected
                        ? isSideA
                          ? 'bg-[#C2410C] text-white border-[#C2410C] shadow-sm'
                          : 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900 hover:bg-slate-50 hover:shadow-xs'
                    } ${largeText ? 'text-lg' : 'text-[15px]'}`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`font-mono-nums text-xs ${
                        isSelected ? 'text-white/80' : 'text-slate-400'
                      }`}
                    >
                      키보드 {opt.keyHint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
