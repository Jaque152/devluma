'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import CartIcon from '@/components/ui/CartIcon'
import LanguageToggle from '@/components/ui/LanguageToggle'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function Header() {
  const { t, language } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setIsScrolled(y > 32)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cerrar menú con tecla Escape y bloquear scroll de fondo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const navItems = [
    { href: '/', label: t.header.nav.dashboard, index: '01' },
    { href: '/equipo-optimus', label: t.header.nav.equipo, index: '02' },
    { href: '/soluciones-digitales', label: t.header.nav.soluciones, index: '03' },
    { href: '/planes-optimus', label: t.header.nav.planes, index: '04' },
    { href: '/optimus-conexion', label: t.header.nav.conexion, index: '05' },
  ]

  return (
    <>
      {/* Barra principal ultra limpia */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isMenuOpen
            ? 'bg-transparent py-4 md:py-5'
            : isScrolled
              ? 'bg-luma-paper/92 backdrop-blur-md border-b border-luma-line py-3'
              : 'bg-luma-paper py-4 md:py-5'
        }`}
      >
        {/* Indicador editorial de progreso de lectura */}
        {!isMenuOpen && (
          <div
            className="absolute top-0 left-0 h-[2px] bg-luma-coral transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 flex items-center justify-between gap-3">
          {/* Izquierda: Logo + Wordmark */}
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0"
          >
            <Image
              src="/logo.svg"
              alt="DevLuma"
              width={34}
              height={34}
              className="object-contain transition-transform duration-300 group-hover:rotate-6 w-8 h-8 sm:w-9 sm:h-9"
            />
            <span
              className={`font-display font-bold text-xl sm:text-2xl tracking-tight transition-colors duration-300 ${
                isMenuOpen ? 'text-luma-paper' : 'text-luma-ink'
              }`}
            >
              DevLuma<span className="text-luma-coral">.</span>
            </span>
          </Link>

          {/* Derecha: Controles mínimos + disparador MENÚ */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
            <div
              className={`hidden sm:flex items-center gap-2 pr-1 transition-opacity duration-300 ${
                isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <LanguageToggle />
              <CartIcon />
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              className={`inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] border transition-all duration-300 cursor-pointer ${
                isMenuOpen
                  ? 'bg-luma-coral border-luma-coral text-white hover:bg-luma-solar hover:border-luma-solar hover:text-luma-ink'
                  : 'bg-luma-ink border-luma-ink text-luma-paper hover:bg-luma-coral hover:border-luma-coral'
              }`}
            >
              <span>
                {isMenuOpen
                  ? language === 'en' ? 'Close' : 'Cerrar'
                  : language === 'en' ? 'Menu' : 'Menú'}
              </span>
              {/* Icono de dos líneas que se cruza en X */}
              <span className="relative w-3.5 sm:w-4 h-3 flex flex-col justify-between">
                <span
                  className={`block h-[1.75px] w-full bg-current transition-all duration-300 origin-center ${
                    isMenuOpen ? 'rotate-45 translate-y-[5px]' : ''
                  }`}
                />
                <span
                  className={`block h-[1.75px] w-full bg-current transition-all duration-300 origin-center ${
                    isMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Overlay de navegación editorial a pantalla completa */}
      <div
        className={`fixed inset-x-0 top-0 h-dvh z-40 bg-luma-ink text-luma-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-6'
        }`}
      >
        {/* Espaciador superior para el header */}
        <div className="h-[72px] sm:h-20 flex-shrink-0" />

        {/* Área scrollable segura: my-auto evita que el item 01 se recorte arriba */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 md:px-8 flex flex-col">
          <div className="max-w-7xl mx-auto w-full my-auto grid lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-end py-4 sm:py-6">
            {/* Controles móviles arriba para acceso inmediato */}
            <div className="flex sm:hidden items-center justify-between gap-3 pb-3 border-b border-luma-paper/12">
              <LanguageToggle />
              <CartIcon />
            </div>

            <nav className="lg:col-span-9 divide-y divide-luma-paper/12 border-y border-luma-paper/12">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-baseline justify-between gap-3 sm:gap-4 py-3 sm:py-4 md:py-5 transition-colors"
                  style={{
                    transitionDelay: isMenuOpen ? `${idx * 45}ms` : '0ms',
                  }}
                >
                  <div className="flex items-baseline gap-3 sm:gap-7 min-w-0">
                    <span className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] text-luma-solar flex-shrink-0">
                      {item.index}
                    </span>
                    <span className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-luma-paper group-hover:text-luma-coral group-hover:italic transition-all duration-300 leading-tight break-words">
                      {item.label}
                    </span>
                  </div>
                  <HiArrowUpRight className="w-5 h-5 sm:w-7 sm:h-7 text-luma-paper/30 group-hover:text-luma-solar group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0 self-center" />
                </Link>
              ))}
            </nav>

            {/* Contacto directo */}
            <div className="lg:col-span-3 flex flex-col gap-2 text-sm text-luma-paper/70 pt-1 lg:pt-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-luma-solar">
                {language === 'en' ? 'Direct line' : 'Contacto directo'}
              </p>
              <a
                href="mailto:hello@devluma.com.mx"
                className="block text-luma-paper font-semibold hover:text-luma-coral transition-colors break-all"
              >
                hello@devluma.com.mx
              </a>
              <a
                href="tel:5552731980"
                className="block hover:text-luma-solar transition-colors"
              >
                55 5273 1980
              </a>
            </div>
          </div>
        </div>

        {/* Pie del menú overlay */}
        <div className="border-t border-luma-paper/12 px-4 sm:px-5 md:px-8 py-4 sm:py-5 flex-shrink-0">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-luma-paper/55 text-center sm:text-left">
            <span>devluma.com.mx</span>
            <span className="hidden sm:inline">{t.header.address}</span>
          </div>
        </div>
      </div>
    </>
  )
}