'use client'

import React from 'react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaShieldAlt, FaSync, FaHeadset } from 'react-icons/fa'

export default function OfferSection() {
  const { t, language } = useLanguage()

  const features = [
    {
      step: '01',
      icon: <FaSync className="w-5 h-5" />,
      title: language === 'en' ? 'Scheduled updates & hardening' : 'Actualización y blindaje',
      description: language === 'en'
        ? 'Planned releases and security patches keep your infrastructure agile and safe.'
        : 'Parches y mejoras programadas para que tus equipos trabajen siempre seguros y rápidos.',
    },
    {
      step: '02',
      icon: <FaShieldAlt className="w-5 h-5" />,
      title: language === 'en' ? 'Hardware care & diagnostics' : 'Cuidado integral de hardware',
      description: language === 'en'
        ? 'Preventive inspection and precision repairs that extend equipment lifespan.'
        : 'Revisión preventiva y reparaciones precisas que alargan la vida útil de tu inversión.',
    },
    {
      step: '03',
      icon: <FaHeadset className="w-5 h-5" />,
      title: language === 'en' ? 'Continuous oversight' : 'Vigilancia sin pausas',
      description: language === 'en'
        ? 'Active monitoring to catch bottlenecks early and eliminate unexpected downtime.'
        : 'Monitoreo constante para detectar anomalías antes de que frenen a tu equipo.',
    },
  ]

  return (
    <section className="section-padding bg-luma-ink text-luma-paper">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado con número gigante */}
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-14 border-b border-luma-paper/15">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-luma-solar block">
              {t.home.offer.title}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-luma-paper leading-[1.06]">
              {t.home.offer.subtitle}
            </h2>
            <p className="text-luma-paper/70 text-lg max-w-2xl">
              {t.home.offer.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="font-display text-7xl md:text-8xl font-semibold text-luma-coral leading-none block">
              24/7
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-luma-paper/60 mt-2 block">
              {language === 'en' ? 'Continuous coverage' : 'Cobertura continua'}
            </span>
          </div>
        </div>

        {/* Línea de tiempo horizontal en 3 columnas */}
        <div className="grid md:grid-cols-3 gap-10 py-14">
          {features.map((feature) => (
            <div key={feature.step} className="group space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-luma-paper/20 group-hover:border-luma-solar transition-colors">
                <span className="font-display text-xl text-luma-solar">{feature.step}</span>
                <span className="text-luma-coral">{feature.icon}</span>
              </div>
              <h3 className="font-display text-2xl font-medium text-luma-paper">
                {feature.title}
              </h3>
              <p className="text-luma-paper/70 text-sm md:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Franja panorámica inferior */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1400&h=500&fit=crop"
            alt="Operación continua DevLuma"
            width={1400}
            height={500}
            className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute bottom-5 left-5 bg-luma-paper text-luma-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
            devluma.com.mx · SLA Empresarial
          </div>
        </div>
      </div>
    </section>
  )
}