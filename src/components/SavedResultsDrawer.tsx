import { Trash2, X } from 'lucide-react';
import { AxisScore } from '../data/mbtiQuestions';
import { MBTI_TYPES } from '../data/mbtiTypes';

export interface SavedTestEntry {
  id: string;
  code: string;
  axes: AxisScore[];
  createdAt: string;
}

interface SavedResultsDrawerProps {
  isOpen: boolean;
  entries: SavedTestEntry[];
  onClose: () => void;
  onOpenEntry: (entry: SavedTestEntry) => void;
  onDeleteEntry: (id: string) => void;
  onStartQuiz: () => void;
}

export function SavedResultsDrawer({
  isOpen,
  entries,
  onClose,
  onOpenEntry,
  onDeleteEntry,
  onStartQuiz,
}: SavedResultsDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="저장된 내 성향 테스트 결과"
    >
      <div className="w-full max-w-md h-full bg-white border-l border-slate-200 flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">저장된 테스트 기록</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {entries.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-base font-medium text-slate-700">
                아직 저장된 테스트 결과가 없습니다.
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                성향 테스트를 완료하면 이곳에 결과가 자동으로 저장되어 언제든 다시 확인하실 수 있습니다.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartQuiz();
                }}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#C2410C] rounded-xl hover:bg-[#9A3412] transition-colors cursor-pointer"
              >
                성향 테스트 시작하기
              </button>
            </div>
          ) : (
            entries.map((entry) => {
              const profile = MBTI_TYPES[entry.code];
              const dateLabel = new Date(entry.createdAt).toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              });
              return (
                <div
                  key={entry.id}
                  className="border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-slate-400 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onOpenEntry(entry);
                      onClose();
                    }}
                    className="text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <div className="text-xs text-slate-500 mb-1">{dateLabel}</div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-xl font-bold text-[#C2410C]">
                        {entry.code}
                      </span>
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {profile?.nickname}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 mt-1 truncate">
                      추천: {profile?.recommendedJobs[0]?.title}
                    </div>
                  </button>

                  <button
                    type="button"
                    aria-label={`${entry.code} 기록 삭제`}
                    onClick={() => onDeleteEntry(entry.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
