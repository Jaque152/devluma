'use client'

import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { useSearchParams } from 'next/navigation'
import { FaCheck } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

function CompraExitosaContent() {
  const { t, language } = useLanguage()
  const searchParams = useSearchParams()
  const transactionId = searchParams.get('transactionId') || 'N/A'
  const rawTotal = searchParams.get('total') || '0'
  const urlCurrency = searchParams.get('currency') || 'MXN'

  const [date, setDate] = useState('')

  useEffect(() => {
    const now = new Date()
    setDate(now.toLocaleDateString(language === 'en' ? 'en-US' : 'es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }))
  }, [language])

  const displayTotal = new Intl.NumberFormat(urlCurrency === 'USD' ? 'en-US' : 'es-MX', {
    style: 'currency',
    currency: urlCurrency,
    minimumFractionDigits: 2,
  }).format(parseFloat(rawTotal))

  return (
    <section className="min-h-screen pt-32 pb-20 bg-luma-paper px-5">
      <div className="max-w-2xl mx-auto">
        {/* Indicador de pasos completados */}
        <div className="flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em] mb-10">
          <span className="text-luma-stone">01 {language === 'en' ? 'Cart' : 'Carrito'}</span>
          <span className="text-luma-line">/</span>
          <span className="text-luma-stone">02 {language === 'en' ? 'Checkout' : 'Pago'}</span>
          <span className="text-luma-line">/</span>
          <span className="text-luma-ink border-b-2 border-luma-coral pb-1">
            03 {language === 'en' ? 'Confirmed' : 'Confirmado'}
          </span>
        </div>

        {/* Comprobante editorial */}
        <div className="bg-luma-white border border-luma-ink/15 overflow-hidden animate-fade-in-up">
          <div className="h-2 bg-luma-solar w-full" />

          <div className="p-8 md:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-luma-ink text-luma-solar flex items-center justify-center mx-auto mb-6">
              <FaCheck className="w-7 h-7" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
              DevLuma · {language === 'en' ? 'Order confirmed' : 'Compra confirmada'}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink mb-3">
              {t.success.title}
            </h1>
            <p className="text-lg font-medium text-luma-pine mb-3">
              {t.success.subtitle}
            </p>
            <p className="text-luma-stone text-sm md:text-base max-w-md mx-auto">
              {t.success.description}
            </p>

            {/* Recibo tipo ticket */}
            <div className="mt-10 bg-luma-paper border border-dashed border-luma-ink/30 p-6 md:p-7 text-left space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-luma-stone">
                {language === 'en' ? 'Payment receipt' : 'Comprobante de pago'}
              </p>

              <div className="flex flex-wrap justify-between gap-2 text-sm border-b border-luma-line pb-3">
                <span className="text-luma-stone">{t.success.transaction}</span>
                <span className="font-mono font-semibold text-luma-ink">{transactionId}</span>
              </div>

              <div className="flex flex-wrap justify-between gap-2 text-sm border-b border-luma-line pb-3">
                <span className="text-luma-stone">{t.success.date}</span>
                <span className="text-luma-ink font-medium">{date}</span>
              </div>

              <div className="flex flex-wrap justify-between items-baseline gap-2 pt-1">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-luma-ink">
                  {t.success.total}
                </span>
                <span className="font-display text-2xl md:text-3xl font-semibold text-luma-coral">
                  {displayTotal} {urlCurrency}
                </span>
              </div>
            </div>

            <div className="mt-9">
              <Link href="/" className="btn-luma-dark group">
                {t.success.cta}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Soporte */}
        <p className="text-center text-sm text-luma-stone mt-8">
          {language === 'en' ? 'Questions about your order? Write to' : '¿Dudas sobre tu compra? Escríbenos a'}{' '}
          <a href="mailto:hello@devluma.com.mx" className="font-semibold text-luma-ink border-b border-luma-coral hover:text-luma-coral transition-colors">
            hello@devluma.com.mx
          </a>
        </p>
      </div>
    </section>
  )
}

export default function CompraExitosaPage() {
  return (
    <Suspense fallback={null}>
      <CompraExitosaContent />
    </Suspense>
  )
}