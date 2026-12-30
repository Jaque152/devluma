'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="bg-luma-coral text-white py-24 px-5">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-luma-ink bg-luma-solar px-3.5 py-1.5">
          DevLuma · devluma.com.mx
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.06]">
          {t.home.cta.title}
        </h2>
        <div className="pt-2">
          <Link
            href="/#equipo"
            className="inline-flex items-center gap-3 bg-luma-ink text-luma-paper hover:bg-white hover:text-luma-ink px-9 py-4 rounded-full text-base font-bold transition-all duration-300 group"
          >
            {t.home.cta.cta}
            <HiArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}