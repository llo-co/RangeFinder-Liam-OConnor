import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PhotoWork } from '../data/works'

interface LightboxProps {
  work: PhotoWork | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

const ACCENT_HEX: Record<PhotoWork['accent'], string> = {
  cyan: '#00C2FF',
  magenta: '#FF1F7A',
  yellow: '#FFE600',
  vermilion: '#FF3B1F',
}

export function Lightbox({ work, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!work) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [work, onClose, onPrev, onNext])

  if (!work) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A0A0A]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-white border border-[#0A0A0A] grid grid-cols-1 lg:grid-cols-12 max-h-[92vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Pop Accent Line */}
        <div
          className="col-span-full h-1.5"
          style={{ backgroundColor: ACCENT_HEX[work.accent] }}
        />

        {/* Image Stage */}
        <div className="lg:col-span-8 bg-[#111111] relative flex items-center justify-center p-4 sm:p-8 min-h-[320px] max-h-[58vh] lg:max-h-[84vh]">
          <img
            src={work.src}
            alt={work.title}
            className="max-h-full max-w-full object-contain"
          />

          <button
            type="button"
            onClick={onPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#FFE600] text-[#0A0A0A] border border-[#0A0A0A] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous work"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#FFE600] text-[#0A0A0A] border border-[#0A0A0A] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next work"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Archival Wall Placard */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-white">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E2DF]">
              <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#5C5C5C]">
                {work.catalogNo} · {work.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5">
              <span
                className="inline-block px-2 py-0.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] font-semibold text-[#0A0A0A] mb-3"
                style={{ backgroundColor: ACCENT_HEX[work.accent] }}
              >
                {work.categoryLabel}
              </span>
              <h2 className="font-[var(--font-display)] text-2xl font-bold uppercase tracking-[-0.02em] leading-tight">
                {work.title}
              </h2>
              <p className="font-[var(--font-mono)] text-xs text-[#5C5C5C] mt-1">
                {work.subtitle}
              </p>
            </div>

            <p className="mt-5 text-sm text-[#2A2A28] leading-relaxed">{work.story}</p>

            <dl className="mt-6 pt-5 border-t border-[#E2E2DF] space-y-2.5 font-[var(--font-mono)] text-[11px]">
              <div className="flex justify-between gap-3">
                <dt className="text-[#7A7A76] uppercase">Location</dt>
                <dd className="text-right text-[#0A0A0A]">{work.location}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#7A7A76] uppercase">Process</dt>
                <dd className="text-right text-[#0A0A0A]">{work.medium}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#7A7A76] uppercase">Published</dt>
                <dd className="text-right text-[#0A0A0A]">{work.publication}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-5 border-t border-[#0A0A0A] flex flex-col gap-2.5">
            {work.printId ? (
              <Link
                to={`/print-shop?edition=${work.printId}`}
                onClick={onClose}
                className="w-full py-3 px-4 bg-[#0A0A0A] text-white hover:bg-[#FFE600] hover:text-[#0A0A0A] font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-between transition-colors"
              >
                <span>Collect Archival Print</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/inquiries"
                onClick={onClose}
                className="w-full py-3 px-4 bg-[#0A0A0A] text-white hover:bg-[#00C2FF] hover:text-[#0A0A0A] font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-between transition-colors"
              >
                <span>License or Commission Similar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
