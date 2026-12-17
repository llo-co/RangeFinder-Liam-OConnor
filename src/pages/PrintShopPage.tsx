import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Frame, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { FRAME_SURCHARGE, PRINT_EDITIONS } from '../data/works'
import type { FrameOption, PrintEdition } from '../data/works'
import { useCart } from '../context/CartContext'

const EDITION_FILTERS: { id: 'all' | PrintEdition['type']; label: string }[] = [
  { id: 'all', label: 'All Editions' },
  { id: 'limited', label: 'Limited Signed' },
  { id: 'open', label: 'Open Editions' },
  { id: 'zine', label: 'Zines & Objects' },
]

const ACCENT_HEX: Record<PrintEdition['accent'], string> = {
  cyan: '#00C2FF',
  magenta: '#FF1F7A',
  yellow: '#FFE600',
  vermilion: '#FF3B1F',
}

function PrintCard({
  edition,
  highlighted,
}: {
  edition: PrintEdition
  highlighted: boolean
}) {
  const { addItem } = useCart()
  const [sizeIdx, setSizeIdx] = useState(0)
  const [frame, setFrame] = useState<FrameOption>(
    edition.type === 'zine' ? 'unframed' : 'black-gallery',
  )
  const [justAdded, setJustAdded] = useState(false)

  const selectedSize = edition.sizes[sizeIdx]
  const frameAdd = edition.type === 'zine' ? 0 : FRAME_SURCHARGE[frame].add
  const totalPrice = selectedSize.price + frameAdd

  const handleAdd = () => {
    addItem(edition, selectedSize, edition.type === 'zine' ? 'unframed' : frame)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <article
      id={edition.id}
      className={`border bg-white flex flex-col justify-between transition-all ${
        highlighted ? 'border-2 border-[#FF1F7A] ring-4 ring-[#FF1F7A]/15' : 'border-[#0A0A0A]'
      }`}
    >
      <div>
        {/* Museum Framing Stage */}
        <div className="relative bg-[#EFEFEC] p-6 sm:p-8 flex items-center justify-center aspect-[4/3] border-b border-[#0A0A0A]">
          {/* Catalog & Edition Stamp */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
            <span className="bg-white border border-[#0A0A0A] px-2 py-0.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em]">
              {edition.catalogNo}
            </span>
            <span
              className="px-2 py-0.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] font-semibold text-[#0A0A0A]"
              style={{ backgroundColor: ACCENT_HEX[edition.accent] }}
            >
              {edition.typeLabel}
            </span>
          </div>

          {/* Live Framed / Unframed Preview */}
          <div
            className={`transition-all duration-300 max-h-full max-w-full ${
              edition.type === 'zine' || frame === 'unframed'
                ? 'bg-white p-2.5 shadow-md border border-[#D4D4D0]'
                : frame === 'black-gallery'
                  ? 'bg-[#141414] p-2.5 shadow-xl'
                  : 'bg-[#CFA676] p-2.5 shadow-xl border border-[#B08655]'
            }`}
          >
            <div
              className={
                edition.type !== 'zine' && frame !== 'unframed'
                  ? 'bg-[#FAF9F6] p-3 sm:p-4 shadow-inner'
                  : ''
              }
            >
              <img
                src={edition.src}
                alt={edition.title}
                className="max-h-[210px] sm:max-h-[235px] w-auto object-contain block"
              />
            </div>
          </div>
        </div>

        {/* Print Details */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-[var(--font-display)] text-xl font-bold uppercase tracking-[-0.01em]">
                {edition.title}
              </h3>
              <p className="font-[var(--font-mono)] text-[11px] text-[#5C5C5C] mt-0.5">
                {edition.subtitle}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-[var(--font-mono)] text-xl font-semibold">${totalPrice}</p>
              <p className="font-[var(--font-mono)] text-[10px] uppercase text-[#7A7A76]">USD</p>
            </div>
          </div>

          <p className="mt-3 text-xs text-[#4A4A46] leading-relaxed">{edition.description}</p>

          <div className="mt-4 pt-3.5 border-t border-[#E2E2DF] space-y-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[#5C5C5C]">
            <p className="text-[#0A0A0A] font-medium">
              {edition.editionText}
              {edition.totalEdition ? ` · ${edition.remaining} LEFT` : ''}
            </p>
            <p>{edition.paperSpec}</p>
          </div>

          {/* Size Selector */}
          <div className="mt-5">
            <label className="block font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#7A7A76] mb-2">
              {edition.type === 'zine' ? 'Edition Format' : 'Print Dimensions'}
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {edition.sizes.map((sz, idx) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setSizeIdx(idx)}
                  className={`py-2 px-2 border font-[var(--font-mono)] text-[11px] transition-colors cursor-pointer ${
                    sizeIdx === idx
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white font-semibold'
                      : 'border-[#D4D4D0] bg-[#FAFAFA] text-[#3A3A38] hover:border-[#0A0A0A]'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          {/* Frame Selector (for Prints) */}
          {edition.type !== 'zine' && (
            <div className="mt-4">
              <label className="block font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#7A7A76] mb-2">
                Framing
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['unframed', 'black-gallery', 'natural-maple'] as FrameOption[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFrame(opt)}
                    className={`py-2 px-2 border font-[var(--font-mono)] text-[10px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                      frame === opt
                        ? 'border-[#0A0A0A] bg-[#FFE600] text-[#0A0A0A] font-semibold'
                        : 'border-[#D4D4D0] bg-white text-[#4A4A46] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {opt === 'unframed'
                      ? 'Unframed'
                      : opt === 'black-gallery'
                        ? 'Black +$120'
                        : 'Maple +$135'}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add to Bag Button */}
      <div className="px-6 pb-6">
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-3.5 px-4 font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            justAdded
              ? 'bg-[#00C2FF] text-[#0A0A0A]'
              : 'bg-[#0A0A0A] text-white hover:bg-[#FF1F7A]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4" /> Added to Collector Bag
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" /> Add to Bag — ${totalPrice}
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export function PrintShopPage() {
  const [searchParams] = useSearchParams()
  const highlightedId = searchParams.get('edition')
  const [typeFilter, setTypeFilter] = useState<'all' | PrintEdition['type']>('all')

  useEffect(() => {
    if (!highlightedId) return
    const el = document.getElementById(highlightedId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [highlightedId])

  const visibleEditions = useMemo(
    () =>
      typeFilter === 'all'
        ? PRINT_EDITIONS
        : PRINT_EDITIONS.filter((e) => e.type === typeFilter),
    [typeFilter],
  )

  return (
    <div>
      {/* Page Masthead */}
      <section className="border-b border-[#0A0A0A] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 border border-[#0A0A0A] px-3 py-1 mb-5 bg-[#FFE600]">
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] font-semibold">
                  Subpage 02 · Archival Editions
                </span>
              </div>
              <h1 className="font-[var(--font-monument)] text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.96]">
                Print Shop
              </h1>
              <p className="mt-4 text-base text-[#4A4A46] max-w-2xl leading-relaxed">
                Museum-grade archival pigment prints from 35mm C-41 negatives and published
                editorial series. Every limited edition is hand-numbered, signed in graphite, and
                accompanied by a Certificate of Authenticity.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              {EDITION_FILTERS.map((f) => {
                const active = typeFilter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setTypeFilter(f.id)}
                    className={`px-3.5 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white font-semibold'
                        : 'border-[#D4D4D0] bg-white text-[#4A4A46] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Archival Guarantee Bar */}
          <div className="mt-10 pt-6 border-t border-[#E2E2DF] grid grid-cols-1 sm:grid-cols-3 gap-4 font-[var(--font-mono)] text-[11px]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#0A0A0A] shrink-0" />
              <span>Hahnemühle &amp; Canson 100% Cotton Rag · 100+ Yr Archival</span>
            </div>
            <div className="flex items-center gap-3">
              <Frame className="w-4 h-4 text-[#0A0A0A] shrink-0" />
              <span>Optional Custom Hardwood Gallery Framing + UV Glazing</span>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-[#0A0A0A] shrink-0" />
              <span>Complimentary Worldwide Archival Shipping Over $250</span>
            </div>
          </div>
        </div>
      </section>

      {/* Editions Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleEditions.map((edition) => (
            <PrintCard
              key={edition.id}
              edition={edition}
              highlighted={highlightedId === edition.id}
            />
          ))}
        </div>

        {/* Bespoke / Custom Scale Print Callout */}
        <div className="mt-16 border border-[#0A0A0A] bg-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-2">
              Custom Installations &amp; Hospitality
            </p>
            <h2 className="font-[var(--font-display)] text-2xl font-bold uppercase tracking-[-0.02em]">
              Looking for an Oversized Wall Edition or Custom C-41 Series?
            </h2>
            <p className="mt-2 text-sm text-[#4A4A46] leading-relaxed">
              Bespoke 36×48&quot; exhibition prints, diptychs, Warhol-style silkscreen commission
              suites, and multi-piece hospitality/winery curation are available directly through
              the studio.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/inquiries"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-[#0A0A0A] text-white hover:bg-[#00C2FF] hover:text-[#0A0A0A] font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
            >
              Request Custom Edition
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
