'use client'

import React from 'react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaBalanceScale, FaLightbulb, FaUsers } from 'react-icons/fa'

export default function ValuesSection() {
  const { t } = useLanguage()

  const values = [
    {
      index: '01',
      icon: <FaBalanceScale className="w-5 h-5" />,
      title: t.home.values.value1.title,
      description: t.home.values.value1.description,
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
    },
    {
      index: '02',
      icon: <FaLightbulb className="w-5 h-5" />,
      title: t.home.values.value2.title,
      description: t.home.values.value2.description,
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=400&fit=crop',
    },
    {
      index: '03',
      icon: <FaUsers className="w-5 h-5" />,
      title: t.home.values.value3.title,
      description: t.home.values.value3.description,
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=400&fit=crop',
    },
  ]

  return (
    <section className="section-padding bg-luma-paper border-b border-luma-line">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Columna sticky izquierda */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-luma-coral">
              {t.home.values.title}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink leading-[1.06]">
              {t.home.values.subtitle}
            </h2>
            <div className="h-[3px] w-14 bg-luma-solar" />
            <p className="text-luma-stone text-base leading-relaxed">
              Cada decisión técnica en <span className="font-semibold text-luma-ink">devluma.com.mx</span> responde a criterios de transparencia, estabilidad y cercanía.
            </p>
          </div>

          {/* Filas editoriales a la derecha */}
          <div className="lg:col-span-8 border-t border-luma-ink/20 divide-y divide-luma-ink/20">
            {values.map((value) => (
              <div
                key={value.index}
                className="group grid sm:grid-cols-12 gap-6 py-9 items-center"
              >
                <div className="sm:col-span-1 flex sm:flex-col items-center sm:items-start gap-3">
                  <span className="font-display text-2xl font-medium text-luma-coral">
                    {value.index}
                  </span>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-luma-sage text-luma-ink flex items-center justify-center group-hover:bg-luma-coral group-hover:text-white transition-colors duration-300">
                      {value.icon}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold text-luma-ink">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-luma-stone text-base leading-relaxed">
                    {value.description}
                  </p>
                </div>

                <div className="sm:col-span-4">
                  <div className="aspect-[3/2] overflow-hidden bg-luma-cream">
                    <Image
                      src={value.image}
                      alt={value.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}