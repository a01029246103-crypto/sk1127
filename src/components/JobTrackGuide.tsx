import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { JOB_TRACKS } from '../data/jobTracks';
import { MBTI_TYPES } from '../data/mbtiTypes';
import { SENIOR_CLUB_URL } from './Header';

interface JobTrackGuideProps {
  onSelectType: (code: string) => void;
}

export function JobTrackGuide({ onSelectType }: JobTrackGuideProps) {
  const [activeTrackId, setActiveTrackId] = useState(JOB_TRACKS[0].id);
  const activeTrack =
    JOB_TRACKS.find((t) => t.id === activeTrackId) ?? JOB_TRACKS[0];

  return (
    <section
      id="tracks"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-slate-200"
    >
      <div className="space-y-2 max-w-2xl mb-8">
        <p className="text-sm font-semibold text-[#C2410C]">한국 시니어 일자리 사업 안내</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          4가지 시니어 일자리 분류별 특징과 어울리는 성향
        </h2>
        <p className="text-base text-slate-600">
          보건복지부·지자체 시니어 일자리는 활동 성격과 근무 시간에 따라 네 가지로 나뉩니다.
        </p>
      </div>

      {/* Interactive segmented tabs */}
      <div
        role="tablist"
        aria-label="시니어 일자리 분류 선택"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg mb-8"
      >
        {JOB_TRACKS.map((track) => {
          const isActive = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTrackId(track.id)}
              className={`px-4 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                isActive
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {track.name}
            </button>
          );
        })}
      </div>

      {/* Track details */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <div className="text-sm text-slate-500">
              {activeTrack.englishSub}
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              {activeTrack.name}
            </h3>
          </div>

          <p className="text-base text-slate-700 leading-relaxed max-w-[65ch]">
            {activeTrack.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">참여 대상</p>
              <p className="text-sm font-semibold text-slate-900">
                {activeTrack.eligibility}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">평균 활동 시간</p>
              <p className="text-sm font-semibold text-slate-900">
                {activeTrack.hours}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">신청 방법</p>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeTrack.howToApply}
            </p>
            <a
              href={SENIOR_CLUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412] hover:underline underline-offset-4 transition-colors"
            >
              <span>천안시시니어클럽 홈페이지 바로가기</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 space-y-6">
          <div>
            <p className="text-sm font-bold text-slate-900 mb-3">
              주요 활동 및 직무 예시
            </p>
            <ul className="space-y-2.5">
              {activeTrack.examples.map((ex, i) => (
                <li
                  key={ex}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <span className="font-mono-nums text-xs font-semibold text-[#C2410C] pt-0.5">
                    0{i + 1}
                  </span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-200">
            <p className="text-sm font-bold text-slate-900 mb-3">
              이 분류에 잘 맞는 MBTI 유형 (눌러서 확인)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {activeTrack.recommendedMbti.map((code) => {
                const info = MBTI_TYPES[code];
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSelectType(code)}
                    className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-left hover:border-slate-900 hover:bg-white hover:-translate-y-0.5 transition-all duration-150 cursor-pointer min-h-[44px]"
                  >
                    <div className="font-display text-sm font-bold text-[#C2410C]">
                      {code}
                    </div>
                    <div className="text-xs text-slate-600 truncate">
                      {info?.nickname}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
