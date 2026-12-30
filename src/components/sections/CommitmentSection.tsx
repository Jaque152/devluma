'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function CommitmentSection() {
  const { t, language } = useLanguage()

  const features = [
    language === 'en' ? 'Certified engineering specialists' : 'Ingenieros certificados y en actualización constante',
    language === 'en' ? 'Experience in critical operations' : 'Experiencia comprobada en entornos exigentes',
    language === 'en' ? 'Preventive, transparent workflow' : 'Metodología preventiva y comunicación clara',
    language === 'en' ? 'Measurable reliability results' : 'Resultados medibles en continuidad y velocidad',
  ]

  return (
    <section className="section-padding bg-luma-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Fotografía editorial con bloque offset solar */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -bottom-5 -right-5 w-full h-full bg-luma-solar" />
            <div className="relative aspect-[4/5] overflow-hidden bg-luma-cream">
              <Image
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&h=880&fit=crop"
                alt="Equipo de ingeniería DevLuma"
                width={700}
                height={880}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Manifiesto editorial */}
          <div className="lg:col-span-7 space-y-7 lg:pl-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral block">
              {t.home.commitment.title}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink leading-[1.08]">
              {t.home.commitment.subtitle}
            </h2>
            <p className="text-luma-stone text-lg leading-relaxed max-w-2xl">
              {t.home.commitment.description}
            </p>

            <ul className="border-t border-luma-line divide-y divide-luma-line">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="py-4 flex items-center gap-4 text-luma-ink font-medium"
                >
                  <span className="w-2.5 h-2.5 bg-luma-coral flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/planes-optimus"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-luma-ink border-b-2 border-luma-coral pb-1.5 hover:text-luma-coral transition-colors group"
              >
                {t.home.commitment.cta}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}