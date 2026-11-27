import { AnimatePresence } from 'motion/react';
import { BookOpen, Volume2, VolumeX } from 'lucide-react';
import type { LessonScene, StudentInfo } from '../types/lesson';
import { stopSpeech } from '../utils/speech';
import { Scene1Objectives } from './scenes/Scene1Objectives';
import { Scene2Ordering } from './scenes/Scene2Ordering';
import { Scene3CanvaSlide } from './scenes/Scene3CanvaSlide';
import { Scene4Quiz } from './scenes/Scene4Quiz';

interface LessonViewProps {
  student: StudentInfo;
  scene: LessonScene;
  isMuted: boolean;
  quizRunKey: number;
  onToggleMute: () => void;
  onChangeScene: (scene: LessonScene) => void;
  onOpenContentDrawer: () => void;
  onFinishQuiz: (score: number, total: number) => void;
}

const SCENE_ITEMS: { id: LessonScene; shortLabel: string }[] = [
  { id: 1, shortLabel: '1. จุดประสงค์' },
  { id: 2, shortLabel: '2. เรียงนิยาม' },
  { id: 3, shortLabel: '3. สไลด์เนื้อหา' },
  { id: 4, shortLabel: '4. เกม Quiz' },
];

export function LessonView({
  student,
  scene,
  isMuted,
  quizRunKey,
  onToggleMute,
  onChangeScene,
  onOpenContentDrawer,
  onFinishQuiz,
}: LessonViewProps) {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 sm:px-8 safe-page-top safe-page-bottom">
      {/* Compact Workspace Bar: Student metadata + Inline Checkpoint step indicator + Quick audio/content controls */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-white/80 backdrop-blur-sm p-4 border border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-[#6E6E73]">
            <span className="font-semibold text-[#1D1D1F]">{student.fullName}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>ชั้น {student.classroom}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">เลขที่ {student.studentNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!isMuted) stopSpeech();
                onToggleMute();
              }}
              aria-label={isMuted ? 'เปิดเสียงอ่านอัตโนมัติ' : 'ปิดเสียงอ่านอัตโนมัติ'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[38px] whitespace-nowrap shrink-0"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                  <span>ปิดเสียงอยู่</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  <span>เสียงอัตโนมัติ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenContentDrawer}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[38px] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#0071E3]" aria-hidden="true" />
              <span>บานพับเนื้อหา</span>
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#F5F5F7] rounded-xl"
          role="tablist"
          aria-label="ลำดับฉากการเรียนรู้"
        >
          {SCENE_ITEMS.map((item) => {
            const isActive = scene === item.id;
            const isPast = item.id < scene;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  stopSpeech();
                  onChangeScene(item.id);
                }}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition-all cursor-pointer whitespace-nowrap truncate ${
                  isActive
                    ? 'bg-white text-[#1D1D1F] shadow-xs font-semibold'
                    : isPast
                    ? 'text-[#059669] hover:bg-white/60'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Scene */}
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <Scene1Objectives
            key="scene-1"
            isMuted={isMuted}
            onNext={() => onChangeScene(2)}
          />
        )}
        {scene === 2 && (
          <Scene2Ordering
            key="scene-2"
            isMuted={isMuted}
            onNext={() => onChangeScene(3)}
          />
        )}
        {scene === 3 && (
          <Scene3CanvaSlide
            key="scene-3"
            onNext={() => onChangeScene(4)}
          />
        )}
        {scene === 4 && (
          <Scene4Quiz
            key={`scene-4-${quizRunKey}`}
            isMuted={isMuted}
            onToggleMute={onToggleMute}
            onFinishQuiz={onFinishQuiz}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
