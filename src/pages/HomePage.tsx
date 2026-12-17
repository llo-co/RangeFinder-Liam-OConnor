import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react'
import { CREDENTIALS, PHOTO_WORKS } from '../data/works'
import type { PhotoWork, WorkCategory } from '../data/works'
import { Lightbox } from '../components/Lightbox'

const FILTERS: { id: 'all' | WorkCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: '35mm-film', label: '35mm Film' },
  { id: 'sports-caa', label: 'Sports & CAA' },
  { id: 'editorial', label: 'Editorial & Doc' },
  { id: 'stage', label: 'Stage & Theatre' },
]

const HERO_PLATES = [
  {
    id: 'self',
    label: 'Plate I · Self-Portrait (35mm)',
    src: '/photos/liam-self-portrait.jpg',
    caption: 'LIAM O’CONNOR · 35MM C-41 SELF-PORTRAIT, DIRTY LITTLE LIBRARY',
  },
  {
    id: 'irma',
    label: 'Plate II · Come at Me, Irma',
    src: '/photos/come-at-me-irma.jpg',
    caption: 'COME AT ME, IRMA · NSPA PHOTOJOURNALIST OF THE YEAR PORTFOLIO',
  },
  {
    id: 'oberon',
    label: 'Plate III · Oberon',
    src: '/photos/oberon-aisle.jpg',
    caption: 'OBERON · A MIDSUMMER NIGHT’S DREAM, FINAL DRESS',
  },
]

const ACCENT_BG: Record<PhotoWork['accent'], string> = {
  cyan: '#00C2FF',
  magenta: '#FF1F7A',
  yellow: '#FFE600',
  vermilion: '#FF3B1F',
}

