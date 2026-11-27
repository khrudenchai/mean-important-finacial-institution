import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, Landmark, Layers } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { HERO_IMAGE_PATH, SUBJECT_TITLE } from '../data/lessonData';
import type { StudentInfo } from '../types/lesson';

interface RegistrationViewProps {
  initialStudent: StudentInfo;
  onStartLesson: (student: StudentInfo) => void;
  onOpenFlashCards: () => void;
}

export function RegistrationView({
  initialStudent,
  onStartLesson,
  onOpenFlashCards,
}: RegistrationViewProps) {
  const [fullName, setFullName] = useState(initialStudent.fullName);
  const [classroom, setClassroom] = useState(initialStudent.classroom);
  const [studentNumber, setStudentNumber] = useState(initialStudent.studentNumber);
  const [errorMsg, setErrorMsg] = useState('');
  const [imageError, setImageError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedClass = classroom.trim();
    const trimmedNum = studentNumber.trim();

    if (!trimmedName || !trimmedClass || !trimmedNum) {
      setErrorMsg('กรุณากรอก ชื่อ - นามสกุล ชั้น และเลขที่ให้ครบถ้วนก่อนเริ่มเรียน');
      return;
    }

    setErrorMsg('');
    onStartLesson({
      fullName: trimmedName,
      classroom: trimmedClass,
      studentNumber: trimmedNum,
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-5xl px-4 sm:px-8 safe-page-top safe-page-bottom"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: Subject intro & clean Apple-inspired hero visual */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 border border-black/[0.06] shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#6E6E73]">
              <span>ระดับมัธยมศึกษาตอนต้น</span>
              <span aria-hidden="true">·</span>
              <span>Inline Checkpoint</span>
            </div>

            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] leading-snug text-balance">
              {SUBJECT_TITLE}
            </h1>

            <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
              เรียนรู้บทบาทของสถาบันการเงินในฐานะตัวกลางทางการเงิน ผู้รับความเสี่ยงแทน
              และผู้สร้างสภาพคล่อง ผ่านกิจกรรมเรียงลำดับแนวคิด สไลด์ประกอบการสอน และเกมทบทวนความเข้าใจ
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.05] aspect-video relative">
            {!imageError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="ภาพประกอบบทเรียนสถาบันการเงินเชื่อมโยงผู้ออมและผู้ลงทุน"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F5F5F7] to-[#E8EEF5] text-[#6E6E73] p-6 text-center">
                <Landmark className="h-10 w-10 text-[#0071E3]" aria-hidden="true" />
                <span className="text-sm font-medium text-[#1D1D1F]">
                  สถาบันการเงินกับการขับเคลื่อนระบบเศรษฐกิจ
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Student registration form + FlashCard entry */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 border border-black/[0.06] shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
              ลงทะเบียนเข้าเรียน
            </h2>
            <p className="mt-1 text-sm text-[#6E6E73]">
              กรอกข้อมูลผู้เรียนเพื่อบันทึกผลการเรียนรู้และแสดงในการ์ดสรุปคะแนนท้ายบทเรียน
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="student-fullname"
                  className="block text-sm font-medium text-[#1D1D1F] mb-1.5"
                >
                  ชื่อ - นามสกุล
                </label>
                <input
                  id="student-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="เช่น เด็กหญิงปวีณา ใจดี"
                  autoComplete="name"
                  className="w-full rounded-xl bg-[#F5F5F7] px-4 py-3 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] border border-black/[0.06] focus:bg-white focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 transition-all min-h-[48px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="student-classroom"
                    className="block text-sm font-medium text-[#1D1D1F] mb-1.5"
                  >
                    ชั้น
                  </label>
                  <input
                    id="student-classroom"
                    type="text"
                    value={classroom}
                    onChange={(e) => {
                      setClassroom(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="เช่น ม.1/1"
                    className="w-full rounded-xl bg-[#F5F5F7] px-4 py-3 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] border border-black/[0.06] focus:bg-white focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 transition-all min-h-[48px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-number"
                    className="block text-sm font-medium text-[#1D1D1F] mb-1.5"
                  >
                    เลขที่
                  </label>
                  <input
                    id="student-number"
                    type="text"
                    inputMode="numeric"
                    value={studentNumber}
                    onChange={(e) => {
                      setStudentNumber(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="เช่น 12"
                    className="w-full rounded-xl bg-[#F5F5F7] px-4 py-3 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] border border-black/[0.06] focus:bg-white focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 transition-all min-h-[48px] tabular-nums"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C] border border-[#FECACA]"
                >
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] active:scale-[0.99] transition-all cursor-pointer min-h-[50px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
                >
                  <span>เริ่มเรียน</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenFlashCards}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F5F7] px-6 py-3.5 text-[15px] font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#EBEBF0] active:scale-[0.99] transition-all cursor-pointer min-h-[50px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <Layers className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
                  <span>FlashCard - ทบทวนเนื้อหา</span>
                </button>
              </div>
            </form>
          </div>

          <p className="mt-6 pt-4 border-t border-black/[0.06] text-xs text-[#6E6E73]">
            เมื่อกดปุ่ม “เริ่มเรียน” ระบบจะเปิดสิทธิ์เสียงบรรยายอัตโนมัติ (Web Speech Audio) เพื่อช่วยอ่านเนื้อหาและโจทย์ให้ฟังระหว่างเรียน
          </p>
        </div>
      </div>
    </motion.section>
  );
}
