'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { HiArrowUpRight } from 'react-icons/hi2'
import toast from 'react-hot-toast'

export default function ContactForm() {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}
    if (!formData.nombre.trim()) newErrors.nombre = language === 'en' ? 'Required' : 'Campo requerido'
    if (!formData.email.trim()) {
      newErrors.email = language === 'en' ? 'Required' : 'Campo requerido'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = language === 'en' ? 'Invalid email' : 'Email inválido'
    }
    if (!formData.mensaje.trim()) newErrors.mensaje = language === 'en' ? 'Required' : 'Campo requerido'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    try {
      const response = await fetch('/api/enviar-correo-contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre,
          email: formData.email,
          asunto: formData.asunto || 'Sin asunto',
          mensaje: formData.mensaje,
          language,
        }),
      })

      const data = await response.json()
      if (data.success) {
        toast.success(t.home.contact.success)
        setFormData({ nombre: '', email: '', asunto: '', mensaje: '' })
      } else {
        toast.error(language === 'en' ? 'Error sending message' : 'Error al enviar el mensaje')
      }
    } catch {
      toast.error(language === 'en' ? 'Error sending message' : 'Error al enviar el mensaje')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section-padding bg-luma-paper">
      <div className="max-w-7xl mx-auto bg-luma-white border border-luma-ink/15">
        {/* Tira superior de contacto */}
        <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-luma-line border-b border-luma-line text-xs uppercase tracking-[0.16em]">
          <div className="p-6">
            <span className="text-luma-stone block mb-1">Correo directo</span>
            <a href="mailto:hello@devluma.com.mx" className="font-bold text-luma-ink hover:text-luma-coral transition-colors">
              hello@devluma.com.mx
            </a>
          </div>
          <div className="p-6">
            <span className="text-luma-stone block mb-1">Teléfono</span>
            <a href="tel:5552731980" className="font-bold text-luma-ink hover:text-luma-coral transition-colors">
              55 5273 1980
            </a>
          </div>
          <div className="p-6">
            <span className="text-luma-stone block mb-1">Respuesta</span>
            <span className="font-bold text-luma-coral">
              {language === 'en' ? 'Under 24 business hours' : 'Menos de 24 h hábiles'}
            </span>
          </div>
        </div>

        {/* Cuerpo: formulario minimalista + foto */}
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 md:p-14">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink mb-3">
              {t.home.contact.title}
            </h2>
            <p className="text-luma-stone mb-10">
              {language === 'en'
                ? 'Write to us with your challenge and our specialists will reach back with a clear next step.'
                : 'Cuéntanos qué necesitas resolver y te responderemos con una propuesta clara.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-luma-stone block mb-1">
                    {t.home.contact.name}
                  </label>
                  <input
                    type="text"
                    placeholder={t.home.contact.name}
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className={`input-editorial ${errors.nombre ? 'border-b-red-600' : ''}`}
                  />
                  {errors.nombre && <p className="text-red-600 text-xs mt-1.5">{errors.nombre}</p>}
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-luma-stone block mb-1">
                    {t.home.contact.email}
                  </label>
                  <input
                    type="email"
                    placeholder="tu@empresa.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`input-editorial ${errors.email ? 'border-b-red-600' : ''}`}
                  />
                  {errors.email && <p className="text-red-600 text-xs mt-1.5">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-luma-stone block mb-1">
                  {t.home.contact.message}
                </label>
                <textarea
                  placeholder={t.home.contact.message}
                  rows={4}
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  className={`input-editorial resize-none ${errors.mensaje ? 'border-b-red-600' : ''}`}
                />
                {errors.mensaje && <p className="text-red-600 text-xs mt-1.5">{errors.mensaje}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-luma-dark px-10 py-4 group">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-luma-paper border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {t.home.contact.submit}
                    <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 relative min-h-[360px] bg-luma-cream overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=700&h=900&fit=crop"
              alt="Contacto DevLuma"
              width={700}
              height={900}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}