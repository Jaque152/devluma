'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaServer, FaDesktop, FaChartLine, FaTools } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function MantenimientoEquiposPage() {
  const { t } = useLanguage()
  const content = t.mantenimiento_equipos.content as unknown as Record<string, { title: string; description: string }>

  const accordionItems = [
    { label: t.mantenimiento_sistemas.accordion1, href: '/soluciones-digitales/mantenimiento-de-sistemas-ti', icon: <FaServer className="w-3.5 h-3.5" /> },
    { label: t.mantenimiento_sistemas.accordion2, href: '#', active: true, icon: <FaDesktop className="w-3.5 h-3.5" /> },
    { label: t.mantenimiento_sistemas.accordion3, href: '/soluciones-digitales/consultoria-tecnologica', icon: <FaChartLine className="w-3.5 h-3.5" /> },
  ]

  const blocks = [
    { num: '01', icon: <FaTools className="w-4 h-4" />, data: content.diagnostico },
    { num: '02', icon: <FaDesktop className="w-4 h-4" />, data: content.preventivo },
    { num: '03', icon: <FaServer className="w-4 h-4" />, data: content.inventario },
  ]

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Cabecera */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            {t.mantenimiento_equipos.breadcrumb.replace(/\//g, ' / ')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-luma-ink leading-[1.05] max-w-4xl">
            {t.mantenimiento_equipos.title}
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

            {/* Retícula de 3 bloques */}
            <div className="grid md:grid-cols-3 bg-luma-white border border-luma-ink/15 divide-y md:divide-y-0 md:divide-x divide-luma-line">
              {blocks.map((block) => (
                <div key={block.num} className="group p-7 flex flex-col justify-between hover:bg-luma-paper/50 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display text-2xl text-luma-coral">{block.num}</span>
                      <span className="w-9 h-9 rounded-full border border-luma-line flex items-center justify-center text-luma-ink group-hover:bg-luma-ink group-hover:text-luma-solar transition-colors">
                        {block.icon}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-luma-ink mb-2">
                      {block.data.title}
                    </h3>
                    <p className="text-luma-stone text-sm leading-relaxed">
                      {block.data.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Galería nueva */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-[3/2] overflow-hidden bg-luma-cream">
                <Image
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=700&h=460&fit=crop"
                  alt="Mantenimiento de estaciones de cómputo"
                  width={700}
                  height={460}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/2] overflow-hidden bg-luma-cream">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=460&fit=crop"
                  alt="Diagnóstico de hardware DevLuma"
                  width={700}
                  height={460}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/#contacto" className="btn-luma-dark group">
                {t.mantenimiento_equipos.cta1}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/soluciones-digitales" className="btn-luma-outline">
                {t.mantenimiento_equipos.cta2}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}