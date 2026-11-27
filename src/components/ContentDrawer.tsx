import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { CONTENT_REFERENCE_SECTIONS, TOPIC_TITLE } from '../data/lessonData';
import { speakThai, stopSpeech } from '../utils/speech';

interface ContentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isMuted: boolean;
}

export function ContentDrawer({ isOpen, onClose, isMuted }: ContentDrawerProps) {
  const [readingId, setReadingId] = useState<string | null>(null);

  const handleReadSection = (id: string, text: string) => {
    if (readingId === id) {
      stopSpeech();
      setReadingId(null);
      return;
    }
    speakThai(text, {
      isMuted: false,
      onStart: () => setReadingId(id),
      onEnd: () => setReadingId(null),
    });
  };

  const handleClose = () => {
    stopSpeech();
    setReadingId(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="บานพับเนื้อหาบทเรียน"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl border-l border-black/[0.08] flex flex-col safe-drawer-padding"
          >
            <div className="flex items-start justify-between gap-4 px-6 pb-4 border-b border-black/[0.07]">
              <div>
                <p className="text-xs font-medium text-[#0071E3]">บานพับเนื้อหาประกอบการเรียน</p>
                <h2 className="font-display text-lg font-semibold text-[#1D1D1F] mt-1 leading-snug">
                  {TOPIC_TITLE}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="ปิดบานพับเนื้อหา"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {isMuted && (
                <p className="text-xs text-[#6E6E73] bg-[#F5F5F7] rounded-xl px-4 py-3">
                  ขณะนี้ระบบเสียงอัตโนมัติถูกปิดอยู่ แต่ยังสามารถกดปุ่มฟังเฉพาะหัวข้อด้านล่างได้
                </p>
              )}

              {CONTENT_REFERENCE_SECTIONS.map((section) => {
                const isReading = readingId === section.id;
                return (
                  <article
                    key={section.id}
                    className="rounded-2xl bg-[#F5F5F7] p-5 border border-black/[0.05]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-[#1D1D1F] leading-snug">
                        {section.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => handleReadSection(section.id, `${section.title} ${section.body}`)}
                        aria-label={isReading ? 'หยุดฟัง' : `ฟังเสียงอ่าน ${section.title}`}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                          isReading
                            ? 'bg-[#0071E3] text-white'
                            : 'bg-white text-[#1D1D1F] border border-black/[0.08] hover:bg-[#FAFAFC]'
                        }`}
                      >
                        {isReading ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#424245]">
                      {section.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
