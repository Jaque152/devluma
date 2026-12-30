'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaServer, FaDesktop, FaChartLine } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function MantenimientoSistemasPage() {
  const { t } = useLanguage()
  const content = t.mantenimiento_sistemas.content as unknown as Record<string, { title: string; description: string }>

  const accordionItems = [
    { label: t.mantenimiento_sistemas.accordion1, href: '#', active: true, icon: <FaServer className="w-3.5 h-3.5" /> },
    { label: t.mantenimiento_sistemas.accordion2, href: '/soluciones-digitales/mantenimiento-de-equipos-de-computo', icon: <FaDesktop className="w-3.5 h-3.5" /> },
    { label: t.mantenimiento_sistemas.accordion3, href: '/soluciones-digitales/consultoria-tecnologica', icon: <FaChartLine className="w-3.5 h-3.5" /> },
  ]

  const items = [
    { num: '01', data: content.soporte },
    { num: '02', data: content.actualizaciones },
    { num: '03', data: content.redes },
    { num: '04', data: content.monitoreo },
  ]

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Cabecera */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            {t.mantenimiento_sistemas.breadcrumb.replace(/\//g, ' / ')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-luma-ink leading-[1.05] max-w-4xl">
            {t.mantenimiento_sistemas.title}
          </h1>
        </div>
      </section>

      {/* Contenido */}
      <section className="section-padding px-5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
          {/* Navegación lateral sticky */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 bg-luma-white border border-luma-ink/15 divide-y divide-luma-line">
            {accordionItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`flex items-center justify-between gap-3 p-4 text-sm transition-colors ${
                  item.active
                    ? 'bg-luma-ink text-luma-paper font-semibold'
                    : 'text-luma-stone hover:text-luma-coral hover:bg-luma-paper'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={item.active ? 'text-luma-solar' : 'text-luma-coral'}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
                {item.active && <span className="w-2 h-2 rounded-full bg-luma-solar flex-shrink-0" />}
              </Link>
            ))}
          </aside>

          {/* Columna principal */}
          <div className="lg:col-span-9 space-y-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-luma-ink">
              {content.title.title}
            </h2>

            {/* Cuadrícula arquitectónica 2×2 */}
            <div className="grid md:grid-cols-2 bg-luma-white border border-luma-ink/15">
              {items.map((item, idx) => (
                <div
                  key={item.num}
                  className={`p-7 md:p-8 hover:bg-luma-paper/50 transition-colors border-luma-line ${
                    idx % 2 === 1 ? 'md:border-l' : ''
                  } ${idx >= 2 ? 'border-t' : idx === 1 ? 'border-t md:border-t-0' : ''}`}
                >
                  <span className="font-display text-2xl text-luma-coral block mb-3">
                    {item.num}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-luma-ink mb-2">
                    {item.data.title}
                  </h3>
                  <p className="text-luma-stone text-sm md:text-base leading-relaxed">
                    {item.data.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Galería nueva */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-[3/2] overflow-hidden bg-luma-cream">
                <Image
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=460&fit=crop"
                  alt="Infraestructura de sistemas TI"
                  width={700}
                  height={460}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/2] overflow-hidden bg-luma-cream">
                <Image
                  src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700&h=460&fit=crop"
                  alt="Supervisión y automatización DevLuma"
                  width={700}
                  height={460}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/planes-optimus" className="btn-luma-dark group">
                {t.mantenimiento_sistemas.cta1}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/#contacto" className="btn-luma-outline">
                {t.mantenimiento_sistemas.cta2}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}