import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, FileText, Presentation } from 'lucide-react';
import { useState } from 'react';
import {
  CANVA_DIRECT_URL,
  CANVA_EMBED_URL,
  CONTENT_REFERENCE_SECTIONS,
  TOPIC_TITLE,
} from '../../data/lessonData';

interface Scene3CanvaSlideProps {
  onNext: () => void;
}

export function Scene3CanvaSlide({ onNext }: Scene3CanvaSlideProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [showTextFallback, setShowTextFallback] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl bg-white p-6 sm:p-10 border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
    >
      <div className="pb-5 border-b border-black/[0.06]">
        <div className="flex items-center gap-2 text-xs font-medium text-[#0071E3]">
          <Presentation className="h-4 w-4" aria-hidden="true" />
          <span>ฉากที่ 3 · นำเสนอเนื้อหา</span>
        </div>
        <h2 className="font-display mt-2 text-xl sm:text-2xl font-semibold text-[#1D1D1F] leading-snug">
          สื่อสไลด์ประกอบการเรียน: {TOPIC_TITLE}
        </h2>
      </div>

      {/* Responsive 16:9 Canva Embed Frame */}
      <div className="mt-6 relative w-full overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.08] aspect-video">
        {!iframeLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-sm text-[#6E6E73]">
            <span>กำลังโหลดสไลด์นำเสนอจาก Canva...</span>
            <span className="text-xs">
              หากโหลดช้า สามารถกด “เปิดดูสไลด์ใน Canva” หรืออ่านสรุปเนื้อหาด้านล่างได้
            </span>
          </div>
        )}
        <iframe
          src={CANVA_EMBED_URL}
          title="สื่อนำเสนอ Canva เรื่อง ความหมายและความสำคัญของสถาบันการเงิน"
          loading="lazy"
          allowFullScreen
          allow="fullscreen"
          onLoad={() => setIframeLoaded(true)}
          className="relative z-10 h-full w-full border-0"
        />
      </div>

      {/* Slide Title, Guidance, and External Canva Link */}
      <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-[#F5F5F7] p-5 border border-black/[0.05]">
        <div className="space-y-1">
          <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
            สไลด์: ความหมายและความสำคัญของสถาบันการเงิน (ส21103)
          </h3>
          <p className="text-sm text-[#6E6E73] leading-relaxed">
            กดลูกศรบนสไลด์เพื่อเลื่อนอ่านทีละหน้า หากอินเทอร์เน็ตช้าหรือแสดงผลไม่เต็มหน้าจอ สามารถเปิดดูในแท็บใหม่ได้
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowTextFallback((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#1D1D1F] border border-black/[0.08] hover:bg-[#FAFAFC] transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
          >
            <FileText className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
            <span>{showTextFallback ? 'ซ่อนสรุปเนื้อหา' : 'อ่านสรุปเนื้อหา'}</span>
          </button>

          <a
            href={CANVA_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#0071E3] border border-[#0071E3]/25 hover:bg-[#EFF6FF] transition-colors min-h-[44px] whitespace-nowrap shrink-0"
          >
            <span>เปิดดูสไลด์ใน Canva</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Text Summary Fallback / Companion */}
      {showTextFallback && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 space-y-3 rounded-2xl bg-[#FAFAFC] p-5 border border-black/[0.06]"
        >
          <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
            สรุปเนื้อหาสำคัญจากบทเรียน
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONTENT_REFERENCE_SECTIONS.map((sec) => (
              <div
                key={sec.id}
                className="rounded-xl bg-white p-4 border border-black/[0.05]"
              >
                <h5 className="font-semibold text-sm text-[#1D1D1F]">{sec.title}</h5>
                <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">{sec.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="mt-6 pt-5 border-t border-black/[0.06] flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-8 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0077ED] active:scale-[0.99] transition-all cursor-pointer min-h-[50px] whitespace-nowrap shrink-0"
        >
          <span>เข้าสู่เกม Quiz</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}
