import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useState, type DragEvent } from 'react';
import { ORDERING_BLOCKS, ORDERING_INSTRUCTION } from '../../data/lessonData';
import type { OrderingBlock } from '../../types/lesson';
import { shuffleDerangementBlocks } from '../../utils/shuffle';
import { speakThai, stopSpeech } from '../../utils/speech';

interface Scene2OrderingProps {
  isMuted: boolean;
  onNext: () => void;
}

type FeedbackState = 'idle' | 'correct' | 'incorrect';

export function Scene2Ordering({ isMuted, onNext }: Scene2OrderingProps) {
  const [trayBlocks, setTrayBlocks] = useState<OrderingBlock[]>(() =>
    shuffleDerangementBlocks(ORDERING_BLOCKS)
  );
  const [slots, setSlots] = useState<(OrderingBlock | null)[]>([null, null, null]);
  const [selectedTrayId, setSelectedTrayId] = useState<number | null>(null);
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number | null>(null);
  const [dragPayload, setDragPayload] = useState<{
    source: 'tray' | 'slot';
    blockId: number;
    slotIdx?: number;
  } | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState>('idle');

  useEffect(() => {
    if (!isMuted) {
      speakThai(ORDERING_INSTRUCTION, { isMuted });
    }
    return () => {
      stopSpeech();
    };
  }, [isMuted]);

  const placedCount = slots.filter(Boolean).length;
  const allPlaced = placedCount === 3;

  const resetActivity = () => {
    setSlots([null, null, null]);
    setSelectedTrayId(null);
    setSelectedSlotIdx(null);
    setFeedback('idle');
    setTrayBlocks(shuffleDerangementBlocks(ORDERING_BLOCKS));
  };

  // Tap-to-Select & Place (optimized for both mobile and desktop)
  const handleTrayCardTap = (block: OrderingBlock) => {
    if (feedback === 'correct') return;
    if (feedback === 'incorrect') setFeedback('idle');

    // If a slot is explicitly selected, place this block into that slot
    if (selectedSlotIdx !== null) {
      const displaced = slots[selectedSlotIdx];
      const nextSlots = [...slots];
      nextSlots[selectedSlotIdx] = block;
      setSlots(nextSlots);

      const nextTray = trayBlocks.filter((b) => b.id !== block.id);
      if (displaced) nextTray.push(displaced);
      setTrayBlocks(nextTray);
      setSelectedSlotIdx(null);
      setSelectedTrayId(null);
      return;
    }

    // Otherwise, if there's an open slot, place immediately into the first empty slot
    const firstEmpty = slots.findIndex((s) => s === null);
    if (firstEmpty !== -1) {
      const nextSlots = [...slots];
      nextSlots[firstEmpty] = block;
      setSlots(nextSlots);
      setTrayBlocks((prev) => prev.filter((b) => b.id !== block.id));
      setSelectedTrayId(null);
      return;
    }

    // All slots full: toggle selection so user can tap a slot to replace
    setSelectedTrayId((prev) => (prev === block.id ? null : block.id));
  };

  const handleSlotTap = (slotIndex: number) => {
    if (feedback === 'correct') return;
    if (feedback === 'incorrect') setFeedback('idle');

    // Case 1: A tray card was selected -> place into this slot
    if (selectedTrayId !== null) {
      const trayBlock = trayBlocks.find((b) => b.id === selectedTrayId);
      if (!trayBlock) return;
      const displaced = slots[slotIndex];
      const nextSlots = [...slots];
      nextSlots[slotIndex] = trayBlock;
      setSlots(nextSlots);

      const nextTray = trayBlocks.filter((b) => b.id !== trayBlock.id);
      if (displaced) nextTray.push(displaced);
      setTrayBlocks(nextTray);
      setSelectedTrayId(null);
      setSelectedSlotIdx(null);
      return;
    }

    // Case 2: Another slot was selected -> swap or move
    if (selectedSlotIdx !== null) {
      if (selectedSlotIdx === slotIndex) {
        setSelectedSlotIdx(null);
        return;
      }
      const nextSlots = [...slots];
      const temp = nextSlots[slotIndex];
      nextSlots[slotIndex] = nextSlots[selectedSlotIdx];
      nextSlots[selectedSlotIdx] = temp;
      setSlots(nextSlots);
      setSelectedSlotIdx(null);
      return;
    }

    // Case 3: Nothing selected -> select this slot if filled (to swap), or mark empty slot as target
    setSelectedSlotIdx(slotIndex);
  };

  const handleRemoveFromSlot = (slotIndex: number) => {
    if (feedback === 'correct') return;
    if (feedback === 'incorrect') setFeedback('idle');
    const block = slots[slotIndex];
    if (!block) return;
    const nextSlots = [...slots];
    nextSlots[slotIndex] = null;
    setSlots(nextSlots);
    setTrayBlocks((prev) => [...prev, block]);
    if (selectedSlotIdx === slotIndex) setSelectedSlotIdx(null);
  };

  const handleMoveSlot = (fromIdx: number, toIdx: number) => {
    if (feedback === 'correct') return;
    if (toIdx < 0 || toIdx > 2) return;
    if (feedback === 'incorrect') setFeedback('idle');
    const nextSlots = [...slots];
    const temp = nextSlots[toIdx];
    nextSlots[toIdx] = nextSlots[fromIdx];
    nextSlots[fromIdx] = temp;
    setSlots(nextSlots);
    setSelectedSlotIdx(null);
  };

  // Drag and Drop handlers
  const handleDragStartFromTray = (e: DragEvent<HTMLDivElement>, block: OrderingBlock) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(block.id));
    setDragPayload({ source: 'tray', blockId: block.id });
    setSelectedTrayId(null);
    setSelectedSlotIdx(null);
  };

  const handleDragStartFromSlot = (
    e: DragEvent<HTMLDivElement>,
    block: OrderingBlock,
    slotIdx: number
  ) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(block.id));
    setDragPayload({ source: 'slot', blockId: block.id, slotIdx });
    setSelectedTrayId(null);
    setSelectedSlotIdx(null);
  };

  const handleDropOnSlot = (e: DragEvent<HTMLDivElement>, targetIdx: number) => {
    e.preventDefault();
    setDragOverSlot(null);
    if (!dragPayload || feedback === 'correct') return;
    if (feedback === 'incorrect') setFeedback('idle');

    if (dragPayload.source === 'tray') {
      const trayBlock = trayBlocks.find((b) => b.id === dragPayload.blockId);
      if (!trayBlock) return;
      const displaced = slots[targetIdx];
      const nextSlots = [...slots];
      nextSlots[targetIdx] = trayBlock;
      setSlots(nextSlots);
      const nextTray = trayBlocks.filter((b) => b.id !== trayBlock.id);
      if (displaced) nextTray.push(displaced);
      setTrayBlocks(nextTray);
    } else if (dragPayload.source === 'slot' && dragPayload.slotIdx !== undefined) {
      const fromIdx = dragPayload.slotIdx;
      if (fromIdx === targetIdx) return;
      const nextSlots = [...slots];
      const temp = nextSlots[targetIdx];
      nextSlots[targetIdx] = nextSlots[fromIdx];
      nextSlots[fromIdx] = temp;
      setSlots(nextSlots);
    }

    setDragPayload(null);
  };

  const handleDropOnTray = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!dragPayload || dragPayload.source !== 'slot' || dragPayload.slotIdx === undefined) {
      setDragPayload(null);
      return;
    }
    handleRemoveFromSlot(dragPayload.slotIdx);
    setDragPayload(null);
  };

  const handleCheckAnswer = () => {
    if (!allPlaced) return;
    const isCorrect =
      slots[0]?.id === 1 && slots[1]?.id === 2 && slots[2]?.id === 3;
    if (isCorrect) {
      setFeedback('correct');
      if (!isMuted) {
        speakThai(
          'ยอดเยี่ยม คุณเรียงได้ถูกต้องครบถ้วน สถาบันการเงิน คือ สถาบันที่ทำหน้าที่เป็นตัวกลางในการดำเนินธุรกรรมทางการเงิน เป็นผู้รับฝากหรือระดมเงินออมหรือการให้สินเชื่อ',
          { isMuted }
        );
      }
    } else {
      setFeedback('incorrect');
      if (!isMuted) {
        speakThai(
          'ยังไม่ถูก ลองสังเกตคำเชื่อมและลำดับหน้าที่ของสถาบันการเงินอีกครั้ง',
          { isMuted }
        );
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
    >
      {/* Header & Instruction card */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-black/[0.06]">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-[#0071E3]">
            ฉากที่ 2 · กิจกรรมเชิงโต้ตอบ (Concept Ordering)
          </div>
          <h2 className="font-display mt-2 text-xl sm:text-2xl font-semibold text-[#1D1D1F] leading-snug text-balance">
            {ORDERING_INSTRUCTION}
          </h2>
          <p className="mt-2 text-sm text-[#6E6E73]">
            สามารถลากการ์ดข้อความไปวาง หรือแตะที่การ์ดเพื่อวางและสลับตำแหน่งได้ทันที
          </p>
        </div>

        <button
          type="button"
          onClick={() => speakThai(ORDERING_INSTRUCTION, { isMuted: false })}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
        >
          <Volume2 className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
          <span>ฟังคำชี้แจง</span>
        </button>
      </div>

      {/* Answer Drop Slots */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#1D1D1F]">
            ช่องเรียงลำดับคำตอบ (จากบนลงล่าง 1 → 2 → 3)
          </h3>
          <span className="text-xs font-medium text-[#6E6E73] tabular-nums">
            วางแล้ว {placedCount} / 3 ชิ้น
          </span>
        </div>

        <div className="space-y-3">
          {slots.map((slotBlock, idx) => {
            const isTargetSelected = selectedSlotIdx === idx;
            const isOver = dragOverSlot === idx;
            return (
              <div
                key={`slot-${idx}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverSlot(idx);
                }}
                onDragLeave={() => setDragOverSlot(null)}
                onDrop={(e) => handleDropOnSlot(e, idx)}
                onClick={() => handleSlotTap(idx)}
                className={`rounded-2xl border transition-all min-h-[72px] p-3.5 sm:p-4 flex items-center gap-3 ${
                  slotBlock
                    ? feedback === 'correct'
                      ? 'bg-[#ECFDF5] border-[#059669]/40'
                      : feedback === 'incorrect'
                      ? 'bg-[#FEF2F2] border-[#DC2626]/30'
                      : isTargetSelected
                      ? 'bg-[#EFF6FF] border-[#0071E3] ring-2 ring-[#0071E3]/20'
                      : 'bg-white border-black/[0.1] shadow-xs'
                    : isOver || isTargetSelected
                    ? 'bg-[#EFF6FF] border-dashed border-[#0071E3]'
                    : 'bg-[#F5F5F7] border-dashed border-black/[0.15]'
                }`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F7] text-xs font-semibold text-[#6E6E73] tabular-nums">
                  {idx + 1}
                </div>

                {slotBlock ? (
                  <div
                    draggable={feedback !== 'correct'}
                    onDragStart={(e) => handleDragStartFromSlot(e, slotBlock, idx)}
                    className="flex flex-1 items-center justify-between gap-3 cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex items-center gap-3">
                      <GripVertical
                        className="h-5 w-5 shrink-0 text-[#86868B]"
                        aria-hidden="true"
                      />
                      <span className="text-base sm:text-lg font-medium text-[#1D1D1F] leading-snug">
                        {slotBlock.text}
                      </span>
                    </div>

                    {feedback !== 'correct' && (
                      <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleMoveSlot(idx, idx - 1)}
                          disabled={idx === 0}
                          aria-label={`เลื่อนลำดับที่ ${idx + 1} ขึ้น`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSlot(idx, idx + 1)}
                          disabled={idx === 2}
                          aria-label={`เลื่อนลำดับที่ ${idx + 1} ลง`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveFromSlot(idx)}
                          aria-label={`นำข้อความออกจากช่องที่ ${idx + 1}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F7] text-[#6E6E73] hover:bg-[#FEE2E2] hover:text-[#DC2626] cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#86868B]">
                    {selectedTrayId !== null
                      ? 'แตะเพื่อวางการ์ดที่เลือกในช่องนี้'
                      : 'ลากการ์ดมาวาง หรือแตะการ์ดด้านล่างเพื่อเติมช่องนี้'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Draggable Card Tray */}
      {trayBlocks.length > 0 && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropOnTray}
          className="mt-6 rounded-2xl bg-[#F5F5F7] p-4 sm:p-5 border border-black/[0.06]"
        >
          <p className="text-xs font-medium text-[#6E6E73] mb-3">
            ตัวเลือกข้อความ (จับลากหรือแตะเพื่อวางในช่องคำตอบ)
          </p>
          <div className="grid grid-cols-1 gap-3">
            {trayBlocks.map((block) => {
              const isSelected = selectedTrayId === block.id;
              return (
                <div
                  key={block.id}
                  draggable
                  onDragStart={(e) => handleDragStartFromTray(e, block)}
                  onClick={() => handleTrayCardTap(block)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTrayCardTap(block);
                    }
                  }}
                  className={`flex items-center gap-3.5 rounded-2xl bg-white px-4 py-4 border transition-all cursor-grab active:cursor-grabbing min-h-[60px] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                    isSelected
                      ? 'border-[#0071E3] ring-2 ring-[#0071E3]/20 shadow-md'
                      : 'border-black/[0.09] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:border-[#0071E3]/50 hover:shadow-md'
                  }`}
                >
                  <GripVertical
                    className="h-5 w-5 shrink-0 text-[#86868B]"
                    aria-hidden="true"
                  />
                  <span className="text-base sm:text-lg font-medium text-[#1D1D1F] leading-snug">
                    {block.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {feedback === 'correct' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 rounded-2xl bg-[#ECFDF5] p-5 border border-[#A7F3D0]"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="h-5 w-5 shrink-0 text-[#059669] mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-display text-base font-semibold text-[#065F46]">
                ยอดเยี่ยม! คุณเรียงได้ถูกต้องครบถ้วน
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#047857]">
                นิยามเต็ม: “สถาบันที่ทำหน้าที่ เป็นตัวกลางในการดำเนินธุรกรรมทางการเงิน
                เป็นผู้รับฝากหรือระดมเงินออมหรือการให้สินเชื่อ”
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {feedback === 'incorrect' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-2xl bg-[#FEF2F2] p-5 border border-[#FECACA]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-display text-base font-semibold text-[#991B1B]">
                ยังไม่ถูก ลองสังเกตคำเชื่อมและลำดับหน้าที่ของสถาบันการเงินอีกครั้ง
              </h4>
              <p className="mt-1 text-sm text-[#B91C1C]">
                คุณสามารถสลับตำแหน่งหรือนำการ์ดออกเพื่อจัดเรียงใหม่ได้ทันที
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Bottom Action Row */}
      <div className="mt-6 pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {feedback === 'correct' ? (
          <>
            <button
              type="button"
              onClick={resetActivity}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F5F7] px-5 py-3.5 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>เล่นอีกครั้ง</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onNext();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-8 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] transition-all cursor-pointer min-h-[50px] whitespace-nowrap shrink-0"
            >
              <span>ไปต่อ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                if (feedback === 'incorrect') {
                  setFeedback('idle');
                } else {
                  resetActivity();
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F5F7] px-5 py-3.5 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#EBEBF0] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{feedback === 'incorrect' ? 'ลองใหม่' : 'สุ่มเรียงใหม่'}</span>
            </button>

            <button
              type="button"
              onClick={handleCheckAnswer}
              disabled={!allPlaced}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-8 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer min-h-[50px] whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>ตรวจคำตอบ</span>
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
