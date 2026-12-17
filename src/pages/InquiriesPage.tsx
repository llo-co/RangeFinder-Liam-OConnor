import React, { useState } from 'react'
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MapPin, Send } from 'lucide-react'
import { DISCIPLINES } from '../data/works'

const INQUIRY_TYPES = [
  'Editorial / Press',
  'Sports & Athletics (CAA / NCAA)',
  '35mm Film / Commercial',
  'Stage & Live Event',
  'Portraits / Hospitality',
  'Licensing / Exhibition',
]

const FORMAT_OPTIONS = ['35mm C-41 Film', 'Digital', 'Hybrid (Film + Digital)']

const BUDGET_TIERS = [
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000+',
  'Editorial Day Rate',
]

const ACCENT_HEX = {
  cyan: '#00C2FF',
  magenta: '#FF1F7A',
  yellow: '#FFE600',
  vermilion: '#FF3B1F',
}

const FAQS = [
  {
    q: 'How fast is turnaround for editorial and sports coverage?',
    a: 'Live game-day or breaking editorial selects can be delivered at halftime or within 2 hours of the final whistle. Full curated galleries ship within 48 hours for digital and 5–7 days for hand-developed 35mm C-41 film.',
  },
  {
    q: 'Do you shoot and process 35mm film in-house?',
    a: 'Yes. All 35mm color negative (C-41) rolls are exposed, hand-developed, and high-resolution scanned directly by Liam, giving commercial and editorial clients authentic analog texture with tight creative control.',
  },
  {
    q: 'Where are you based and do you travel for assignments?',
    a: 'Regularly working across Northern California (Napa Valley / Bay Area), Central Florida (Orlando / Winter Park), and the East Coast (North Carolina / NYC). Available for national and international travel.',
  },
]

