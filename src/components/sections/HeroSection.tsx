'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function HeroSection() {
  const { t, language } = useLanguage()

  const tickerItems = language === 'en'
    ? ['Preventive Maintenance', '24/7 Monitoring', 'IT Consulting', 'Hardware Care', 'DevLuma · devluma.com.mx']
    : ['Mantenimiento Preventivo', 'Supervisión 24/7', 'Consultoría TI', 'Soporte de Hardware', 'DevLuma · devluma.com.mx']

  return (
    <section className="bg-luma-paper pt-28 md:pt-36 overflow-hidden">
      {/* Cabecera editorial centrada */}
      <div className="max-w-6xl mx-auto px-5 text-center">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-6 animate-reveal-fade">
          <span className="w-2 h-2 rounded-full bg-luma-coral" />
          {t.home.hero.title}
        </p>

        <h1 className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] text-luma-ink max-w-5xl mx-auto animate-fade-in-up">
          {t.home.hero.subtitle.split(' ').slice(0, 2).join(' ')}{' '}
          <span className="italic font-medium text-luma-coral">
            {t.home.hero.subtitle.split(' ').slice(2).join(' ')}
          </span>
        </h1>

        <p className="mt-7 text-lg md:text-xl text-luma-stone max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
          {language === 'en'
            ? 'Clear, human-first IT engineering that keeps your infrastructure fast, protected, and predictable — without the technical noise.'
            : 'Ingeniería TI clara y cercana para que tus equipos y sistemas operen rápidos, protegidos y sin sorpresas.'}
        </p>

        {/* Barra de datos en línea con divisores */}
        <div className="mt-10 pt-6 border-t border-luma-line flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-semibold uppercase tracking-[0.14em] text-luma-stone">
          <span>
            {t.home.hero.call}:{' '}
            <a href="tel:5552731980" className="text-luma-ink hover:text-luma-coral transition-colors">
              55 5273 1980
            </a>
          </span>
          <span className="hidden sm:inline text-luma-line">•</span>
          <span>
            {t.home.hero.write}:{' '}
            <a href="mailto:hello@devluma.com.mx" className="text-luma-ink hover:text-luma-coral transition-colors">
              hello@devluma.com.mx
            </a>
          </span>
          <span className="hidden sm:inline text-luma-line">•</span>
          <span className="text-luma-ink">devluma.com.mx</span>
        </div>
      </div>

      {/* Mosaico panorámico de 3 fotografías editoriales */}
      <div className="max-w-7xl mx-auto px-5 mt-12 md:mt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3 h-56 md:h-64 overflow-hidden bg-luma-cream animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <Image
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=500&fit=crop"
              alt="DevLuma workspace"
              width={600}
              height={500}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="md:col-span-6 h-72 md:h-80 overflow-hidden bg-luma-cream relative animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&h=640&fit=crop"
              alt="DevLuma engineering desk"
              width={1000}
              height={640}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <span className="absolute bottom-4 left-4 bg-luma-solar text-luma-ink text-xs font-bold uppercase tracking-[0.14em] px-3 py-1.5">
              {language === 'en' ? '99.9% Uptime focus' : 'Enfoque en continuidad'}
            </span>
          </div>
          <div className="md:col-span-3 h-56 md:h-64 overflow-hidden bg-luma-cream animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
            <Image
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=500&fit=crop"
              alt="Hardware precision"
              width={600}
              height={500}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>

      {/* Marquee editorial animado */}
      <div className="mt-14 bg-luma-ink text-luma-paper py-4 border-y border-luma-ink overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-12 text-xs md:text-sm font-semibold uppercase tracking-[0.2em]">
              {item}
              <span className="w-2 h-2 rounded-full bg-luma-solar" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}