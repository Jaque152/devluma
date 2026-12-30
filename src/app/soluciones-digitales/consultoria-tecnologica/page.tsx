'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaServer, FaDesktop, FaChartLine, FaLightbulb, FaCogs, FaUsers } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function ConsultoriaPage() {
  const { t } = useLanguage()
  const content = t.consultoria.content as unknown as Record<string, { title: string; description: string }>

  const accordionItems = [
    { label: t.mantenimiento_sistemas.accordion1, href: '/soluciones-digitales/mantenimiento-de-sistemas-ti', icon: <FaServer className="w-3.5 h-3.5" /> },
    { label: t.mantenimiento_sistemas.accordion2, href: '/soluciones-digitales/mantenimiento-de-equipos-de-computo', icon: <FaDesktop className="w-3.5 h-3.5" /> },
    { label: t.mantenimiento_sistemas.accordion3, href: '#', active: true, icon: <FaChartLine className="w-3.5 h-3.5" /> },
  ]

  const pillars = [
    { num: '01', icon: <FaLightbulb className="w-4 h-4" />, data: content.evaluacion },
    { num: '02', icon: <FaChartLine className="w-4 h-4" />, data: content.planificacion },
    { num: '03', icon: <FaCogs className="w-4 h-4" />, data: content.implementacion },
    { num: '04', icon: <FaUsers className="w-4 h-4" />, data: content.capacitacion },
    { num: '05', icon: <FaServer className="w-4 h-4" />, data: content.gestion },
  ]

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Cabecera */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            {t.consultoria.breadcrumb.replace(/\//g, ' / ')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-luma-ink leading-[1.05] max-w-4xl">
            {t.consultoria.title}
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

            {/* Lista editorial de pilares */}
            <div className="bg-luma-white border border-luma-ink/15 divide-y divide-luma-line">
              {pillars.map((pillar) => (
                <div key={pillar.num} className="group p-6 md:p-8 flex flex-col sm:flex-row gap-5 items-start hover:bg-luma-paper/50 transition-colors">
                  <div className="flex items-center gap-4 sm:w-24 flex-shrink-0">
                    <span className="font-display text-2xl text-luma-coral">{pillar.num}</span>
                    <span className="w-8 h-8 rounded-full border border-luma-line flex items-center justify-center text-luma-ink group-hover:bg-luma-ink group-hover:text-luma-solar transition-colors">
                      {pillar.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl md:text-2xl font-semibold text-luma-ink mb-2">
                      {pillar.data.title}
                    </h3>
                    <p className="text-luma-stone text-sm md:text-base leading-relaxed">
                      {pillar.data.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Galería nueva */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-[3/2] overflow-hidden bg-luma-cream">
                <Image
                  src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?w=700&h=460&fit=crop"
                  alt="Consultoría tecnológica DevLuma"
                  width={700}
                  height={460}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/2] overflow-hidden bg-luma-cream">
                <Image
                  src="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=700&h=460&fit=crop"
                  alt="Estrategia y planificación TI"
                  width={700}
                  height={460}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/#contacto" className="btn-luma-dark group">
                {t.consultoria.cta1}
                <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/soluciones-digitales" className="btn-luma-outline">
                {t.consultoria.cta2}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}