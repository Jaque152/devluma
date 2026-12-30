'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function PoliticaReembolsoPage() {
  const { language } = useLanguage()

  return (
    <section className="min-h-screen pt-32 pb-24 bg-luma-paper px-5">
      <div className="max-w-4xl mx-auto">
        <div className="pb-10 mb-10 border-b border-luma-line">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            DevLuma · devluma.com.mx
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink">
            {language === 'en' ? 'Refund Policy' : 'Política de reembolso'}
          </h1>
        </div>

        <article className="bg-luma-white border border-luma-ink/15 p-8 md:p-12 space-y-6 text-luma-pine leading-relaxed text-[15px]">
          {language === 'es' ? (
            <>
              <p>En DevLuma nos comprometemos a brindar servicios de calidad en mantenimiento de sistemas TI, mantenimiento de equipo de cómputo y consultoría tecnológica. Sabemos que pueden surgir imprevistos, por lo que hemos establecido la siguiente política para garantizar claridad, transparencia y una buena relación con nuestros clientes.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Servicios contratados</h2>
              <p>Los servicios que ofrecemos son contratados a través de devluma.com.mx, donde el cliente selecciona el plan que más se ajuste a sus necesidades, realiza el pago y recibe una confirmación por correo electrónico. Todos los precios están en pesos mexicanos (MXN) e incluyen el IVA desglosado.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Casos en los que aplica un reembolso</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Cuando el servicio contratado no haya sido prestado por causas imputables a DevLuma.</li>
                <li>Si el cliente cancela el servicio antes de su ejecución y con al menos 48 horas de anticipación a la fecha pactada para su inicio.</li>
                <li>En caso de errores en el cobro o duplicidad de pago comprobada.</li>
                <li>Si por razones técnicas o logísticas DevLuma no puede prestar el servicio y no se logra una reprogramación viable para el cliente.</li>
              </ol>
              <p>En estos casos, envía un correo a <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a> con el asunto &quot;Aplicación de Política de Reembolso&quot;, indicando tu nombre completo, referencia de pago y comprobante del cargo.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Casos en los que no aplica reembolso</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Cuando el servicio ya haya sido prestado total o parcialmente a plena satisfacción.</li>
                <li>Si el cliente no se presenta, no responde o impide la ejecución del servicio por causas ajenas a DevLuma.</li>
                <li>Cuando la solicitud de reembolso se realice fuera del plazo de 5 días hábiles posteriores a la fecha de compra o cancelación.</li>
                <li>Por inconformidad subjetiva si el servicio fue entregado conforme a lo contratado.</li>
              </ol>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Procedimiento y plazos</h2>
              <p>Una vez recibida la solicitud completa, DevLuma evaluará el caso entre 5 y 7 días hábiles. Si procede, el reembolso se efectuará dentro de los 7 a 10 días hábiles siguientes en la cuenta utilizada para el pago.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Facturación y reembolsos</h2>
              <p>Si ya se emitió factura fiscal y se autoriza el reembolso, será necesario emitir la nota de crédito correspondiente antes de procesar la devolución.</p>
            </>
          ) : (
            <>
              <p>At DevLuma we are committed to providing quality IT systems maintenance, computer equipment care, and technology consulting. This policy ensures clarity and transparency if unforeseen events arise.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Contracted Services</h2>
              <p>Services are purchased on devluma.com.mx with prices in Mexican pesos (MXN) and broken down VAT.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Cases in Which a Refund Applies</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>When the contracted service was not provided due to causes attributable to DevLuma.</li>
                <li>If the client cancels at least 48 hours before the agreed start date.</li>
                <li>Billing errors or proven duplicate charges.</li>
                <li>If DevLuma cannot deliver the service and no viable rescheduling is possible.</li>
              </ol>
              <p>Please email <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a> with subject &quot;Refund Policy Application&quot; including your full name, order reference, and proof of charge.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Cases in Which a Refund Does Not Apply</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>When the service has already been delivered in full or part satisfactorily.</li>
                <li>When the client prevents execution for reasons outside DevLuma&apos;s control.</li>
                <li>Requests submitted more than 5 business days after purchase or cancellation.</li>
                <li>Subjective disagreement when delivery matched the contracted scope.</li>
              </ol>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Procedure and Timeframes</h2>
              <p>DevLuma reviews complete requests within 5 to 7 business days. Approved refunds are processed within 7 to 10 business days to the original payment method.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Invoicing and Refunds</h2>
              <p>Where a tax invoice has already been issued, a corresponding credit note is required before refund execution.</p>
            </>
          )}
        </article>
      </div>
    </section>
  )
}