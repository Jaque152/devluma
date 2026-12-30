'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { HiArrowUpRight } from 'react-icons/hi2'
import toast from 'react-hot-toast'

export default function OptimusConexionPage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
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
    if (!formData.telefono.trim()) newErrors.telefono = language === 'en' ? 'Required' : 'Campo requerido'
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
          asunto: `Optimus Conexión - ${formData.nombre}`,
          mensaje: `Teléfono: ${formData.telefono}\n\n${formData.mensaje}`,
          language,
        }),
      })

      const data = await response.json()
      if (data.success) {
        toast.success(
          language === 'en'
            ? 'Message sent. We will reach out shortly.'
            : 'Mensaje recibido. Nos pondremos en contacto muy pronto.'
        )
        setFormData({ nombre: '', telefono: '', email: '', mensaje: '' })
      } else {
        toast.error(language === 'en' ? 'Error sending message' : 'Error al enviar el mensaje')
      }
    } catch {
      toast.error(language === 'en' ? 'Error sending message' : 'Error al enviar el mensaje')
    } finally {
      setLoading(false)
    }
  }

  const labelClass = 'block text-[11px] font-bold uppercase tracking-[0.18em] text-luma-stone mb-1'

  return (
    <div className="bg-luma-paper min-h-screen">
      {/* Encabezado editorial */}
      <section className="pt-32 pb-14 border-b border-luma-line px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-4">
            {language === 'en' ? 'Home / DevLuma Connection' : 'Inicio / DevLuma Conexión'}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-luma-ink leading-[1.03] max-w-4xl">
            {language === 'en' ? 'Let’s connect your systems' : 'Hablemos de tu operación'}
          </h1>
          <p className="text-luma-stone text-lg max-w-2xl mt-5 leading-relaxed">
            {language === 'en'
              ? 'Tell us what your team needs and we will help you design the right technical plan.'
              : 'Cuéntanos qué necesita tu equipo y te ayudaremos a elegir la solución tecnológica adecuada.'}
          </p>
        </div>
      </section>

      {/* Formulario + panel visual */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto bg-luma-white border border-luma-ink/15 grid lg:grid-cols-12">
          {/* Formulario */}
          <div className="lg:col-span-7 p-8 md:p-14">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-luma-ink mb-2">
              {language === 'en' ? 'Send us a note' : 'Envíanos un mensaje'}
            </h2>
            <p className="text-sm text-luma-stone mb-10">
              {language === 'en' ? 'Or write directly to ' : 'O escríbenos directamente a '}
              <a href="mailto:hello@devluma.com.mx" className="font-semibold text-luma-coral hover:underline">
                hello@devluma.com.mx
              </a>
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className={labelClass}>{language === 'en' ? 'Name' : 'Nombre'}</label>
                  <input
                    type="text"
                    placeholder={language === 'en' ? 'Your full name' : 'Tu nombre completo'}
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className={`input-editorial ${errors.nombre ? 'border-b-red-600' : ''}`}
                  />
                  {errors.nombre && <p className="text-red-600 text-xs mt-1">{errors.nombre}</p>}
                </div>

                <div>
                  <label className={labelClass}>{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                  <input
                    type="tel"
                    placeholder="55 1234 5678"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    className={`input-editorial ${errors.telefono ? 'border-b-red-600' : ''}`}
                  />
                  {errors.telefono && <p className="text-red-600 text-xs mt-1">{errors.telefono}</p>}
                </div>
              </div>

              <div>
                <label className={labelClass}>{language === 'en' ? 'Email' : 'Correo electrónico'}</label>
                <input
                  type="email"
                  placeholder="tu@empresa.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`input-editorial ${errors.email ? 'border-b-red-600' : ''}`}
                />
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className={labelClass}>{language === 'en' ? 'Message' : 'Tu mensaje'}</label>
                <textarea
                  rows={5}
                  placeholder={language === 'en' ? 'Share details about your inquiry...' : 'Compártenos los detalles de tu consulta...'}
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  className={`input-editorial resize-none ${errors.mensaje ? 'border-b-red-600' : ''}`}
                />
                {errors.mensaje && <p className="text-red-600 text-xs mt-1">{errors.mensaje}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-luma-dark px-10 py-4 group">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-luma-paper border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {language === 'en' ? 'Send message' : 'Enviar mensaje'}
                    <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Imagen + tarjeta informativa en tinta */}
          <div className="lg:col-span-5 flex flex-col bg-luma-ink text-luma-paper">
            <div className="relative flex-1 min-h-[300px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?w=700&h=900&fit=crop"
                alt="Contacto DevLuma"
                width={700}
                height={900}
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <div className="p-8 md:p-10 space-y-3 border-t border-luma-solar">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-luma-solar">
                devluma.com.mx
              </span>
              <h3 className="font-display text-2xl font-medium">
                {language === 'en' ? 'We reply fast' : 'Estamos para ayudarte'}
              </h3>
              <p className="text-sm text-luma-paper/75 leading-relaxed">
                {language === 'en'
                  ? 'Average response time under 24 business hours.'
                  : 'Nuestro equipo responde en menos de 24 horas hábiles.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}