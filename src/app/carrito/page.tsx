'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { useCart, getTranslatedProductName, getTranslatedProductFeatures } from '@/contexts/CartContext'
import { FaTrash, FaMinus, FaPlus, FaShoppingBag } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'
import toast from 'react-hot-toast'
import { useCurrency } from '@/contexts/CurrencyContext'

export default function CarritoPage() {
  const { t, language } = useLanguage()
  const { items, removeItem, updateQuantity, clearCart, subtotal, iva, total, itemCount } = useCart()
  const { currency, toggleCurrency, formatPrice, isLoading } = useCurrency()
  const [couponCode, setCouponCode] = useState('')

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      toast.error(t.cart.invalidCoupon)
    }
  }

  if (items.length === 0) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-luma-paper flex items-center justify-center px-5">
        <div className="max-w-xl w-full bg-luma-white border border-luma-ink/15 p-10 md:p-14 text-center">
          <div className="w-16 h-16 rounded-full bg-luma-cream border border-luma-line flex items-center justify-center mx-auto mb-6 text-luma-coral">
            <FaShoppingBag className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            DevLuma · devluma.com.mx
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink mb-4">
            {t.cart.title}
          </h1>
          <p className="text-luma-stone text-base md:text-lg mb-8 leading-relaxed">
            {t.cart.emptyMessage}
          </p>
          <Link href="/planes-optimus" className="btn-luma-dark group">
            {language === 'en' ? 'Explore plans' : 'Explorar planes'}
            <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    )
  }

  return (
    <div className="bg-luma-paper min-h-screen pt-28 pb-24">
      {/* Cabecera editorial + pasos */}
      <section className="max-w-7xl mx-auto px-5 pb-10 border-b border-luma-line">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-2">
              {language === 'en' ? 'Order review' : 'Revisión de pedido'}
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-luma-ink leading-tight">
              {t.cart.title}
            </h1>
            <p className="text-luma-stone mt-2 text-base md:text-lg">{t.cart.subtitle}</p>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="text-luma-ink border-b-2 border-luma-coral pb-1">
              01 {language === 'en' ? 'Cart' : 'Carrito'}
            </span>
            <span className="text-luma-line">/</span>
            <span className="text-luma-stone">
              02 {language === 'en' ? 'Checkout' : 'Pago'}
            </span>
            <span className="text-luma-line">/</span>
            <span className="text-luma-stone">
              03 {language === 'en' ? 'Done' : 'Listo'}
            </span>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <section className="max-w-7xl mx-auto px-5 pt-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Lista de productos tipo ledger */}
          <div className="lg:col-span-8 bg-luma-white border border-luma-ink/15">
            <div className="px-6 md:px-8 py-4 border-b border-luma-line flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-ink">
                {t.cart.products}
              </h2>
              <span className="text-xs font-semibold text-luma-stone">
                {itemCount}{' '}
                {language === 'en'
                  ? itemCount === 1 ? 'item' : 'items'
                  : itemCount === 1 ? 'servicio' : 'servicios'}
              </span>
            </div>

            <div className="divide-y divide-luma-line">
              {items.map((item, idx) => {
                const translatedName = getTranslatedProductName(item.productKey, item.isCustom, item.name, t)
                const translatedFeatures = getTranslatedProductFeatures(item.productKey, item.isCustom, item.features, t)

                return (
                  <div
                    key={item.cartItemId}
                    className="p-6 md:p-8 flex flex-col sm:flex-row gap-6 justify-between hover:bg-luma-paper/50 transition-colors"
                  >
                    <div className="flex gap-4 flex-1 min-w-0">
                      <span className="font-display text-xl text-luma-coral flex-shrink-0 pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl md:text-2xl font-semibold text-luma-ink mb-1">
                          {translatedName}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-luma-stone mb-4">
                          {t.cart.unitPrice}:{' '}
                          <span className="text-luma-coral">{formatPrice(item.price)}</span>
                        </p>

                        {translatedFeatures && translatedFeatures.length > 0 && (
                          <ul className="space-y-1.5">
                            {translatedFeatures.slice(0, 4).map((feature, i) => (
                              <li key={i} className="text-luma-stone text-sm flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 bg-luma-solar mt-2 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                            {translatedFeatures.length > 4 && (
                              <li className="text-xs font-semibold text-luma-ink/70 pt-1">
                                + {translatedFeatures.length - 4}{' '}
                                {language === 'en' ? 'more included' : 'incluidos adicionales'}
                              </li>
                            )}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Cantidad, total y eliminar */}
                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4 flex-shrink-0">
                      <div className="inline-flex items-center border border-luma-ink/20 bg-luma-paper">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center text-luma-ink hover:bg-luma-ink hover:text-luma-paper transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <FaMinus className="w-2.5 h-2.5" />
                        </button>
                        <span className="font-bold text-sm text-luma-ink w-9 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-luma-ink hover:bg-luma-ink hover:text-luma-paper transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <FaPlus className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-luma-stone">
                          {t.cart.total}
                        </p>
                        <p className="font-display text-xl font-semibold text-luma-ink">
                          {isLoading ? '...' : formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      <button
                        onClick={() => removeItem(item.cartItemId)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-luma-stone hover:text-luma-coral transition-colors cursor-pointer"
                        title={t.cart.remove}
                      >
                        <FaTrash className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{t.cart.remove}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Resumen editorial en tinta profunda */}
          <aside className="lg:col-span-4 bg-luma-ink text-luma-paper p-7 md:p-8 lg:sticky lg:top-28">
            <div className="flex items-center justify-between pb-5 border-b border-luma-paper/15 mb-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-solar">
                {t.cart.cartTotal}
              </h2>
              {/* Selector MXN / USD */}
              <div className="inline-flex border border-luma-paper/20 p-0.5">
                <button
                  type="button"
                  onClick={() => currency !== 'MXN' && toggleCurrency()}
                  className={`px-3 py-1 text-[11px] font-bold tracking-wider transition-colors cursor-pointer ${
                    currency === 'MXN'
                      ? 'bg-luma-solar text-luma-ink'
                      : 'text-luma-paper/60 hover:text-luma-paper'
                  }`}
                >
                  MXN
                </button>
                <button
                  type="button"
                  onClick={() => currency !== 'USD' && toggleCurrency()}
                  className={`px-3 py-1 text-[11px] font-bold tracking-wider transition-colors cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-luma-solar text-luma-ink'
                      : 'text-luma-paper/60 hover:text-luma-paper'
                  }`}
                >
                  USD
                </button>
              </div>
            </div>

            {/* Cupón */}
            <div className="mb-7">
              <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-luma-paper/60 mb-2">
                {t.cart.coupon}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t.cart.couponPlaceholder}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-transparent border-b border-luma-paper/30 focus:border-luma-solar py-2 text-sm text-luma-paper placeholder:text-luma-paper/40 outline-none"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 border border-luma-paper/30 hover:border-luma-solar hover:text-luma-solar text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  {t.cart.apply}
                </button>
              </div>
            </div>

            {/* Totales */}
            <div className="space-y-3 text-sm pb-6 border-b border-luma-paper/15">
              <div className="flex justify-between text-luma-paper/75">
                <span>{t.cart.subtotal}</span>
                <span>{isLoading ? '...' : formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-luma-paper/75">
                <span>{t.cart.iva}</span>
                <span>{isLoading ? '...' : formatPrice(iva)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-4 border-t border-luma-paper/15">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-luma-paper">
                  {t.cart.grandTotal}
                </span>
                <span className="font-display text-3xl font-semibold text-luma-solar">
                  {isLoading ? '...' : formatPrice(total)}
                </span>
              </div>
            </div>

            {/* Botones */}
            <div className="space-y-3 mt-6">
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 bg-luma-coral hover:bg-luma-solar text-white hover:text-luma-ink rounded-full py-4 font-bold text-sm uppercase tracking-[0.14em] transition-all duration-300 group"
              >
                {t.cart.checkout}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                onClick={clearCart}
                className="w-full py-3 text-xs font-bold uppercase tracking-[0.16em] text-luma-paper/55 hover:text-luma-coral transition-colors cursor-pointer"
              >
                {t.cart.empty}
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}