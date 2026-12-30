'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageToggle() {
  const { t, toggleLanguage } = useLanguage()

  return (
    <button
      onClick={toggleLanguage}
      className="h-9 sm:h-10 px-3.5 rounded-full bg-luma-white border border-luma-ink/20 text-luma-ink hover:bg-luma-ink hover:text-luma-paper hover:border-luma-ink transition-colors duration-250 text-[11px] font-bold uppercase tracking-[0.16em] cursor-pointer"
      aria-label="Toggle language"
    >
      {t.header.language}
    </button>
  )
}