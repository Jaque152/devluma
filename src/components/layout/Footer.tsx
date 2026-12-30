'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-luma-ink text-luma-paper pt-20 pb-10 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Wordmark monumental */}
        <div className="pb-14 border-b border-luma-paper/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Link href="/" className="font-display font-bold text-6xl sm:text-7xl md:text-8xl tracking-tight leading-none">
            DevLuma<span className="text-luma-coral">.</span>
          </Link>
          <p className="text-luma-paper/70 text-sm max-w-sm leading-relaxed">
            {t.footer.description}
          </p>
        </div>

        {/* Grilla de 3 columnas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-14 border-b border-luma-paper/15 text-sm">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-solar mb-4">
              {t.footer.contact}
            </h3>
            <p className="text-luma-paper/70 leading-relaxed">
              CALLE GENERAL JUAN CANO 87 INT 100, SAN MIGUEL CHAPULTEPEC II SECC, C.P.11850, CIUDAD DE MÉXICO
            </p>
            <p>
              <a href="tel:5552731980" className="text-luma-paper hover:text-luma-coral transition-colors font-medium">
                55 5273 1980
              </a>
            </p>
            <p>
              <a href="mailto:hello@devluma.com.mx" className="text-luma-paper hover:text-luma-coral transition-colors font-medium">
                hello@devluma.com.mx
              </a>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-solar mb-4">
              {t.footer.links}
            </h3>
            <ul className="space-y-2.5 text-luma-paper/75">
              <li>
                <Link href="/" className="hover:text-luma-coral transition-colors">{t.footer.dashboard}</Link>
              </li>
              <li>
                <Link href="/equipo-optimus" className="hover:text-luma-coral transition-colors">{t.footer.equipo}</Link>
              </li>
              <li>
                <Link href="/soluciones-digitales" className="hover:text-luma-coral transition-colors">{t.footer.soluciones}</Link>
              </li>
              <li>
                <Link href="/planes-optimus" className="hover:text-luma-coral transition-colors">{t.footer.planes}</Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-solar mb-4">
              devluma.com.mx
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-14 h-9 bg-luma-paper flex items-center justify-center p-1.5">
                <Image src="/mastercard.svg" alt="Mastercard" width={44} height={28} className="object-contain" />
              </div>
              <div className="w-14 h-9 bg-luma-paper flex items-center justify-center p-1.5">
                <Image src="/visa.svg" alt="Visa" width={44} height={28} className="object-contain" />
              </div>
            </div>
          </div>
        </div>

        {/* Barra legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-luma-paper/60">
          <p>{t.footer.rights} © {currentYear}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/aviso-de-privacidad" className="hover:text-luma-coral transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terminos-y-condiciones" className="hover:text-luma-coral transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/politica-de-reembolso" className="hover:text-luma-coral transition-colors">
              {t.footer.refund}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}