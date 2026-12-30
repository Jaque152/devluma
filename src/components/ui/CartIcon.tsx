'use client'

import React from 'react'
import { useCart } from '@/contexts/CartContext'
import { HiShoppingBag } from 'react-icons/hi'
import Link from 'next/link'

export default function CartIcon() {
  const { itemCount } = useCart()

  return (
    <Link
      href="/carrito"
      aria-label="Cart"
      className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-luma-white border border-luma-ink/20 inline-flex items-center justify-center text-luma-ink hover:border-luma-coral hover:text-luma-coral transition-colors duration-250"
    >
      <HiShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
      {itemCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 bg-luma-coral text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center border border-luma-paper">
          {itemCount}
        </span>
      )}
    </Link>
  )
}