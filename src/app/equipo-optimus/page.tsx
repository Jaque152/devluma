'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { HiArrowUpRight } from 'react-icons/hi2'
import ValuesSection from '@/components/sections/ValuesSection'
import ContactForm from '@/components/sections/ContactForm'

export default function EquipoOptimusPage() {
  const { t, language } = useLanguage()

  return (
    <>
      {/* Encabezado editorial */}
      <section className="pt-32 pb-16 bg-luma-paper border-b border-luma-line">
        <div className="max-w-7xl mx-auto px-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-luma-coral mb-4">
            {t.equipo.breadcrumb.replace(/\//g, ' / ')}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-luma-ink max-w-4xl leading-[1.03]">
            {t.equipo.title}
          </h1>
          <div className="h-[3px] w-20 bg-luma-solar mt-8" />
        </div>
      </section>

      {/* Bloque principal: manifiesto + foto con offset coral */}
      <section className="section-padding bg-luma-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6 animate-fade-in-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-luma-coral block">
              {t.equipo.hero}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-luma-ink leading-tight">
              {t.equipo.heroDescription}
            </h2>
            <p className="text-luma-stone text-base md:text-lg leading-relaxed">
              {t.equipo.heroSub}
            </p>
            <div className="pt-2">
              <Link href="/#contacto" className="btn-luma-dark group">
                {t.equipo.cta}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-luma-coral" />
            <div className="relative aspect-[16/11] overflow-hidden bg-luma-cream">
              <Image
                src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?w=1000&h=680&fit=crop"
                alt="Equipo técnico DevLuma"
                width={1000}
                height={680}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Soluciones editorial */}
      <section className="section-padding bg-luma-white border-b border-luma-line">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-last lg:order-first">
            <div className="aspect-[4/3] overflow-hidden bg-luma-cream">
              <Image
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&h=680&fit=crop"
                alt="Soluciones tecnológicas DevLuma"
                width={900}
                height={680}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block bg-luma-sage text-luma-ink px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
              {t.equipo.solutions}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-luma-ink leading-tight">
              {t.equipo.solutionsTitle}
            </h2>
            <p className="text-luma-stone text-base md:text-lg leading-relaxed">
              {t.equipo.solutionsDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Valores y Contacto */}
      <ValuesSection />
      <ContactForm />
    </>
  )
}