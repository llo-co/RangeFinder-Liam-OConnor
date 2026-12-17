import React, { useState } from 'react'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { FRAME_SURCHARGE } from '../data/works'

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, clearCart, subtotal } = useCart()
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag')
  const [collectorName, setCollectorName] = useState('')
  const [collectorEmail, setCollectorEmail] = useState('')
  const [shippingCity, setShippingCity] = useState('')
  const [orderRef, setOrderRef] = useState('')

  if (!isOpen) return null

  const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 18
  const total = subtotal + shipping

  const handleClose = () => {
    setIsOpen(false)
    if (step === 'confirmed') {
      setStep('bag')
    }
  }

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault()
    const code = `LOCO-ED-${Math.floor(100000 + Math.random() * 900000)}`
    setOrderRef(code)
    clearCart()
    setStep('confirmed')
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A0A0A]/45 backdrop-blur-[2px]"
        onClick={handleClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white border-l border-[#0A0A0A] h-full flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#0A0A0A] flex items-center justify-between">
          <div>
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#7A7A76]">
              Editions &amp; Prints
            </p>
            <h2 className="font-[var(--font-display)] text-lg font-bold uppercase tracking-[-0.01em]">
              {step === 'bag' && 'Collector Bag'}
              {step === 'checkout' && 'Reserve Order'}
              {step === 'confirmed' && 'Edition Reserved'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' ? (
            <div className="py-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FFE600] border border-[#0A0A0A] mb-5">
                <CheckCircle2 className="w-6 h-6 text-[#0A0A0A]" />
              </div>
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#5C5C5C] mb-2">
                Reference {orderRef}
              </p>
              <h3 className="font-[var(--font-display)] text-2xl font-bold uppercase mb-3">
                Print Reservation Received
              </h3>
              <p className="text-sm text-[#5C5C5C] leading-relaxed mb-6">
                Thank you, {collectorName || 'Collector'}. Your edition reservation has been logged
                for {collectorEmail}. Liam’s studio will follow up within 24 hours with a direct
                invoice, edition number assignment, and archival shipping confirmation.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 bg-[#0A0A0A] text-white font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] hover:bg-[#FF1F7A] transition-colors cursor-pointer"
              >
                Return to Gallery
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="reserve-form" onSubmit={handleReserve} className="space-y-4">
              <p className="text-sm text-[#5C5C5C] leading-relaxed">
                Signed limited editions are numbered in order of receipt and printed on archival
                Hahnemühle / Canson cotton rag. Enter your details to reserve your print(s).
              </p>

              <div>
                <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={collectorName}
                  onChange={(e) => setCollectorName(e.target.value)}
                  placeholder="Alex Rivera"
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
                  value={collectorEmail}
                  onChange={(e) => setCollectorEmail(e.target.value)}
                  placeholder="collector@domain.com"
                  className="w-full border border-[#0A0A0A] px-3.5 py-2.5 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] mb-1.5">
                  Shipping City &amp; State / Country *
                </label>
                <input
                  type="text"
                  required
                  value={shippingCity}
                  onChange={(e) => setShippingCity(e.target.value)}
                  placeholder="New York, NY"
                  className="w-full border border-[#0A0A0A] px-3.5 py-2.5 text-sm bg-[#FAFAFA] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-[#E2E2DF] space-y-1.5 font-[var(--font-mono)] text-xs">
                <div className="flex justify-between text-[#5C5C5C]">
                  <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-[#5C5C5C]">
                  <span>Archival Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#0A0A0A] text-sm pt-2 border-t border-[#0A0A0A]">
                  <span>Total</span>
                  <span>${total} USD</span>
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#9A9A96] mb-4" />
              <p className="font-[var(--font-display)] text-base font-semibold uppercase mb-1">
                Your collector bag is empty
              </p>
              <p className="text-sm text-[#5C5C5C] max-w-xs">
                Explore signed limited editions, museum-framed prints, and the “Introducing Me”
                35mm zine.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 pb-5 border-b border-[#E2E2DF] last:border-b-0"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-20 h-24 object-cover border border-[#0A0A0A] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#7A7A76]">
                          {item.catalogNo}
                        </p>
                        <h3 className="font-[var(--font-display)] text-sm font-bold uppercase truncate">
                          {item.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-[#7A7A76] hover:text-[#FF3B1F] p-1 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-[var(--font-mono)] text-[11px] text-[#5C5C5C] mt-1">
                      {item.size.label} · {FRAME_SURCHARGE[item.frame].label}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#0A0A0A]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="p-1.5 hover:bg-[#EFEFEC] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 font-[var(--font-mono)] text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="p-1.5 hover:bg-[#EFEFEC] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-[var(--font-mono)] text-sm font-semibold">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#0A0A0A] bg-[#FAFAFA] space-y-3">
            <div className="space-y-1 font-[var(--font-mono)] text-xs">
              <div className="flex justify-between text-[#5C5C5C]">
                <span>Subtotal</span>
                <span>${subtotal} USD</span>
              </div>
              <div className="flex justify-between text-[#5C5C5C]">
                <span>Archival Shipping {subtotal >= 250 && '(Over $250)'}</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping} USD`}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 bg-[#0A0A0A] text-white font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] hover:bg-[#00C2FF] hover:text-[#0A0A0A] transition-colors font-semibold cursor-pointer"
            >
              Proceed to Edition Reservation · ${total}
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-6 py-5 border-t border-[#0A0A0A] bg-[#FAFAFA] flex gap-3">
            <button
              type="button"
              onClick={() => setStep('bag')}
              className="px-4 py-3 border border-[#0A0A0A] bg-white font-[var(--font-mono)] text-xs uppercase tracking-[0.12em] cursor-pointer"
            >
              Back
            </button>
            <button
              type="submit"
              form="reserve-form"
              className="flex-1 py-3 bg-[#0A0A0A] text-white font-[var(--font-mono)] text-xs uppercase tracking-[0.14em] hover:bg-[#FFE600] hover:text-[#0A0A0A] font-semibold transition-colors cursor-pointer"
            >
              Confirm Reservation · ${total}
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
