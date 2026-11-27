import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Target, Volume2 } from 'lucide-react';
import { useEffect } from 'react';
import { LEARNING_OBJECTIVES, TOPIC_TITLE } from '../../data/lessonData';
import { speakThai, stopSpeech } from '../../utils/speech';

interface Scene1ObjectivesProps {
  isMuted: boolean;
  onNext: () => void;
}

export function Scene1Objectives({ isMuted, onNext }: Scene1ObjectivesProps) {
  const fullSpeech = `จุดประสงค์การเรียนรู้ เรื่อง ${TOPIC_TITLE} ข้อที่ 1 ${LEARNING_OBJECTIVES[0]} ข้อที่ 2 ${LEARNING_OBJECTIVES[1]} ข้อที่ 3 ${LEARNING_OBJECTIVES[2]}`;

  useEffect(() => {
    if (!isMuted) {
      speakThai(fullSpeech, { isMuted });
    }
    return () => {
      stopSpeech();
    };
  }, [isMuted, fullSpeech]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-black/[0.06]">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#0071E3]">
            <Target className="h-4 w-4" aria-hidden="true" />
            <span>ฉากที่ 1 · จุดประสงค์การเรียนรู้</span>
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[#1D1D1F] leading-snug text-balance">
            จุดประสงค์การเรียนรู้ เรื่อง {TOPIC_TITLE}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => speakThai(fullSpeech, { isMuted: false })}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
        >
          <Volume2 className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
          <span>ฟังจุดประสงค์อีกครั้ง</span>
        </button>
      </div>

      <div className="py-8 space-y-4">
        {LEARNING_OBJECTIVES.map((objective, idx) => (
          <motion.div
            key={objective}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-4 rounded-2xl bg-[#F5F5F7] p-5 border border-black/[0.05]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-semibold text-[#0071E3] border border-black/[0.06] tabular-nums">
              {idx + 1}
            </div>
            <div className="flex-1 pt-1">
              <p className="text-base sm:text-lg font-medium text-[#1D1D1F] leading-relaxed">
                {objective}
              </p>
            </div>
            <CheckCircle2
              className="h-5 w-5 shrink-0 text-[#059669] mt-1.5 opacity-80"
              aria-hidden="true"
            />
          </motion.div>
        ))}
      </div>

      <div className="pt-4 border-t border-black/[0.06] flex justify-end">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onNext();
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-8 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] active:scale-[0.99] transition-all cursor-pointer min-h-[50px] whitespace-nowrap shrink-0"
        >
          <span>ถัดไป</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}
