'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import ServicesAccordion from '@/components/sections/ServicesAccordion'

export default function SolucionesDigitalesPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Encabezado editorial */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
              {t.soluciones.breadcrumb.replace(/\//g, ' / ')}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-luma-ink leading-[1.03]">
              {t.soluciones.title}
            </h1>
            <div className="h-[3px] w-20 bg-luma-solar mt-6" />
          </div>

          <div className="lg:col-span-4 space-y-2 lg:text-right">
            <p className="text-luma-coral text-sm font-bold uppercase tracking-[0.16em]">
              {t.soluciones.subtitle}
            </p>
            <h2 className="font-display text-2xl font-semibold text-luma-ink">
              {t.soluciones.title2}
            </h2>
          </div>
        </div>
      </section>

      {/* Índice interactivo de soluciones */}
      <section className="section-padding px-5 bg-luma-white border-b border-luma-line">
        <div className="max-w-7xl mx-auto">
          <ServicesAccordion fullWidth />
        </div>
      </section>
    </div>
  )
}