import { BookOpen } from 'lucide-react';
import type { AppView } from '../types/lesson';

interface TopBarProps {
  currentView: AppView;
  onNavigateHome: () => void;
  onOpenFlashCards: () => void;
  onOpenContentDrawer: () => void;
  canReturnToLesson: boolean;
  onReturnToLesson: () => void;
}

export function TopBar({
  currentView,
  onNavigateHome,
  onOpenFlashCards,
  onOpenContentDrawer,
  canReturnToLesson,
  onReturnToLesson,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.07] bg-[#F5F5F7]/85 backdrop-blur-xl safe-top-bar pb-3 px-4 sm:px-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#1D1D1F] hover:text-[#0071E3] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-lg px-1 py-1"
        >
          สังคมศึกษา ส21103
        </button>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#6E6E73]"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 hover:text-[#1D1D1F] ${
              currentView === 'register' ? 'text-[#1D1D1F] underline underline-offset-8 decoration-[#0071E3] decoration-2' : ''
            }`}
          >
            ลงทะเบียน
          </button>
          <button
            type="button"
            onClick={onOpenFlashCards}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 hover:text-[#1D1D1F] ${
              currentView === 'flashcards' ? 'text-[#1D1D1F] underline underline-offset-8 decoration-[#0071E3] decoration-2' : ''
            }`}
          >
            FlashCard
          </button>
          {canReturnToLesson && (
            <button
              type="button"
              onClick={onReturnToLesson}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 hover:text-[#1D1D1F] ${
                currentView === 'lesson' || currentView === 'welcome'
                  ? 'text-[#1D1D1F] underline underline-offset-8 decoration-[#0071E3] decoration-2'
                  : ''
              }`}
            >
              บทเรียน
            </button>
          )}
        </nav>

        {/* Zone 3: Single primary utility action — Content Drawer ("บานพับเนื้อหา") */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContentDrawer}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] shadow-xs hover:bg-[#FAFAFC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            <BookOpen className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
            <span>เนื้อหา</span>
          </button>
        </div>
      </div>
    </header>
  );
}
