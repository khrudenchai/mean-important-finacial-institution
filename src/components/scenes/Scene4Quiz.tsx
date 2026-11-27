import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { QUIZ_QUESTIONS } from '../../data/lessonData';
import type { QuizOption, ShuffledQuizQuestion } from '../../types/lesson';
import { prepareShuffledQuiz } from '../../utils/shuffle';
import { speakThai, stopSpeech } from '../../utils/speech';

const THAI_OPTION_LABELS = ['ก)', 'ข)', 'ค)', 'ง)'];

interface Scene4QuizProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onFinishQuiz: (score: number, total: number) => void;
}

export function Scene4Quiz({
  isMuted,
  onToggleMute,
  onFinishQuiz,
}: Scene4QuizProps) {
  const [questions] = useState<ShuffledQuizQuestion[]>(() =>
    prepareShuffledQuiz(QUIZ_QUESTIONS)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOptionId !== null;
  const correctOption = currentQuestion.options.find((opt) => opt.isCorrect);
  const correctIndex = currentQuestion.options.findIndex((opt) => opt.isCorrect);
  const selectedOption = currentQuestion.options.find(
    (opt) => opt.id === selectedOptionId
  );

  const questionSpeechText = currentQuestion.scenario
    ? `ข้อที่ ${currentIndex + 1} สถานการณ์: ${currentQuestion.scenario} คำถาม: ${currentQuestion.question}`
    : `ข้อที่ ${currentIndex + 1} ${currentQuestion.question}`;

  useEffect(() => {
    if (!isMuted) {
      speakThai(questionSpeechText, { isMuted });
    }
    return () => {
      stopSpeech();
    };
  }, [currentIndex, isMuted, questionSpeechText]);

  const handleSelectOption = (option: QuizOption) => {
    if (hasAnswered) return;
    stopSpeech();
    setSelectedOptionId(option.id);
    if (option.isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    stopSpeech();
    if (currentIndex + 1 < questions.length) {
      setSelectedOptionId(null);
      setCurrentIndex((prev) => prev + 1);
    } else {
      onFinishQuiz(score, questions.length);
    }
  };

  return (
    <motion.div
      key={currentQuestion.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
    >
      {/* Top Question Meta & Audio Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-black/[0.06]">
        <div className="flex items-center gap-2 text-xs font-medium text-[#6E6E73]">
          <HelpCircle className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
          <span className="text-[#0071E3]">ฉากที่ 4 · เกม Quiz</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-semibold text-[#1D1D1F]">
            ข้อที่ {currentIndex + 1} / {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speakThai(questionSpeechText, { isMuted: false })}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
          >
            <Volume2 className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
            <span>ฟังโจทย์</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isMuted) stopSpeech();
              onToggleMute();
            }}
            aria-label={isMuted ? 'เปิดเสียงอ่านอัตโนมัติ' : 'ปิดเสียงอ่านอัตโนมัติ'}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <span>เงียบเสียงอยู่</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                <span>อ่านอัตโนมัติ</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="mt-4 grid grid-cols-5 gap-2">
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className={`h-1.5 rounded-full transition-colors ${
              idx < currentIndex
                ? 'bg-[#059669]'
                : idx === currentIndex
                ? 'bg-[#0071E3]'
                : 'bg-black/[0.08]'
            }`}
          />
        ))}
      </div>

      {/* Scenario & Question */}
      <div className="mt-6 space-y-4">
        <p className="text-xs font-medium text-[#6E6E73]">{currentQuestion.topicLabel}</p>

        {currentQuestion.scenario && (
          <div className="rounded-2xl bg-[#F5F5F7] p-5 border border-black/[0.05]">
            <p className="text-xs font-semibold text-[#6E6E73] mb-1.5">สถานการณ์</p>
            <p className="text-base leading-relaxed text-[#1D1D1F]">
              “{currentQuestion.scenario}”
            </p>
          </div>
        )}

        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1D1D1F] leading-snug text-balance">
          {currentQuestion.question}
        </h2>
      </div>

      {/* Shuffled Options */}
      <div className="mt-6 space-y-3">
        {currentQuestion.options.map((option, idx) => {
          const label = THAI_OPTION_LABELS[idx] ?? `${idx + 1})`;
          const isSelected = selectedOptionId === option.id;
          const showCorrect = hasAnswered && option.isCorrect;
          const showWrong = hasAnswered && isSelected && !option.isCorrect;

          return (
            <button
              key={option.id}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleSelectOption(option)}
              className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all flex items-start gap-3.5 min-h-[60px] ${
                showCorrect
                  ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                  : showWrong
                  ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                  : hasAnswered
                  ? 'bg-[#F5F5F7]/60 border-black/[0.05] text-[#6E6E73] opacity-75'
                  : 'bg-white border-black/[0.1] text-[#1D1D1F] hover:border-[#0071E3] hover:bg-[#F8FAFF] cursor-pointer active:scale-[0.995]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-semibold ${
                  showCorrect
                    ? 'bg-[#059669] text-white'
                    : showWrong
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F]'
                }`}
              >
                {label.replace(')', '')}
              </span>
              <span className="flex-1 text-base leading-relaxed font-medium">
                {option.text}
              </span>
              {showCorrect && (
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#059669] mt-0.5"
                  aria-label="คำตอบที่ถูกต้อง"
                />
              )}
              {showWrong && (
                <XCircle
                  className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5"
                  aria-label="คำตอบที่ไม่ถูกต้อง"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback + Answer Key + Explanation */}
      {hasAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-6 rounded-2xl p-5 border ${
            selectedOption?.isCorrect
              ? 'bg-[#ECFDF5] border-[#A7F3D0]'
              : 'bg-[#FFFBEB] border-[#FDE68A]'
          }`}
        >
          <div className="flex items-start gap-3">
            {selectedOption?.isCorrect ? (
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-[#059669] mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <XCircle
                className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5"
                aria-hidden="true"
              />
            )}
            <div className="space-y-1.5">
              <h3
                className={`font-display text-base font-semibold ${
                  selectedOption?.isCorrect ? 'text-[#065F46]' : 'text-[#92400E]'
                }`}
              >
                {selectedOption?.isCorrect ? 'คำตอบถูกต้อง!' : 'ยังไม่ถูกต้อง'}
              </h3>
              <p className="text-sm font-medium text-[#1D1D1F]">
                เฉลย: {THAI_OPTION_LABELS[correctIndex]} {correctOption?.text}
              </p>
              <p className="text-sm leading-relaxed text-[#424245]">
                <span className="font-semibold">เหตุผล: </span>
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Next Button */}
      {hasAnswered && (
        <div className="mt-6 pt-5 border-t border-black/[0.06] flex justify-end">
          <button
            type="button"
            onClick={handleNextQuestion}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-8 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] active:scale-[0.99] transition-all cursor-pointer min-h-[50px] whitespace-nowrap shrink-0"
          >
            <span>
              {currentIndex + 1 < questions.length ? 'ถัดไป' : 'ดูการ์ดสรุปคะแนน'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
