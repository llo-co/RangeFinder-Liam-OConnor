import React, { createContext, useContext, useEffect, useState } from 'react'
import { FRAME_SURCHARGE } from '../data/works'
import type { FrameOption, PrintEdition, PrintSizeOption } from '../data/works'

export interface CartItem {
  key: string
  editionId: string
  title: string
  catalogNo: string
  src: string
  size: PrintSizeOption
  frame: FrameOption
  unitPrice: number
  quantity: number
}

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  addItem: (edition: PrintEdition, size: PrintSizeOption, frame: FrameOption) => void
  removeItem: (key: string) => void
  updateQty: (key: string, delta: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'loco_editions_bag_v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }, [items])

  const addItem = (edition: PrintEdition, size: PrintSizeOption, frame: FrameOption) => {
    const key = `${edition.id}__${size.id}__${frame}`
    const frameAdd = edition.type === 'zine' ? 0 : FRAME_SURCHARGE[frame].add
    const unitPrice = size.price + frameAdd

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [
        ...prev,
        {
          key,
          editionId: edition.id,
          title: edition.title,
          catalogNo: edition.catalogNo,
          src: edition.src,
          size,
          frame: edition.type === 'zine' ? 'unframed' : frame,
          unitPrice,
          quantity: 1,
        },
      ]
    })
    setIsOpen(true)
  }

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }

  const updateQty = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    )
  }

  const clearCart = () => setItems([])

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
