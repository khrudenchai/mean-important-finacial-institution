import { motion } from 'motion/react';
import { Award, Camera, Home, Layers, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { EMBLEM_IMAGE_PATH, SUBJECT_TITLE } from '../data/lessonData';
import type { StudentInfo } from '../types/lesson';

interface SummaryViewProps {
  student: StudentInfo;
  score: number;
  totalQuestions: number;
  onRetryQuiz: () => void;
  onOpenFlashCards: () => void;
  onBackToRegister: () => void;
}

export function SummaryView({
  student,
  score,
  totalQuestions,
  onRetryQuiz,
  onOpenFlashCards,
  onBackToRegister,
}: SummaryViewProps) {
  const [imageError, setImageError] = useState(false);
  const percentage =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  const formattedDate = new Intl.DateTimeFormat('th-TH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());

  const evaluationText =
    percentage >= 80
      ? 'ดีเยี่ยม เข้าใจความหมายและบทบาทของสถาบันการเงินครบถ้วน'
      : percentage >= 60
      ? 'ผ่านเกณฑ์ มีความเข้าใจหลักการสำคัญของสถาบันการเงิน'
      : 'ควรทบทวนเนื้อหาและลองทำแบบทดสอบอีกครั้งเพื่อความแม่นยำ';

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-2xl px-4 sm:px-8 safe-page-top safe-page-bottom"
    >
      {/* Screenshot-ready Score Summary Card */}
      <div className="rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
        <div className="flex flex-col items-center text-center">
          <div className="h-24 w-24 overflow-hidden rounded-full bg-[#F5F5F7] border border-black/[0.06] flex items-center justify-center">
            {!imageError ? (
              <img
                src={EMBLEM_IMAGE_PATH}
                alt="ตราสัญลักษณ์ความสำเร็จทางการเรียนรู้"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <Award className="h-10 w-10 text-[#0071E3]" aria-hidden="true" />
            )}
          </div>

          <p className="mt-4 text-xs font-medium text-[#0071E3]">
            การ์ดสรุปคะแนนผลการเรียนรู้
          </p>
          <h1 className="font-display mt-1.5 text-xl sm:text-2xl font-semibold text-[#1D1D1F] leading-snug text-balance">
            {SUBJECT_TITLE}
          </h1>
        </div>

        {/* Student Details + Score */}
        <div className="mt-7 rounded-2xl bg-[#F5F5F7] p-5 sm:p-6 border border-black/[0.05] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-black/[0.06]">
            <div>
              <p className="text-xs text-[#6E6E73]">ชื่อ - นามสกุล</p>
              <p className="mt-1 text-base font-semibold text-[#1D1D1F]">
                {student.fullName}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E6E73]">ชั้น / เลขที่</p>
              <p className="mt-1 text-base font-semibold text-[#1D1D1F] tabular-nums">
                ชั้น {student.classroom} · เลขที่ {student.studentNumber}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#6E6E73]">คะแนนที่ได้</p>
              <p className="font-display mt-1 text-3xl sm:text-4xl font-bold text-[#0071E3] tabular-nums">
                {score} / {totalQuestions}{' '}
                <span className="text-lg font-medium text-[#6E6E73]">
                  คะแนน ({percentage}%)
                </span>
              </p>
            </div>
            <div className="text-xs text-[#6E6E73] sm:text-right">
              <p>บันทึกผลเมื่อ</p>
              <p className="mt-0.5 font-medium text-[#1D1D1F] tabular-nums">
                {formattedDate}
              </p>
            </div>
          </div>

          <p className="text-sm font-medium text-[#424245] pt-2 border-t border-black/[0.06]">
            ผลการประเมิน: {evaluationText}
          </p>
        </div>

        {/* D-Classroom Screenshot Instruction */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#EFF6FF] p-4 sm:p-5 border border-[#BFDBFE]">
          <Camera
            className="h-5 w-5 shrink-0 text-[#0071E3] mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-[#1D1D1F]">
              ขั้นตอนการส่งงานครู
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#424245]">
              ให้นักเรียนถ่ายภาพหน้าจอ “การ์ดสรุปคะแนน” นี้ ให้เห็นชื่อ-นามสกุล ชั้น เลขที่ และคะแนนอย่างชัดเจน
              เพื่อส่งครูในระบบ D-Classroom
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons below summary card */}
      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRetryQuiz}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0077ED] transition-all cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>ทำแบบทดสอบอีกครั้ง</span>
        </button>

        <button
          type="button"
          onClick={onOpenFlashCards}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#FAFAFC] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
        >
          <Layers className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
          <span>ทบทวน FlashCard</span>
        </button>

        <button
          type="button"
          onClick={onBackToRegister}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-medium text-[#6E6E73] border border-black/[0.08] hover:text-[#1D1D1F] hover:bg-[#FAFAFC] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>กลับหน้าลงทะเบียน</span>
        </button>
      </div>
    </motion.section>
  );
}
