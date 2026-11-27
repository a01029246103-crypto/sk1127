import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  getTypePhoto,
  MBTI_CODES_ORDER,
  MBTI_TYPES,
} from '../data/mbtiTypes';
import { SafeImage } from './SafeImage';

interface TypeExplorerProps {
  onSelectType: (code: string) => void;
}

type FilterOption = 'ALL' | 'E' | 'I' | 'S' | 'N';

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'ALL', label: '전체 16유형' },
  { id: 'E', label: '외향 · 소통형 (E)' },
  { id: 'I', label: '내향 · 집중형 (I)' },
  { id: 'S', label: '현실 · 실무형 (S)' },
  { id: 'N', label: '아이디어 · 의미형 (N)' },
];

export function TypeExplorer({ onSelectType }: TypeExplorerProps) {
  const [filter, setFilter] = useState<FilterOption>('ALL');

  const visibleCodes = MBTI_CODES_ORDER.filter((code) => {
    if (filter === 'ALL') return true;
    return code.includes(filter);
  });

  return (
    <section id="types" className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-slate-200">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#C2410C]">16가지 시니어 커리어 도감</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            유형별 추천 시니어 일자리 한눈에 보기
          </h2>
          <p className="text-base text-slate-600">
            본인이나 배우자, 지인의 MBTI 유형을 눌러 추천 일자리와 근무 스타일을 바로 확인해 보세요.
          </p>
        </div>

        {/* Interactive segmented filter tabs */}
        <div
          role="tablist"
          aria-label="성향별 유형 필터"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleCodes.map((code) => {
          const item = MBTI_TYPES[code];
          const topJob = item.recommendedJobs[0];
          const photo = getTypePhoto(code);
          return (
            <button
              key={code}
              type="button"
              onClick={() => onSelectType(code)}
              className="text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-900 hover:-translate-y-0.5 hover:shadow-xs transition-all duration-150 cursor-pointer flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                <SafeImage
                  src={photo.src}
                  alt={`${item.code} ${item.nickname} — ${photo.alt}`}
                  fallbackTitle={`${item.code} 추천 현장 사진`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{item.group}</span>
                    <ArrowRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#C2410C] group-hover:translate-x-1 transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-extrabold text-[#C2410C]">
                      {item.code}
                    </span>
                    <span className="text-base font-bold text-slate-900 truncate">
                      {item.nickname}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {item.motto}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 truncate">
                  대표 직무: <span className="font-semibold text-slate-800">{topJob.title}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