export function InquiriesPage() {
  const [selectedType, setSelectedType] = useState(INQUIRY_TYPES[0])
  const [format, setFormat] = useState(FORMAT_OPTIONS[2])
  const [budget, setBudget] = useState(BUDGET_TIERS[1])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [location, setLocation] = useState('')
  const [brief, setBrief] = useState('')
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('liamgoconnor@proton.me')
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ref = `LOCO-INQ-${Math.floor(100000 + Math.random() * 900000)}`
    setSubmittedRef(ref)
  }

  return (
    <div>
      {/* Page Masthead */}
      <section className="border-b border-[#0A0A0A] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 border border-[#0A0A0A] px-3 py-1 mb-5 bg-[#00C2FF]">
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] font-semibold">
                  Subpage 03 · Commissions &amp; Booking
                </span>
              </div>
              <h1 className="font-[var(--font-monument)] text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.96]">
                Work Inquiries
              </h1>
              <p className="mt-4 text-base text-[#4A4A46] max-w-2xl leading-relaxed">
                Available for editorial assignments, CAA &amp; NCAA athletics coverage, 35mm analog
                commercial productions, wine &amp; hospitality storytelling, and theatrical stage
                documentation.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <div className="inline-flex items-center gap-2 border border-[#0A0A0A] px-3.5 py-2 bg-[#FAFAFA] font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em]">
                <span className="w-2 h-2 rounded-full bg-[#00C2FF] animate-pulse" />
                <span>Booking 2026–27 Assignments</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Scope Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-18 border-b border-[#0A0A0A]">
        <div className="mb-8">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-1.5">
            Capabilities &amp; Starting Scopes
          </p>
          <h2 className="font-[var(--font-monument)] text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.03em]">
            Commission Disciplines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {DISCIPLINES.map((d) => (
            <div
              key={d.num}
              className="border border-[#0A0A0A] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="px-2 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold text-[#0A0A0A]"
                    style={{ backgroundColor: ACCENT_HEX[d.accent] }}
                  >
                    {d.num}
                  </span>
                  <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[#5C5C5C]">
                    {d.rate}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-bold uppercase tracking-[-0.01em] leading-snug">
                  {d.title}
                </h3>
                <p className="mt-2.5 text-xs text-[#4A4A46] leading-relaxed">{d.summary}</p>
              </div>

              <ul className="mt-6 pt-4 border-t border-[#E2E2DF] space-y-1.5 font-[var(--font-mono)] text-[10px] text-[#3A3A38]">
                {d.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#0A0A0A] font-bold">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Main Booking Form + Direct Studio Sidebar */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Interactive Project Brief Form */}
          <div className="lg:col-span-8">
            <div className="border border-[#0A0A0A] bg-white p-6 sm:p-10">
              {submittedRef ? (
                <div className="py-10 text-center max-w-lg mx-auto">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-[#FFE600] border border-[#0A0A0A] mb-6">
                    <CheckCircle2 className="w-7 h-7 text-[#0A0A0A]" />
                  </div>
                  <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#5C5C5C] mb-2">
                    Inquiry Reference · {submittedRef}
                  </p>
                  <h2 className="font-[var(--font-monument)] text-3xl font-extrabold uppercase tracking-[-0.03em] mb-3">
                    Brief Received
                  </h2>
                  <p className="text-sm text-[#4A4A46] leading-relaxed mb-6">
                    Thanks, {name}. Your <strong>{selectedType}</strong> inquiry ({format}) has
                    been logged. Liam will respond to <strong>{email}</strong> within 24–48 hours
                    with availability, treatment notes, and a tailored estimate.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null)
                      setName('')
                      setEmail('')
                      setOrg('')
                      setLocation('')
                      setBrief('')
                    }}
                    className="px-6 py-3 bg-[#0A0A0A] text-white hover:bg-[#00C2FF] hover:text-[#0A0A0A] font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div className="pb-5 border-b border-[#E2E2DF]">
                    <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-1">
                      Project Brief
                    </p>
                    <h2 className="font-[var(--font-display)] text-2xl font-bold uppercase tracking-[-0.02em]">
                      Start a Commission or Assignment
                    </h2>
                  </div>

                  {/* Inquiry Type Selector */}
                  <div>
                    <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] mb-2.5">
                      01 / Assignment Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          className={`px-3.5 py-2 border font-[var(--font-mono)] text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                            selectedType === type
                              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white font-semibold'
                              : 'border-[#D4D4D0] bg-[#FAFAFA] text-[#3A3A38] hover:border-[#0A0A0A]'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Capture Format & Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] mb-2.5">
                        02 / Preferred Medium
                      </label>
                      <div className="flex flex-col gap-1.5">
                        {FORMAT_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setFormat(opt)}
                            className={`text-left px-3.5 py-2.5 border font-[var(--font-mono)] text-xs transition-colors cursor-pointer ${
                              format === opt
                                ? 'border-[#0A0A0A] bg-[#FFE600] text-[#0A0A0A] font-semibold'
                                : 'border-[#D4D4D0] bg-white text-[#4A4A46] hover:border-[#0A0A0A]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] mb-2.5">
                        03 / Estimated Budget
                      </label>
                      <div className="flex flex-col gap-1.5">
                        {BUDGET_TIERS.map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setBudget(tier)}
                            className={`text-left px-3.5 py-2 border font-[var(--font-mono)] text-xs transition-colors cursor-pointer ${
                              budget === tier
                                ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white font-semibold'
                                : 'border-[#D4D4D0] bg-white text-[#4A4A46] hover:border-[#0A0A0A]'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Contact & Logistics Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Ellis"
                        className="w-full border border-[#0A0A0A] px-3.5 py-2.5 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@publication.com"
                        className="w-full border border-[#0A0A0A] px-3.5 py-2.5 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                        Publication / Brand / Team
                      </label>
                      <input
                        type="text"
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        placeholder="e.g. CAA Sports, Napa Winery, Magazine"
                        className="w-full border border-[#0A0A0A] px-3.5 py-2.5 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                        Location &amp; Target Dates
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Napa, CA · Oct 14–16"
                        className="w-full border border-[#0A0A0A] px-3.5 py-2.5 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                      Project Brief, Deliverables &amp; Usage *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Tell Liam about the story, subjects, creative direction, licensing scope, or deadline..."
                      className="w-full border border-[#0A0A0A] px-3.5 py-3 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0A0A0A] text-white hover:bg-[#FF1F7A] font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Work Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Studio Contact & FAQ Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#0A0A0A] bg-white p-6">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-4">
                Direct Studio Desk
              </p>

              <div className="space-y-4">
                <div>
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#7A7A76] mb-1">
                    Email
                  </p>
                  <div className="flex items-center justify-between gap-2 border border-[#E2E2DF] px-3 py-2 bg-[#FAFAFA]">
                    <a
                      href="mailto:liamgoconnor@proton.me"
                      className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs hover:underline truncate"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      liamgoconnor@proton.me
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="p-1 text-[#5C5C5C] hover:text-[#0A0A0A] cursor-pointer"
                      aria-label="Copy email address"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#7A7A76] mb-1">
                    Instagram
                  </p>
                  <a
                    href="https://instagram.com/loco__"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-[#0A0A0A] px-3.5 py-2.5 bg-white hover:bg-[#FFE600] font-[var(--font-mono)] text-xs uppercase tracking-[0.1em] font-semibold transition-colors"
                  >
                    <span>@loco__</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="pt-2 flex items-start gap-2.5 text-xs text-[#4A4A46]">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#0A0A0A]" />
                  <span>
                    Napa Valley, CA &amp; Orlando, FL — available nationwide for editorial, CAA /
                    NCAA athletics, and commercial travel.
                  </span>
                </div>
              </div>
            </div>

            {/* Studio FAQ */}
            <div className="border border-[#0A0A0A] bg-white p-6">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-4">
                Booking Notes &amp; FAQ
              </p>
              <div className="space-y-5">
                {FAQS.map((item) => (
                  <div key={item.q} className="pb-4 border-b border-[#E2E2DF] last:border-b-0 last:pb-0">
                    <h3 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-[-0.01em] mb-1.5">
                      {item.q}
                    </h3>
                    <p className="text-xs text-[#4A4A46] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
