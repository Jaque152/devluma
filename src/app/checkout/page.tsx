'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { useCart, getTranslatedProductName } from '@/contexts/CartContext'
import { useRouter } from 'next/navigation'
import { FaLock, FaCreditCard } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useCurrency } from '@/contexts/CurrencyContext'

interface FormData {
  nombre: string
  apellidos: string
  empresa: string
  pais: string
  direccion: string
  interior: string
  ciudad: string
  estado: string
  codigoPostal: string
  telefono: string
  email: string
  nombreTarjeta: string
  numeroTarjeta: string
  fechaTarjeta: string
  cvv: string
}

export default function CheckoutPage() {
  const { t, language } = useLanguage()
  const { items, subtotal, iva, total, clearCart } = useCart()
  const { currency, exchangeRate, formatPrice, convertPrice, isLoading } = useCurrency()
  const router = useRouter()

  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellidos: '',
    empresa: '',
    pais: 'México',
    direccion: '',
    interior: '',
    ciudad: '',
    estado: 'Ciudad de México',
    codigoPostal: '',
    telefono: '',
    email: '',
    nombreTarjeta: '',
    numeroTarjeta: '',
    fechaTarjeta: '',
    cvv: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 16)
    return numbers.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 4)
    if (numbers.length > 2) {
      return numbers.slice(0, 2) + '/' + numbers.slice(2)
    }
    return numbers
  }

  const handleChange = (field: keyof FormData, value: string) => {
    if (field === 'numeroTarjeta') {
      setFormData({ ...formData, [field]: formatCardNumber(value) })
    } else if (field === 'fechaTarjeta') {
      setFormData({ ...formData, [field]: formatExpiry(value) })
    } else {
      setFormData({ ...formData, [field]: value })
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}
    const requiredFields: (keyof FormData)[] = [
      'nombre', 'apellidos', 'pais', 'direccion', 'estado', 'codigoPostal',
      'telefono', 'email', 'nombreTarjeta', 'numeroTarjeta', 'fechaTarjeta', 'cvv'
    ]

    requiredFields.forEach(field => {
      if (!formData[field].trim()) {
        newErrors[field] = language === 'en' ? 'Required field' : 'Campo requerido'
      }
    })

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = language === 'en' ? 'Invalid email' : 'Email inválido'
    }

    if (formData.numeroTarjeta.replace(/\s/g, '').length < 16) {
      newErrors.numeroTarjeta = language === 'en' ? 'Invalid card number' : 'Número de tarjeta inválido'
    }

    if (formData.fechaTarjeta.length < 5) {
      newErrors.fechaTarjeta = language === 'en' ? 'Invalid date' : 'Fecha inválida'
    }

    if (formData.cvv.length < 3) {
      newErrors.cvv = language === 'en' ? 'Invalid CVV' : 'CVV inválido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const amountToCharge = convertPrice(total).toFixed(2)
      const response = await fetch('/api/procesar-pago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombreTarjeta: formData.nombreTarjeta,
          numeroTarjeta: formData.numeroTarjeta.replace(/\s/g, ''),
          fechaTarjeta: formData.fechaTarjeta,
          cvv: formData.cvv,
          monto: amountToCharge,
          currency: currency,
          nombre: formData.nombre,
          apellidos: formData.apellidos,
          email: formData.email,
          direccion: formData.direccion,
          poblacion: formData.ciudad,
          region: formData.estado,
          codigoPostal: formData.codigoPostal,
          telefono: formData.telefono,
        }),
      })

      const data = await response.json()

      if (data.success) {
        await fetch('/api/enviar-correo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: formData.email,
            currency: currency,
            exchangeRate: exchangeRate,
            orderData: {
              nombre: `${formData.nombre} ${formData.apellidos}`,
              productos: items.map(item => ({
                nombre: getTranslatedProductName(item.productKey, item.isCustom, item.name, t),
                sku: item.productKey || 'CUSTOM',
                precio: item.price,
                cantidad: item.quantity,
              })),
              subtotal,
              descuento: 0,
              impuesto: iva,
              total,
              transactionId: data.transactionId,
              cupon: '',
            },
            language,
          }),
        })

        clearCart()
        router.push(`/compra-exitosa?transactionId=${data.transactionId}&total=${amountToCharge}&currency=${currency}`)
      } else {
        toast.error(data.message || (language === 'en' ? 'Payment failed' : 'Pago rechazado'))
      }
    } catch {
      toast.error(language === 'en' ? 'Error processing payment' : 'Error procesando el pago')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-luma-paper flex items-center justify-center px-5">
        <div className="max-w-lg w-full bg-luma-white border border-luma-ink/15 p-10 text-center">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-luma-ink mb-3">
            {language === 'en' ? 'Your cart is empty' : 'Tu carrito está vacío'}
          </h1>
          <p className="text-luma-stone mb-8">
            {language === 'en'
              ? 'Choose a plan before proceeding to checkout.'
              : 'Selecciona un plan antes de finalizar tu compra.'}
          </p>
          <Link href="/planes-optimus" className="btn-luma-dark">
            {language === 'en' ? 'View plans' : 'Ver planes'}
          </Link>
        </div>
      </section>
    )
  }

  const labelClass = 'block text-[11px] font-bold uppercase tracking-[0.16em] text-luma-stone mb-1'

  return (
    <div className="bg-luma-paper min-h-screen pt-28 pb-24">
      {/* Cabecera editorial + pasos */}
      <section className="max-w-7xl mx-auto px-5 pb-10 border-b border-luma-line">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-2">
              DevLuma · {language === 'en' ? 'Secure checkout' : 'Pago seguro'}
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-luma-ink leading-tight">
              {t.checkout.title}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em]">
            <Link href="/carrito" className="text-luma-stone hover:text-luma-coral transition-colors">
              01 {language === 'en' ? 'Cart' : 'Carrito'}
            </Link>
            <span className="text-luma-line">/</span>
            <span className="text-luma-ink border-b-2 border-luma-coral pb-1">
              02 {language === 'en' ? 'Checkout' : 'Pago'}
            </span>
            <span className="text-luma-line">/</span>
            <span className="text-luma-stone">
              03 {language === 'en' ? 'Done' : 'Listo'}
            </span>
          </div>
        </div>
      </section>

      {/* Formulario + Resumen */}
      <section className="max-w-7xl mx-auto px-5 pt-10">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Hoja de formulario */}
            <div className="lg:col-span-8 space-y-8">
              {/* Bloque 01: Facturación */}
              <div className="bg-luma-white border border-luma-ink/15 p-7 md:p-10">
                <div className="flex items-baseline gap-4 pb-5 border-b border-luma-line mb-8">
                  <span className="font-display text-2xl text-luma-coral">01</span>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-luma-ink">
                    {t.checkout.billing}
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                  <div>
                    <label className={labelClass}>* {t.checkout.name}</label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => handleChange('nombre', e.target.value)}
                      className={`input-editorial ${errors.nombre ? 'border-b-red-600' : ''}`}
                    />
                    {errors.nombre && <p className="text-red-600 text-xs mt-1">{errors.nombre}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.lastname}</label>
                    <input
                      type="text"
                      value={formData.apellidos}
                      onChange={(e) => handleChange('apellidos', e.target.value)}
                      className={`input-editorial ${errors.apellidos ? 'border-b-red-600' : ''}`}
                    />
                    {errors.apellidos && <p className="text-red-600 text-xs mt-1">{errors.apellidos}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t.checkout.company}{' '}
                      <span className="normal-case font-normal">({t.checkout.companyOptional})</span>
                    </label>
                    <input
                      type="text"
                      value={formData.empresa}
                      onChange={(e) => handleChange('empresa', e.target.value)}
                      className="input-editorial"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.country}</label>
                    <select
                      value={formData.pais}
                      onChange={(e) => handleChange('pais', e.target.value)}
                      className="input-editorial bg-luma-white"
                    >
                      <option value="México">México</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>* {t.checkout.address}</label>
                    <input
                      type="text"
                      placeholder="Ej. Av. Reforma 123"
                      value={formData.direccion}
                      onChange={(e) => handleChange('direccion', e.target.value)}
                      className={`input-editorial ${errors.direccion ? 'border-b-red-600' : ''}`}
                    />
                    {errors.direccion && <p className="text-red-600 text-xs mt-1">{errors.direccion}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>{t.checkout.interior}</label>
                    <input
                      type="text"
                      placeholder="Ej. Depto 402"
                      value={formData.interior}
                      onChange={(e) => handleChange('interior', e.target.value)}
                      className="input-editorial"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>{t.checkout.city}</label>
                    <input
                      type="text"
                      value={formData.ciudad}
                      onChange={(e) => handleChange('ciudad', e.target.value)}
                      className="input-editorial"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.state}</label>
                    <select
                      value={formData.estado}
                      onChange={(e) => handleChange('estado', e.target.value)}
                      className="input-editorial bg-luma-white"
                    >
                      <option value="Ciudad de México">Ciudad de México</option>
                      <option value="Estado de México">Estado de México</option>
                      <option value="Nuevo León">Nuevo León</option>
                      <option value="Jalisco">Jalisco</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.postal}</label>
                    <input
                      type="text"
                      value={formData.codigoPostal}
                      onChange={(e) => handleChange('codigoPostal', e.target.value)}
                      className={`input-editorial ${errors.codigoPostal ? 'border-b-red-600' : ''}`}
                    />
                    {errors.codigoPostal && <p className="text-red-600 text-xs mt-1">{errors.codigoPostal}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.phone}</label>
                    <input
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => handleChange('telefono', e.target.value)}
                      className={`input-editorial ${errors.telefono ? 'border-b-red-600' : ''}`}
                    />
                    {errors.telefono && <p className="text-red-600 text-xs mt-1">{errors.telefono}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.email}</label>
                    <input
                      type="email"
                      placeholder="tu@empresa.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`input-editorial ${errors.email ? 'border-b-red-600' : ''}`}
                    />
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* Bloque 02: Pago */}
              <div className="bg-luma-white border border-luma-ink/15 p-7 md:p-10">
                <div className="flex items-baseline gap-4 pb-5 border-b border-luma-line mb-4">
                  <span className="font-display text-2xl text-luma-coral">02</span>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-luma-ink">
                    {t.checkout.payment}
                  </h2>
                </div>
                <p className="text-luma-stone text-sm mb-8">{t.checkout.paymentDescription}</p>

                <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="md:col-span-2">
                    <label className={labelClass}>* {t.checkout.cardholder}</label>
                    <input
                      type="text"
                      placeholder={language === 'en' ? 'As it appears on the card' : 'Como aparece en la tarjeta'}
                      value={formData.nombreTarjeta}
                      onChange={(e) => handleChange('nombreTarjeta', e.target.value)}
                      className={`input-editorial ${errors.nombreTarjeta ? 'border-b-red-600' : ''}`}
                    />
                    {errors.nombreTarjeta && <p className="text-red-600 text-xs mt-1">{errors.nombreTarjeta}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>* {t.checkout.cardNumber}</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={formData.numeroTarjeta}
                      onChange={(e) => handleChange('numeroTarjeta', e.target.value)}
                      maxLength={19}
                      className={`input-editorial font-mono tracking-wider ${errors.numeroTarjeta ? 'border-b-red-600' : ''}`}
                    />
                    {errors.numeroTarjeta && <p className="text-red-600 text-xs mt-1">{errors.numeroTarjeta}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.expiry}</label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      value={formData.fechaTarjeta}
                      onChange={(e) => handleChange('fechaTarjeta', e.target.value)}
                      maxLength={5}
                      className={`input-editorial font-mono ${errors.fechaTarjeta ? 'border-b-red-600' : ''}`}
                    />
                    {errors.fechaTarjeta && <p className="text-red-600 text-xs mt-1">{errors.fechaTarjeta}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>* {t.checkout.cvc}</label>
                    <input
                      type="password"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) => handleChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                      maxLength={4}
                      className={`input-editorial font-mono ${errors.cvv ? 'border-b-red-600' : ''}`}
                    />
                    {errors.cvv && <p className="text-red-600 text-xs mt-1">{errors.cvv}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Recibo sticky en tinta profunda */}
            <aside className="lg:col-span-4 bg-luma-ink text-luma-paper p-7 md:p-8 lg:sticky lg:top-28">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-luma-solar pb-5 border-b border-luma-paper/15 mb-5">
                {t.checkout.summary}
              </h2>

              <div className="divide-y divide-luma-paper/12 mb-6">
                {items.map((item) => {
                  const translatedName = getTranslatedProductName(item.productKey, item.isCustom, item.name, t)
                  return (
                    <div key={item.cartItemId} className="py-3.5 text-sm flex justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-semibold text-luma-paper">{translatedName}</p>
                        <p className="text-xs text-luma-paper/60 mt-0.5">
                          {item.quantity} × {isLoading ? '...' : formatPrice(item.price)}
                        </p>
                      </div>
                      <p className="font-semibold text-luma-solar flex-shrink-0">
                        {isLoading ? '...' : formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  )
                })}
              </div>

              <div className="border-t border-luma-paper/15 pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-luma-paper/75">
                  <span>{t.cart.subtotal}</span>
                  <span>{isLoading ? '...' : formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-luma-paper/75">
                  <span>{language === 'en' ? 'VAT' : 'IVA'}</span>
                  <span>{isLoading ? '...' : formatPrice(iva)}</span>
                </div>
                <div className="border-t border-luma-paper/15 pt-4 flex justify-between items-baseline">
                  <span className="text-xs font-bold uppercase tracking-[0.18em]">
                    Total
                  </span>
                  <span className="font-display text-3xl font-semibold text-luma-solar">
                    {isLoading ? '...' : formatPrice(total)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-7 bg-luma-coral hover:bg-luma-solar text-white hover:text-luma-ink rounded-full py-4 font-bold text-sm uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <FaLock className="w-3.5 h-3.5" />
                    {t.checkout.pay}
                  </>
                )}
              </button>

              <div className="mt-7 pt-6 border-t border-luma-paper/12 text-center space-y-3">
                <div className="flex items-center justify-center gap-2 text-luma-paper/65 text-xs">
                  <FaCreditCard className="w-3.5 h-3.5 text-luma-solar" />
                  <span>{t.checkout.secure}</span>
                </div>
                <div className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2">
                  <img
                    src="/logo-octano-2.png"
                    alt="Octano Payments"
                    className="h-7 w-auto object-contain"
                  />
                </div>
              </div>
            </aside>
          </div>
        </form>
      </section>
    </div>
  )
}