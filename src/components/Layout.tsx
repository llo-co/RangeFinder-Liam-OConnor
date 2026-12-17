import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { CartDrawer } from './CartDrawer'

const NAV_ITEMS = [
  { to: '/', label: 'Exhibition', code: '01' },
  { to: '/print-shop', label: 'Print Shop', code: '02' },
  { to: '/inquiries', label: 'Work Inquiries', code: '03' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const { itemCount, setIsOpen } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0A0A0A]">
      {/* Warhol Silkscreen Color-Registration Top Hairline */}
      <div className="h-[4px] w-full grid grid-cols-4">
        <div className="bg-[#00C2FF]" />
        <div className="bg-[#FF1F7A]" />
        <div className="bg-[#FFE600]" />
        <div className="bg-[#FF3B1F]" />
      </div>

      {/* Crisp Gallery Header */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Artist Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-baseline gap-3"
          >
            <span className="font-[var(--font-monument)] text-lg sm:text-xl font-extrabold tracking-[-0.03em] uppercase">
              Liam O’Connor
            </span>
            <span className="hidden sm:inline-block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#5C5C5C] group-hover:text-[#0A0A0A] transition-colors">
              / @LOCO__
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group relative py-1 flex items-center gap-2 font-[var(--font-mono)] text-xs uppercase tracking-[0.12em] transition-colors"
                >
                  <span className="text-[10px] text-[#7A7A76]">{item.code}</span>
                  <span
                    className={
                      active
                        ? 'text-[#0A0A0A] font-semibold'
                        : 'text-[#4A4A46] group-hover:text-[#0A0A0A]'
                    }
                  >
                    {item.label}
                  </span>
                  {active && (
                    <span className="absolute -bottom-[25px] left-0 right-0 h-[3px] bg-[#0A0A0A]" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/loco__"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:inline-flex items-center gap-1 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#5C5C5C] hover:text-[#0A0A0A] transition-colors"
            >
              IG @loco__
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2 border border-[#0A0A0A] bg-white hover:bg-[#0A0A0A] hover:text-white px-3.5 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
              aria-label="Open print bag"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bag</span>
              <span
                className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-semibold ${
                  itemCount > 0 ? 'bg-[#FFE600] text-[#0A0A0A]' : 'bg-[#EFEFEC] text-[#0A0A0A]'
                }`}
              >
                {itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 border border-[#0A0A0A] bg-white cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#0A0A0A] bg-white px-5 py-4 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-2 border-b border-[#E2E2DF] font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] ${
                    active ? 'font-semibold text-[#0A0A0A]' : 'text-[#5C5C5C]'
                  }`}
                >
                  <span>
                    {item.code} — {item.label}
                  </span>
                  {active && <span className="w-2 h-2 bg-[#FF1F7A]" />}
                </Link>
              )
            })}
            <a
              href="https://instagram.com/loco__"
              target="_blank"
              rel="noreferrer"
              className="pt-1 inline-flex items-center gap-1 font-[var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#5C5C5C]"
            >
              Instagram @loco__ <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Museum Colophon Footer */}
      <footer className="border-t border-[#0A0A0A] bg-white mt-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E2E2DF]">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 bg-[#00C2FF]" />
                <span className="w-2.5 h-2.5 bg-[#FF1F7A]" />
                <span className="w-2.5 h-2.5 bg-[#FFE600]" />
                <span className="w-2.5 h-2.5 bg-[#FF3B1F]" />
              </div>
              <p className="font-[var(--font-monument)] text-2xl font-extrabold uppercase tracking-[-0.03em] mb-3">
                Liam O’Connor
              </p>
              <p className="text-sm text-[#5C5C5C] max-w-sm leading-relaxed">
                35mm C-41 analog photographer, former Elon News Network &amp; CAA sports
                photographer, and NSPA National Photojournalist of the Year honoree.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#7A7A76] mb-4">
                Directory
              </p>
              <ul className="space-y-2.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.1em]">
                <li>
                  <Link to="/" className="hover:underline underline-offset-4">
                    01 / Exhibition &amp; Archive
                  </Link>
                </li>
                <li>
                  <Link to="/print-shop" className="hover:underline underline-offset-4">
                    02 / Archival Print Shop
                  </Link>
                </li>
                <li>
                  <Link to="/inquiries" className="hover:underline underline-offset-4">
                    03 / Work Inquiries
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#7A7A76] mb-4">
                Published &amp; Press
              </p>
              <ul className="space-y-2 text-sm text-[#3A3A38]">
                <li>
                  <a
                    href="https://instagram.com/loco__"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    Instagram — @loco__ <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://library.dirtylittlezine.com/zines/introducing-me"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    Dirty Little Library — Introducing Me Zine{' '}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://studentpress.org/nspa/wp-content/uploads/sites/2/2018/10/8G_OConnor_TrinityPrep_1.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    NSPA Photojournalist of the Year Portfolio (PDF){' '}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li className="text-[#5C5C5C]">
                  Elon News Network · Elon Phoenix Athletics · CAA
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#7A7A76]">
            <span>© {new Date().getFullYear()} Liam O’Connor Studio · All Rights Reserved</span>
            <span>Exposed, Processed &amp; Scanned by Hand · Napa / Orlando / Worldwide</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  )
}
