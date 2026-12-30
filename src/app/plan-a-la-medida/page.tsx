'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { useCart } from '@/contexts/CartContext'
import { useRouter } from 'next/navigation'
import { FaMinus, FaPlus } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'
import toast from 'react-hot-toast'
import { useCurrency } from '@/contexts/CurrencyContext'

export default function PlanALaMedidaPage() {
  const { t, language } = useLanguage()
  const { addItem } = useCart()
  const router = useRouter()
  const { formatPrice, isLoading } = useCurrency()

  const [folio, setFolio] = useState('')
  const [amount, setAmount] = useState(0)
  const [amountInput, setAmountInput] = useState('0')
  const [error, setError] = useState('')

  const updateAmount = (newValue: number) => {
    const rounded = Math.round(newValue * 100) / 100
    if (rounded >= 0) {
      setAmount(rounded)
      setAmountInput(rounded.toString())
    }
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, '')
    const parts = rawValue.split('.')
    let cleanValue = parts[0]
    if (parts.length > 1) {
      cleanValue += '.' + parts.slice(1).join('')
    }

    setAmountInput(cleanValue)
    const parsed = parseFloat(cleanValue)
    if (!isNaN(parsed) && parsed >= 0) {
      setAmount(parsed)
    } else if (cleanValue === '' || cleanValue === '.') {
      setAmount(0)
      setAmountInput('')
    }
  }

  const handleAmountBlur = () => {
    if (amountInput === '' || amountInput === '.') {
      setAmount(0)
      setAmountInput('0')
    } else {
      const parsed = parseFloat(amountInput)
      if (!isNaN(parsed)) {
        const formatted = Math.round(parsed * 100) / 100
        setAmount(formatted)
        setAmountInput(formatted.toString())
      }
    }
  }

  const incrementAmount = () => updateAmount(amount + 1)
  const decrementAmount = () => updateAmount(Math.max(0, amount - 1))

  const handleAddToCart = () => {
    setError('')
    if (!folio.trim() || amount <= 0) {
      setError(t.planPersonalizado.error)
      return
    }

    addItem({
      name: `${t.planPersonalizado.title} - ${folio.trim()}`,
      price: amount,
      isCustom: true,
      folio: folio.trim(),
      quantity: 1,
    })

    toast.success(language === 'en' ? 'Custom plan added to cart!' : '¡Plan personalizado agregado al carrito!')
    router.push('/carrito')
  }

  const iva = amount * 0.16
  const total = amount + iva

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Encabezado */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            {t.planPersonalizado.title}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-luma-ink leading-[1.05] max-w-4xl">
            {t.planPersonalizado.subtitle}
          </h1>
        </div>
      </section>

      {/* Hoja principal */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
          {/* Columna visual */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-luma-solar" />
            <div className="relative bg-luma-white border border-luma-ink/15 overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=700&h=550&fit=crop"
                  alt="Plan personalizado DevLuma"
                  width={700}
                  height={550}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 space-y-2">
                <h2 className="font-display text-2xl font-semibold text-luma-ink">
                  {t.planPersonalizado.title}
                </h2>
                <p className="text-sm text-luma-stone leading-relaxed">
                  {t.planPersonalizado.description}
                </p>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7 bg-luma-white border border-luma-ink/15 p-8 md:p-12 space-y-8">
            <div className="pb-6 border-b border-luma-line">
              <p className="text-luma-ink text-lg font-medium mb-2">{t.planPersonalizado.info}</p>
              <p className="text-luma-stone text-sm">
                {t.planPersonalizado.help}{' '}
                <a href="mailto:hello@devluma.com.mx" className="font-semibold text-luma-coral hover:underline">
                  hello@devluma.com.mx
                </a>
              </p>
            </div>

            {/* Folio */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-luma-stone mb-1">
                * {t.planPersonalizado.folio}
              </label>
              <input
                type="text"
                placeholder={t.planPersonalizado.folioPlaceholder}
                value={folio}
                onChange={(e) => setFolio(e.target.value)}
                className="input-editorial"
              />
            </div>

            {/* Monto */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-luma-stone mb-3">
                * {t.planPersonalizado.amount}
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={decrementAmount}
                  className="w-11 h-11 border border-luma-ink/20 bg-luma-paper hover:bg-luma-ink hover:text-luma-paper flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Decrease amount"
                >
                  <FaMinus className="w-3 h-3" />
                </button>
                <div className="relative flex-1 max-w-[220px]">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-luma-coral font-display font-semibold text-xl">
                    $
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amountInput}
                    onChange={handleAmountChange}
                    onBlur={handleAmountBlur}
                    className="w-full py-2.5 pl-8 pr-3 border border-luma-ink/20 bg-luma-paper text-center font-display font-semibold text-xl text-luma-ink focus:border-luma-coral outline-none"
                    placeholder="0.00"
                  />
                </div>
                <button
                  onClick={incrementAmount}
                  className="w-11 h-11 border border-luma-ink/20 bg-luma-paper hover:bg-luma-ink hover:text-luma-paper flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Increase amount"
                >
                  <FaPlus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Resumen en tinta profunda */}
            <div className="bg-luma-ink text-luma-paper p-7 space-y-3 text-sm">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-solar mb-4">
                {t.planPersonalizado.totalFinal}
              </h3>
              <div className="flex justify-between text-luma-paper/75">
                <span>Subtotal</span>
                <span>{isLoading ? '...' : formatPrice(amount)}</span>
              </div>
              <div className="flex justify-between text-luma-paper/75">
                <span>{language === 'en' ? 'VAT' : 'IVA'}</span>
                <span>{isLoading ? '...' : formatPrice(iva)}</span>
              </div>
              <div className="border-t border-luma-paper/15 pt-4 flex justify-between items-baseline">
                <span className="text-xs font-bold uppercase tracking-[0.18em]">Total</span>
                <span className="font-display text-3xl font-semibold text-luma-solar">
                  {isLoading ? '...' : formatPrice(total)}
                </span>
              </div>
            </div>

            {error && (
              <div className="border-l-4 border-luma-coral bg-luma-coral/10 p-4">
                <p className="text-luma-coral-dark text-sm font-medium">{error}</p>
              </div>
            )}

            <button onClick={handleAddToCart} className="btn-luma-dark w-full py-4 text-base group">
              {t.planPersonalizado.addToCart}
              <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}