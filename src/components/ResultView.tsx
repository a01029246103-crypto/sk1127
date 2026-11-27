import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  Type,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AxisScore } from '../data/mbtiQuestions';
import { getTypePhoto, MBTI_TYPES } from '../data/mbtiTypes';
import { SENIOR_CLUB_URL } from './Header';
import { SafeImage } from './SafeImage';

interface ResultViewProps {
  mbtiCode: string;
  axes?: AxisScore[];
  isFromExplorer?: boolean;
  onRetakeQuiz: () => void;
  onSelectType: (code: string) => void;
  onBrowseAllTypes: () => void;
}

export function ResultView({
  mbtiCode,
  axes,
  isFromExplorer = false,
  onRetakeQuiz,
  onSelectType,
  onBrowseAllTypes,
}: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const [largeText, setLargeText] = useState(false);

  const profile = MBTI_TYPES[mbtiCode] ?? MBTI_TYPES.ESFJ;
  const typePhoto = getTypePhoto(profile.code);
  const bestPartnerProfile = MBTI_TYPES[profile.bestPartner.code];
  const growthPartnerProfile = MBTI_TYPES[profile.growthPartner.code];

  const handleCopySummary = async () => {
    const jobList = profile.recommendedJobs
      .map((j, idx) => `${idx + 1}. ${j.title} (${j.track} · ${j.schedule})`)
      .join('\n');

    const text = `[내일찾기 시니어 일자리 MBTI 결과]\n유형: ${profile.code} · ${profile.nickname}\n특징: ${profile.motto}\n\n[추천 시니어 일자리]\n${jobList}\n\n내일찾기 시니어 일자리 성향테스트`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <button
          type="button"
          onClick={onBrowseAllTypes}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>16가지 유형 전체 보기</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={largeText}
            onClick={() => setLargeText((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0 ${
              largeText
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Type className="w-4 h-4" aria-hidden="true" />
            <span>{largeText ? '기본 글씨로' : '큰 글씨 보기'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span className="text-emerald-700">결과 복사 완료</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>결과 내용 복사하기</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRetakeQuiz}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#C2410C] rounded-xl hover:bg-[#9A3412] hover:-translate-y-0.5 active:translate-y-0 shadow-sm transition-all duration-150 cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{isFromExplorer ? '내 성향 직접 테스트하기' : '테스트 다시 하기'}</span>
          </button>
        </div>
      </div>

      {/* Hero summary split */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-10 border-b border-slate-200 items-stretch"
      >
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
              <span>{isFromExplorer ? '유형 상세 안내' : '나의 시니어 일자리 성향'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C2410C] font-semibold">{profile.group}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.workStyle}</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#C2410C]">
                {profile.code}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                {profile.nickname}
              </h1>
            </div>

            <p
              className={`font-medium text-slate-800 leading-snug ${
                largeText ? 'text-xl' : 'text-lg'
              }`}
            >
              “{profile.motto}”
            </p>

            <p
              className={`text-slate-600 leading-relaxed max-w-[65ch] ${
                largeText ? 'text-lg' : 'text-base'
              }`}
            >
              {profile.summary}
            </p>
          </div>

          {/* 4-axis breakdown when completed via test */}
          {axes && axes.length > 0 && (
            <div className="pt-6 border-t border-slate-200 space-y-4">
              <h2 className="text-sm font-semibold text-slate-900">
                4가지 일하는 성향 지표 분석
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {axes.map((ax) => {
                  const firstIsWinner = ax.firstPercent >= ax.secondPercent;
                  return (
                    <div key={ax.axis} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span
                          className={
                            firstIsWinner
                              ? 'font-bold text-slate-900'
                              : 'font-medium text-slate-500'
                          }
                        >
                          {ax.firstLabel}{' '}
                          <span className="font-mono-nums">{ax.firstPercent}%</span>
                        </span>
                        <span
                          className={
                            !firstIsWinner
                              ? 'font-bold text-slate-900'
                              : 'font-medium text-slate-500'
                          }
                        >
                          <span className="font-mono-nums">{ax.secondPercent}%</span>{' '}
                          {ax.secondLabel}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden flex">
                        <div
                          className={`h-full ${
                            firstIsWinner ? 'bg-[#C2410C]' : 'bg-slate-300'
                          }`}
                          style={{ width: `${ax.firstPercent}%` }}
                        />
                        <div
                          className={`h-full ${
                            !firstIsWinner ? 'bg-emerald-700' : 'bg-slate-300'
                          }`}
                          style={{ width: `${ax.secondPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <SafeImage
              src={typePhoto.src}
              alt={`${profile.code} ${profile.nickname} — ${typePhoto.alt}`}
              fallbackTitle={`${profile.code} 추천 현장 사진`}
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* Recommended Senior Jobs Section */}
      <div className="py-10 border-b border-slate-200">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#C2410C] mb-1">
            성향 맞춤 커리어 제안
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {profile.code} 유형에게 가장 잘 어울리는 시니어 일자리
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profile.recommendedJobs.map((job, idx) => (
            <article
              key={job.title}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-slate-400 hover:-translate-y-0.5 transition-all duration-150"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                  <span className="font-mono-nums font-semibold text-slate-900">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-emerald-700">
                    {job.track}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{job.schedule}</span>
                </div>

                <h3
                  className={`font-bold text-slate-900 leading-snug ${
                    largeText ? 'text-xl' : 'text-lg'
                  }`}
                >
                  {job.title}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  근무 환경: {job.environment}
                </p>

                <p
                  className={`text-slate-600 leading-relaxed ${
                    largeText ? 'text-base' : 'text-[15px]'
                  }`}
                >
                  {job.reason}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    지원 및 준비 안내
                  </p>
                  <p className="text-sm font-medium text-slate-800 leading-snug">
                    {job.applyTip}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Direct Homepage Connection Card */}
        <div className="mt-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#C2410C]">
              실제 일자리 신청 및 모집 공고 확인
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              천안시시니어클럽 홈페이지에서 바로 신청해 보세요
            </h3>
            <p className="text-sm text-slate-600">
              공익활동·사회서비스형·시장형 사업단 및 취업알선형 일자리 참여자 모집 안내를 바로 보실 수 있습니다.
            </p>
          </div>
          <a
            href={SENIOR_CLUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#C2410C] rounded-xl hover:bg-[#9A3412] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 min-h-[50px]"
          >
            <span>천안시시니어클럽 바로가기</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Strengths & Cautions (whitespace & clean 2-column layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-10 border-b border-slate-200">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            일할 때 빛나는 나의 강점
          </h2>
          <ul className="space-y-3.5">
            {profile.strengths.map((item, i) => (
              <li
                key={item}
                className={`flex items-start gap-3 text-slate-700 leading-relaxed ${
                  largeText ? 'text-lg' : 'text-base'
                }`}
              >
                <span className="font-mono-nums text-sm font-semibold text-[#C2410C] pt-1 shrink-0">
                  0{i + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            오래 즐겁게 일하기 위한 작은 팁
          </h2>
          <ul className="space-y-3.5">
            {profile.cautions.map((item, i) => (
              <li
                key={item}
                className={`flex items-start gap-3 text-slate-700 leading-relaxed ${
                  largeText ? 'text-lg' : 'text-base'
                }`}
              >
                <span className="font-mono-nums text-sm font-semibold text-slate-500 pt-1 shrink-0">
                  0{i + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Partner Compatibility Section */}
      <div className="py-10">
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-5 h-5 text-slate-700" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">
            현장에서 호흡이 잘 맞는 동료 유형
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              label: '서로 빈틈을 채워주는 환상의 짝꿍',
              partner: bestPartnerProfile,
              reason: profile.bestPartner.reason,
            },
            {
              label: '함께 시너지를 내는 든든한 파트너',
              partner: growthPartnerProfile,
              reason: profile.growthPartner.reason,
            },
          ].map((item) => (
            <button
              key={item.partner.code}
              type="button"
              onClick={() => onSelectType(item.partner.code)}
              className="text-left bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-900 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer group"
            >
              <div className="text-xs sm:text-sm font-medium text-slate-500 mb-2">
                {item.label}
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-2xl font-bold text-[#C2410C] group-hover:underline">
                  {item.partner.code}
                </span>
                <span className="text-lg font-semibold text-slate-900">
                  {item.partner.nickname}
                </span>
              </div>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                {item.reason}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
