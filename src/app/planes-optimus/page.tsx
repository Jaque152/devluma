'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { useCart } from '@/contexts/CartContext'
import { useRouter } from 'next/navigation'
import { FaStar, FaShieldAlt, FaCrown, FaGem, FaCheck } from 'react-icons/fa'
import { HiLightningBolt } from 'react-icons/hi'
import { HiArrowUpRight } from 'react-icons/hi2'
import toast from 'react-hot-toast'
import { useCurrency } from '@/contexts/CurrencyContext'

interface PlanProduct {
  key: string
  name: string
  price: number
  features: string[]
  icon?: React.ReactNode
  highlight?: boolean
}

export default function PlanesOptimusPage() {
  const { t, language } = useLanguage()
  const { addItem } = useCart()
  const router = useRouter()
  const { formatPrice, isLoading } = useCurrency()

  const planesData = t.planes.products as unknown as Record<string, { name: string; price: number; features: string[] }>

  const planes: PlanProduct[] = [
    { key: 'minisafe', ...planesData.minisafe, icon: <FaShieldAlt className="w-4 h-4" /> },
    { key: 'nanoprotect', ...planesData.nanoprotect, icon: <HiLightningBolt className="w-4 h-4" /> },
    { key: 'essentials', ...planesData.essentials, icon: <FaStar className="w-4 h-4" /> },
    { key: 'guardian', ...planesData.guardian, icon: <FaShieldAlt className="w-4 h-4" /> },
    { key: 'optimussafe', ...planesData.optimussafe, icon: <FaShieldAlt className="w-4 h-4" /> },
    { key: 'inicial', ...planesData.inicial, icon: <FaStar className="w-4 h-4" /> },
    { key: 'protege', ...planesData.protege, icon: <FaShieldAlt className="w-4 h-4" /> },
    { key: 'seguro', ...planesData.seguro, icon: <FaShieldAlt className="w-4 h-4" /> },
    { key: 'conecta', ...planesData.conecta, icon: <HiLightningBolt className="w-4 h-4" /> },
    { key: 'optimiza', ...planesData.optimiza, icon: <FaStar className="w-4 h-4" /> },
    { key: 'corporativo', ...planesData.corporativo, icon: <FaCrown className="w-4 h-4" /> },
    { key: 'titanium', ...planesData.titanium, icon: <FaGem className="w-4 h-4" /> },
    { key: 'platino', ...planesData.platino, icon: <FaCrown className="w-4 h-4" />, highlight: true },
    { key: 'zafiro', ...planesData.zafiro, icon: <FaGem className="w-4 h-4" /> },
    { key: 'diamante', ...planesData.diamante, icon: <FaGem className="w-4 h-4" />, highlight: true },
    { key: 'obsidiana', ...planesData.obsidiana, icon: <FaCrown className="w-4 h-4" />, highlight: true },
  ]

  const handleAddToCart = (plan: PlanProduct) => {
    addItem({
      productKey: plan.key,
      name: plan.name,
      price: plan.price,
      features: plan.features,
      quantity: 1,
    })
    toast.success(language === 'en' ? `${plan.name} added to cart!` : `¡${plan.name} agregado al carrito!`)
    router.push('/carrito')
  }

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Encabezado editorial */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
              {t.planes.breadcrumb.replace(/\//g, ' / ')}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-luma-ink leading-[1.03]">
              {t.planes.title}
            </h1>
            <p className="text-luma-coral font-semibold text-lg mt-4">{t.planes.subtitle}</p>
          </div>
          <div className="lg:col-span-4 space-y-2 lg:text-right">
            <h2 className="font-display text-xl font-semibold text-luma-ink">{t.planes.title2}</h2>
            <p className="text-luma-stone text-sm leading-relaxed">{t.planes.description}</p>
          </div>
        </div>
      </section>

      {/* Catálogo de planes en retícula */}
      <section className="section-padding px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {planes.map((plan, index) => (
            <div
              key={plan.key}
              className={`group flex flex-col justify-between p-8 border transition-all duration-300 hover:-translate-y-1 ${
                plan.highlight
                  ? 'bg-luma-ink text-luma-paper border-luma-ink shadow-xl'
                  : 'bg-luma-white text-luma-ink border-luma-ink/15 hover:border-luma-coral'
              }`}
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        plan.highlight
                          ? 'bg-luma-solar text-luma-ink'
                          : 'bg-luma-paper border border-luma-line text-luma-coral'
                      }`}
                    >
                      {plan.icon}
                    </span>
                    <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
                  </div>

                  {plan.highlight && (
                    <span className="bg-luma-coral text-white text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1">
                      Popular
                    </span>
                  )}
                </div>

                {/* Precio */}
                <div className={`pb-6 mb-6 border-b ${plan.highlight ? 'border-luma-paper/15' : 'border-luma-line'}`}>
                  <span className={`font-display text-4xl font-semibold ${plan.highlight ? 'text-luma-solar' : 'text-luma-ink'}`}>
                    {isLoading ? '...' : formatPrice(plan.price)}
                  </span>
                  <span className={`text-xs uppercase tracking-wider ml-2 ${plan.highlight ? 'text-luma-paper/60' : 'text-luma-stone'}`}>
                    {t.planes.iva}
                  </span>
                </div>

                {/* Características */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <FaCheck className={`w-3.5 h-3.5 mt-1 flex-shrink-0 ${plan.highlight ? 'text-luma-solar' : 'text-luma-coral'}`} />
                      <span className={plan.highlight ? 'text-luma-paper/85' : 'text-luma-stone'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleAddToCart(plan)}
                className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                  plan.highlight
                    ? 'bg-luma-coral hover:bg-luma-solar text-white hover:text-luma-ink'
                    : 'bg-luma-ink hover:bg-luma-coral text-luma-paper'
                }`}
              >
                {t.planes.cta}
                <HiArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Sección Plan Personalizado */}
      <section className="bg-luma-coral text-white py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-luma-solar text-luma-ink text-xs font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 mb-5">
              {t.planes.personalizado.title}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mb-4 leading-tight">
              {t.planes.personalizado.description}
            </h2>
            <p className="text-white/85 text-lg max-w-2xl mx-auto">
              {t.planes.personalizado.subdescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-luma-white text-luma-ink p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold mb-2">{t.planes.personalizado.hasQuote}</h3>
                <p className="text-luma-stone text-sm mb-6">{t.planes.personalizado.hasQuoteDescription}</p>
              </div>
              <Link href="/plan-a-la-medida" className="btn-luma-dark w-full">
                {t.planes.personalizado.payment}
                <HiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-luma-ink text-luma-paper p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold mb-2">{t.planes.personalizado.noQuote}</h3>
                <p className="text-luma-paper/75 text-sm mb-6">{t.planes.personalizado.noQuoteDescription}</p>
              </div>
              <Link
                href="/#contacto"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full border border-luma-paper/40 hover:bg-luma-solar hover:border-luma-solar hover:text-luma-ink font-semibold text-sm transition-colors"
              >
                {t.planes.personalizado.contact}
                <HiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}