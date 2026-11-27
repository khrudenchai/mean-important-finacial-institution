import { motion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SUBJECT_TITLE, WELCOME_SPEECH_TEXT } from '../data/lessonData';
import type { StudentInfo } from '../types/lesson';
import { speakThai, stopSpeech } from '../utils/speech';

interface WelcomeViewProps {
  student: StudentInfo;
  isMuted: boolean;
  onToggleMute: () => void;
  onProceed: () => void;
}

export function WelcomeView({
  student,
  isMuted,
  onToggleMute,
  onProceed,
}: WelcomeViewProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isMuted) {
      speakThai(WELCOME_SPEECH_TEXT, {
        isMuted,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    }
    return () => {
      stopSpeech();
    };
  }, [isMuted]);

  const handleReplay = () => {
    speakThai(WELCOME_SPEECH_TEXT, {
      isMuted: false,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-3xl px-4 sm:px-8 safe-page-top safe-page-bottom"
    >
      <div className="rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-black/[0.06]">
          <div className="text-sm text-[#6E6E73]">
            <span>ผู้เรียน: </span>
            <span className="font-semibold text-[#1D1D1F]">{student.fullName}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>ชั้น {student.classroom}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">เลขที่ {student.studentNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Volume2 className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
              <span>{isSpeaking ? 'กำลังอ่าน...' : 'ฟังคำต้อนรับอีกครั้ง'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isMuted) stopSpeech();
                onToggleMute();
              }}
              aria-label={isMuted ? 'เปิดเสียงอัตโนมัติ' : 'ปิดเสียงอัตโนมัติ'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                  <span>ปิดเสียงอยู่</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>เสียงเปิด</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="py-8 sm:py-10 space-y-5">
          <p className="text-xs font-medium text-[#0071E3]">{SUBJECT_TITLE}</p>

          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] leading-relaxed text-balance">
            “{WELCOME_SPEECH_TEXT}”
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {[
              { step: 'ฉากที่ 1', label: 'จุดประสงค์การเรียนรู้' },
              { step: 'ฉากที่ 2', label: 'กิจกรรมเรียงลำดับนิยาม' },
              { step: 'ฉากที่ 3', label: 'สื่อสไลด์ประกอบบทเรียน' },
              { step: 'ฉากที่ 4', label: 'เกมควิซทบทวนความรู้' },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.04]"
              >
                <div className="text-xs font-medium text-[#6E6E73]">{item.step}</div>
                <div className="mt-1 text-sm font-medium text-[#1D1D1F]">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-black/[0.06] flex justify-end">
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              onProceed();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-8 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] active:scale-[0.99] transition-all cursor-pointer min-h-[50px] whitespace-nowrap shrink-0"
          >
            <span>ถัดไป</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