export function HomePage() {
  const [filter, setFilter] = useState<'all' | WorkCategory>('all')
  const [heroPlateIdx, setHeroPlateIdx] = useState(0)
  const [quadMode, setQuadMode] = useState<'silkscreen' | 'original'>('silkscreen')
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null)

  const filteredWorks = useMemo(
    () => (filter === 'all' ? PHOTO_WORKS : PHOTO_WORKS.filter((w) => w.category === filter)),
    [filter],
  )

  const activeIndex = activeWorkId
    ? filteredWorks.findIndex((w) => w.id === activeWorkId)
    : -1
  const activeWork = activeIndex >= 0 ? filteredWorks[activeIndex] : null

  const heroPlate = HERO_PLATES[heroPlateIdx]

  return (
    <div>
      {/* HERO: Crisp Gallery Swiss Grid × Andy Warhol Silkscreen Study */}
      <section className="border-b border-[#0A0A0A] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Monumental Typography & Positioning */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 border border-[#0A0A0A] px-3 py-1 mb-6 bg-[#FAFAFA]">
                  <span className="w-2 h-2 bg-[#FF1F7A]" />
                  <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em]">
                    Archive &amp; Editions · @LOCO__
                  </span>
                </div>

                <h1 className="font-[var(--font-monument)] text-5xl sm:text-6xl xl:text-[74px] font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[#0A0A0A]">
                  Liam
                  <br />
                  O’Connor
                </h1>

                <div className="mt-6 flex flex-wrap gap-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em]">
                  <span className="px-2.5 py-1 bg-[#FFE600] text-[#0A0A0A] font-semibold">
                    35mm C-41 Film
                  </span>
                  <span className="px-2.5 py-1 border border-[#0A0A0A] bg-white">
                    Elon Sports &amp; CAA
                  </span>
                  <span className="px-2.5 py-1 border border-[#0A0A0A] bg-white">
                    Elon News Network
                  </span>
                  <span className="px-2.5 py-1 border border-[#0A0A0A] bg-white">
                    NSPA #2 National
                  </span>
                </div>

                <p className="mt-7 text-base sm:text-lg text-[#2E2E2C] leading-relaxed max-w-xl">
                  Documentary sharpness meets pop-color 35mm film. Exposed, hand-developed in C-41,
                  and scanned between analog instinct and digital precision—spanning CAA athletics,
                  editorial photojournalism, live stage, and limited archival prints.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to="/print-shop"
                    className="inline-flex items-center gap-2.5 bg-[#0A0A0A] text-white hover:bg-[#00C2FF] hover:text-[#0A0A0A] px-6 py-3.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>Collect Prints</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/inquiries"
                    className="inline-flex items-center gap-2.5 border border-[#0A0A0A] bg-white hover:bg-[#FFE600] px-6 py-3.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>Book a Commission</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Archival Spec Bar */}
              <div className="mt-12 pt-6 border-t border-[#E2E2DF] grid grid-cols-3 gap-4 font-[var(--font-mono)]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A7A76]">Analog</p>
                  <p className="text-sm sm:text-base font-semibold mt-0.5">80+ Rolls C-41</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A7A76]">
                    National Honor
                  </p>
                  <p className="text-sm sm:text-base font-semibold mt-0.5">NSPA 2nd Place</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A7A76]">
                    Press Desk
                  </p>
                  <p className="text-sm sm:text-base font-semibold mt-0.5">ENN · Elon · CAA</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Warhol Silkscreen Quadtych */}
            <div className="lg:col-span-6">
              <div className="border border-[#0A0A0A] bg-[#FAFAFA] p-3 sm:p-4 gallery-frame-shadow">
                {/* Top Registration Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E2E2DF]">
                  <div className="flex items-center gap-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#5C5C5C]">
                    <span className="reg-mark" />
                    <span>Factory Silkscreen Study</span>
                  </div>

                  <div className="inline-flex border border-[#0A0A0A] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuadMode('silkscreen')}
                      className={`px-2.5 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] flex items-center gap-1.5 cursor-pointer transition-colors ${
                        quadMode === 'silkscreen'
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-[#5C5C5C] hover:text-[#0A0A0A]'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      4-Plate Pop
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuadMode('original')}
                      className={`px-2.5 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] flex items-center gap-1.5 cursor-pointer transition-colors ${
                        quadMode === 'original'
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-[#5C5C5C] hover:text-[#0A0A0A]'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      Original
                    </button>
                  </div>
                </div>

                {/* Quadtych or Single Original Frame */}
                {quadMode === 'silkscreen' ? (
                  <div className="grid grid-cols-2 gap-1.5 bg-[#0A0A0A] p-1.5">
                    {(['cyan', 'magenta', 'yellow', 'vermilion'] as const).map((color, idx) => (
                      <div
                        key={color}
                        className={`warhol-plate warhol-plate-${color} aspect-[4/3] bg-white`}
                      >
                        <img
                          src={heroPlate.src}
                          alt={`${heroPlate.label} — ${color} silkscreen plate`}
                          className="w-full h-full object-cover object-center"
                        />
                        <span className="absolute bottom-1.5 left-1.5 z-10 bg-white/90 px-1.5 py-0.5 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.12em] text-[#0A0A0A]">
                          0{idx + 1}/{color.slice(0, 3)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#0A0A0A] p-1.5">
                    <div className="aspect-[4/3] overflow-hidden bg-[#111111]">
                      <img
                        src={heroPlate.src}
                        alt={heroPlate.label}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                )}

                {/* Plate Switcher + Caption */}
                <div className="mt-3 pt-3 border-t border-[#E2E2DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[#5C5C5C]">
                    {heroPlate.caption}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {HERO_PLATES.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setHeroPlateIdx(i)}
                        className={`px-2 py-1 font-[var(--font-mono)] text-[10px] uppercase border transition-colors cursor-pointer ${
                          heroPlateIdx === i
                            ? 'border-[#0A0A0A] bg-[#FFE600] text-[#0A0A0A] font-semibold'
                            : 'border-[#D4D4D0] bg-white text-[#5C5C5C] hover:border-[#0A0A0A]'
                        }`}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#7A7A76] text-right">
                Hover any silkscreen plate to inspect unretouched original film / print
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORKS EXHIBITION */}
      <section id="works" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#0A0A0A]">
          <div>
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-2">
              Section 01 / Curated Exhibition
            </p>
            <h2 className="font-[var(--font-monument)] text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.03em]">
              Selected Works
            </h2>
          </div>

          {/* Crisp Category Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count =
                f.id === 'all'
                  ? PHOTO_WORKS.length
                  : PHOTO_WORKS.filter((w) => w.category === f.id).length
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white font-semibold'
                      : 'border-[#D4D4D0] bg-white text-[#4A4A46] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {f.label} <span className="opacity-65">({count})</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Crisp Museum Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              onClick={() => setActiveWorkId(work.id)}
              className="group cursor-pointer flex flex-col"
            >
              {/* Framed Artwork */}
              <div className="relative bg-white border border-[#0A0A0A] p-2.5 transition-transform duration-300 group-hover:-translate-y-1 gallery-frame-shadow">
                <div className="relative overflow-hidden bg-[#121212] aspect-[4/3]">
                  <img
                    src={work.src}
                    alt={work.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle Warhol Color Registration Strip on Hover */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                    style={{ backgroundColor: ACCENT_BG[work.accent] }}
                  />
                </div>
              </div>

              {/* Gallery Wall Placard */}
              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#7A7A76]">
                    <span>{work.catalogNo}</span>
                    <span>·</span>
                    <span>{work.categoryLabel}</span>
                  </div>
                  <h3 className="font-[var(--font-display)] text-lg font-bold uppercase tracking-[-0.01em] mt-1 group-hover:underline underline-offset-4">
                    {work.title}
                  </h3>
                  <p className="text-xs text-[#5C5C5C] mt-0.5">{work.publication}</p>
                </div>
                <span className="font-[var(--font-mono)] text-[11px] text-[#5C5C5C] shrink-0 pt-0.5">
                  {work.year}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ARTIST STATEMENT & HONORS LEDGER */}
      <section className="border-t border-b border-[#0A0A0A] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Artist Statement */}
            <div className="lg:col-span-5">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-3">
                Section 02 / Artist Statement
              </p>
              <h2 className="font-[var(--font-monument)] text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.03em] leading-[1.02]">
                Between Analog
                <br />
                &amp; Digital
              </h2>

              <blockquote className="mt-6 pl-4 border-l-4 border-[#FF1F7A] text-base sm:text-lg font-medium text-[#0A0A0A] leading-relaxed">
                “My art sits between analog and digital and fails to meet the highest of each
                standard—but meets my human standard in the digital day.”
              </blockquote>

              <p className="mt-5 text-sm text-[#4A4A46] leading-relaxed">
                Starting as a high-school photojournalist ranked #2 nationally by the NSPA, through
                four years covering Elon News Network, Elon Athletics, and the Colonial Athletic
                Association, and into shooting and hand-processing over 80 rolls of 35mm C-41 film,
                the work stays anchored to one conviction: light defines the narrative, and a
                single frame should provoke a visceral reaction.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <a
                  href="https://instagram.com/loco__"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.12em] font-semibold border-b-2 border-[#0A0A0A] pb-0.5 hover:border-[#00C2FF] transition-colors"
                >
                  Follow @loco__ <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://studentpress.org/nspa/wp-content/uploads/sites/2/2018/10/8G_OConnor_TrinityPrep_1.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#5C5C5C] hover:text-[#0A0A0A] transition-colors"
                >
                  Read NSPA Portfolio PDF <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Exhibitions, Publications & Honors Ledger */}
            <div className="lg:col-span-7">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-4">
                Published Work, Honors &amp; Press Credentials
              </p>
              <div className="border-t border-[#0A0A0A]">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.title}
                    className="py-5 border-b border-[#E2E2DF] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <span className="sm:col-span-2 font-[var(--font-mono)] text-xs text-[#7A7A76]">
                      {cred.year}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-[var(--font-display)] text-base font-bold uppercase tracking-[-0.01em]">
                        {cred.title}
                      </h3>
                      <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#0A0A0A] mt-0.5">
                        {cred.role}
                      </p>
                      <p className="text-xs text-[#5C5C5C] mt-1">{cred.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUBPAGE GATEWAYS: PRINT SHOP & WORK INQUIRIES */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/print-shop"
            className="group border border-[#0A0A0A] bg-white p-8 sm:p-10 flex flex-col justify-between min-h-[260px] hover:bg-[#0A0A0A] hover:text-white transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-[#FFE600] text-[#0A0A0A] font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] font-semibold">
                Subpage 02 · Editions
              </span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div className="mt-10">
              <h3 className="font-[var(--font-monument)] text-3xl font-extrabold uppercase tracking-[-0.03em]">
                Print Shop
              </h3>
              <p className="mt-2 text-sm text-[#5C5C5C] group-hover:text-[#D4D4D0] max-w-md">
                Signed limited archival pigment prints, custom museum framing, and the first
                edition of the “Introducing Me” 35mm zine.
              </p>
            </div>
          </Link>

          <Link
            to="/inquiries"
            className="group border border-[#0A0A0A] bg-white p-8 sm:p-10 flex flex-col justify-between min-h-[260px] hover:bg-[#0A0A0A] hover:text-white transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-[#00C2FF] text-[#0A0A0A] font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] font-semibold">
                Subpage 03 · Commissions
              </span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div className="mt-10">
              <h3 className="font-[var(--font-monument)] text-3xl font-extrabold uppercase tracking-[-0.03em]">
                Work Inquiries
              </h3>
              <p className="mt-2 text-sm text-[#5C5C5C] group-hover:text-[#D4D4D0] max-w-md">
                Book editorial assignments, CAA / NCAA athletics coverage, 35mm analog brand
                campaigns, hospitality shoots, or stage photography.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        work={activeWork}
        onClose={() => setActiveWorkId(null)}
        onPrev={() => {
          if (activeIndex < 0) return
          const prevIdx = (activeIndex - 1 + filteredWorks.length) % filteredWorks.length
          setActiveWorkId(filteredWorks[prevIdx].id)
        }}
        onNext={() => {
          if (activeIndex < 0) return
          const nextIdx = (activeIndex + 1) % filteredWorks.length
          setActiveWorkId(filteredWorks[nextIdx].id)
        }}
      />
    </div>
  )
}
