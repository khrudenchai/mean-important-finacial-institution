import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FLASHCARDS } from '../data/lessonData';
import { speakThai, stopSpeech } from '../utils/speech';

interface FlashCardViewProps {
  onBack: () => void;
}

export function FlashCardView({ onBack }: FlashCardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const card = FLASHCARDS[currentIndex];
  const isMastered = masteredIds.includes(card.id);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const handleSelectCard = (nextIndex: number) => {
    stopSpeech();
    setIsSpeaking(false);
    setIsFlipped(false);
    setCurrentIndex(nextIndex);
  };

  const handleToggleMastered = () => {
    setMasteredIds((prev) =>
      prev.includes(card.id)
        ? prev.filter((id) => id !== card.id)
        : [...prev, card.id]
    );
  };

  const handleReadCard = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    const textToRead = isFlipped
      ? `${card.frontTitle} คำตอบคือ ${card.backContent}${card.example ? ` ตัวอย่างเช่น ${card.example}` : ''}`
      : `${card.category} ${card.frontTitle}`;

    speakThai(textToRead, {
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
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-3xl px-4 sm:px-8 safe-page-top safe-page-bottom"
    >
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#FAFAFC] transition-colors cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>กลับหน้าลงทะเบียน</span>
        </button>

        <div className="flex items-center gap-3 text-sm text-[#6E6E73] tabular-nums">
          <span>
            ใบที่ {currentIndex + 1} / {FLASHCARDS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#059669]">
            จำได้แล้ว {masteredIds.length} / {FLASHCARDS.length}
          </span>
        </div>
      </div>

      {/* Progress track */}
      <div className="mb-6 grid grid-cols-6 gap-2" aria-label="ความคืบหน้าบัตรคำ">
        {FLASHCARDS.map((item, idx) => {
          const mastered = masteredIds.includes(item.id);
          const active = idx === currentIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCard(idx)}
              aria-label={`ไปยังบัตรคำที่ ${idx + 1}: ${item.frontTitle}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                active
                  ? 'bg-[#0071E3]'
                  : mastered
                  ? 'bg-[#059669]/60'
                  : 'bg-black/10 hover:bg-black/20'
              }`}
            />
          );
        })}
      </div>

      {/* 3D Flip Card */}
      <div className="card-perspective">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFlipped((prev) => !prev);
            }
          }}
          aria-label={isFlipped ? 'พลิกกลับด้านหน้าบัตรคำ' : 'พลิกดูคำอธิบายด้านหลังบัตรคำ'}
          className={`card-inner-3d relative w-full min-h-[320px] sm:min-h-[340px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-3xl ${
            isFlipped ? 'is-flipped' : ''
          }`}
        >
          {/* Front Face */}
          <div className="card-face absolute inset-0 flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.07] shadow-[0_6px_28px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#0071E3]">
                {card.category} · ด้านหน้า
              </span>
              {isMastered && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>จำได้แล้ว</span>
                </span>
              )}
            </div>

            <div className="my-auto py-6 text-center">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1D1D1F] leading-snug text-balance">
                {card.frontTitle}
              </h2>
              <p className="mt-3 text-sm text-[#6E6E73]">{card.frontHint}</p>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#6E6E73]">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>แตะการ์ดเพื่อพลิกดูคำอธิบาย</span>
            </div>
          </div>

          {/* Back Face */}
          <div className="card-face card-face-back absolute inset-0 flex flex-col justify-between rounded-3xl bg-[#FAFAFC] p-6 sm:p-10 border border-[#0071E3]/25 shadow-[0_6px_28px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#0071E3]">
                {card.category} · คำอธิบาย
              </span>
              {isMastered && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>เข้าใจแล้ว</span>
                </span>
              )}
            </div>

            <div className="my-auto py-4 space-y-4">
              <p className="text-base sm:text-lg leading-relaxed text-[#1D1D1F] font-medium">
                {card.backContent}
              </p>
              {card.example && (
                <p className="text-sm text-[#424245] bg-white rounded-xl px-4 py-3 border border-black/[0.06]">
                  <span className="font-semibold text-[#1D1D1F]">ตัวอย่าง: </span>
                  {card.example}
                </p>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#6E6E73]">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>แตะการ์ดเพื่อพลิกกลับด้านหน้า</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls below card */}
      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelectCard(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#FAFAFC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[46px] whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>ก่อนหน้า</span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleSelectCard(Math.min(FLASHCARDS.length - 1, currentIndex + 1))
            }
            disabled={currentIndex === FLASHCARDS.length - 1}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#FAFAFC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[46px] whitespace-nowrap shrink-0"
          >
            <span>ถัดไป</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReadCard}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium border transition-colors cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 ${
              isSpeaking
                ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                : 'bg-white text-[#1D1D1F] border-black/[0.08] hover:bg-[#FAFAFC]'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="h-4 w-4" aria-hidden="true" />
                <span>หยุดเสียง</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
                <span>ฟังเสียง</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleMastered}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 ${
              isMastered
                ? 'bg-[#059669] text-white hover:bg-[#047857]'
                : 'bg-[#0071E3] text-white hover:bg-[#0077ED]'
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>{isMastered ? 'จำได้แล้ว / เข้าใจแล้ว' : 'จำได้แล้ว / เข้าใจแล้ว'}</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
