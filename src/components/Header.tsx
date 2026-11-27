import { useState } from 'react';
import { ArrowRight, ExternalLink, Menu, X } from 'lucide-react';

export const SENIOR_CLUB_URL = 'https://www.cascsniorclub.co.kr/';
const CI_LOGO_PATH = '/assets/aistudio/_____2026-11-27_135928_e5e1dad2.png';

interface HeaderProps {
  onGoHome: () => void;
  onStartQuiz: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenSaved: () => void;
}

export function Header({
  onGoHome,
  onStartQuiz,
  onNavigateSection,
  onOpenSaved,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ciError, setCiError] = useState(false);

  const handleSection = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Top-left CI logo */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onGoHome();
          }}
          aria-label="천안시시니어클럽 내일찾기 홈으로 이동"
          className="flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C] rounded-md"
        >
          {ciError ? (
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              천안시시니어클럽
            </span>
          ) : (
            <img
              src={CI_LOGO_PATH}
              alt="사회복지법인 중문복지재단 천안시시니어클럽"
              referrerPolicy="no-referrer"
              onError={() => setCiError(true)}
              className="h-8 sm:h-10 w-auto object-contain shrink-0"
            />
          )}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="주 메뉴"
          className="hidden md:flex items-center gap-6 text-[15px] font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleSection('intro')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            테스트 소개
          </button>
          <button
            type="button"
            onClick={() => handleSection('types')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            16가지 유형
          </button>
          <button
            type="button"
            onClick={() => handleSection('tracks')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            일자리 분류
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSaved();
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            저장된 결과
          </button>
          <a
            href={SENIOR_CLUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#C2410C] font-semibold hover:text-[#9A3412] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            <span>공식 홈페이지</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA button (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuiz();
            }}
            className="group inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#C2410C] rounded-xl hover:bg-[#9A3412] hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            <span>성향 테스트 시작</span>
            <ArrowRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleSection('intro')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            테스트 소개
          </button>
          <button
            type="button"
            onClick={() => handleSection('types')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            16가지 유형
          </button>
          <button
            type="button"
            onClick={() => handleSection('tracks')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            일자리 분류
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSaved();
            }}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            저장된 결과
          </button>
          <a
            href={SENIOR_CLUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between w-full px-3 py-3 text-base font-semibold text-[#C2410C] hover:bg-orange-50/60 rounded-lg"
          >
            <span>천안시시니어클럽 홈페이지</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
