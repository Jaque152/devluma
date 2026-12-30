'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaDesktop, FaServer, FaChartLine } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

interface ServiceCard {
  key: string
  number: string
  title: string
  icon: React.ReactNode
  image: string
  link: string
}

export default function ServicesSection() {
  const { t, language } = useLanguage()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const services: ServiceCard[] = [
    {
      key: 'card1',
      number: '01',
      title: t.home.services.card1,
      icon: <FaServer className="w-4 h-4" />,
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=520&fit=crop',
      link: '/soluciones-digitales/mantenimiento-de-sistemas-ti',
    },
    {
      key: 'card2',
      number: '02',
      title: t.home.services.card2,
      icon: <FaDesktop className="w-4 h-4" />,
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700&h=520&fit=crop',
      link: '/soluciones-digitales/mantenimiento-de-equipos-de-computo',
    },
    {
      key: 'card3',
      number: '03',
      title: t.home.services.card3,
      icon: <FaChartLine className="w-4 h-4" />,
      image: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?w=700&h=520&fit=crop',
      link: '/soluciones-digitales/consultoria-tecnologica',
    },
  ]

  return (
    <section className="section-padding bg-luma-white border-b border-luma-line">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado split superior */}
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-12 border-b border-luma-line">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-luma-coral block mb-3">
              {t.home.services.title}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-luma-ink leading-[1.06]">
              {t.home.services.subtitle}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-5">
            <p className="text-luma-stone text-base md:text-lg lg:text-right max-w-md">
              {t.home.services.description}
            </p>
            <Link href="/planes-optimus" className="btn-luma-dark group">
              {t.home.services.cta}
              <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Grid editorial de 3 columnas */}
        <div className="grid md:grid-cols-3 border-x border-b border-luma-line divide-y md:divide-y-0 md:divide-x divide-luma-line">
          {services.map((service, index) => (
            <Link
              key={service.key}
              href={service.link}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className="group relative flex flex-col justify-between p-7 md:p-8 bg-luma-white hover:bg-luma-paper transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-3xl font-medium text-luma-coral">
                    {service.number}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-luma-line flex items-center justify-center text-luma-ink group-hover:bg-luma-ink group-hover:text-luma-paper group-hover:border-luma-ink transition-all duration-300">
                    {service.icon}
                  </span>
                </div>

                <div className="aspect-[4/3] overflow-hidden bg-luma-cream mb-6">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={700}
                    height={520}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      activeIndex === index ? 'scale-105' : 'scale-100'
                    }`}
                  />
                </div>

                <h3 className="font-display text-2xl font-semibold text-luma-ink mb-3 group-hover:text-luma-coral transition-colors">
                  {service.title}
                </h3>
              </div>

              <div className="pt-5 mt-5 border-t border-luma-line flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-luma-ink">
                <span>{language === 'en' ? 'View solution' : 'Ver solución'}</span>
                <HiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-luma-coral" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}