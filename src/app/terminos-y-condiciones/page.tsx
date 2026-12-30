'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function TerminosPage() {
  const { language } = useLanguage()

  return (
    <section className="min-h-screen pt-32 pb-24 bg-luma-paper px-5">
      <div className="max-w-4xl mx-auto">
        <div className="pb-10 mb-10 border-b border-luma-line">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            DevLuma · devluma.com.mx
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink">
            {language === 'en' ? 'Terms and Conditions' : 'Términos y condiciones'}
          </h1>
        </div>

        <article className="bg-luma-white border border-luma-ink/15 p-8 md:p-12 space-y-6 text-luma-pine leading-relaxed text-[15px]">
          {language === 'es' ? (
            <>
              <p>Al acceder, navegar o contratar servicios en este sitio web, usted acepta expresamente cumplir con los presentes Términos y Condiciones. Si no está de acuerdo con ellos, absténgase de utilizar el servicio.</p>
              <p>El sitio web ubicado en <strong>devluma.com.mx</strong> (en adelante, el &quot;Sitio&quot;) es operado por GRUPO LISBOA 12 ESTRATEGIAS EN CREATIVIDAD S.A. DE C.V., con domicilio en la Ciudad de México (en adelante, &quot;DevLuma&quot;).</p>
              <p>DevLuma se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento; las actualizaciones entran en vigor desde su publicación en el Sitio.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Capacidad Legal</h2>
              <p>Solo podrán contratar nuestros servicios personas mayores de edad con plena capacidad jurídica o representantes debidamente facultados de una persona moral.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Uso del Sitio</h2>
              <p>El Sitio podrá utilizarse exclusivamente para explorar y contratar servicios de DevLuma. El Usuario se obliga a no emplearlo para fines ilícitos o fraudulentos y a verificar la conexión segura HTTPS.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Servicios Ofertados</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Planes de mantenimiento de sistemas de tecnologías de la información (TI);</li>
                <li>Mantenimiento preventivo y correctivo de equipo de cómputo;</li>
                <li>Consultoría tecnológica personalizada.</li>
              </ol>
              <p>Todos los precios están expresados en pesos mexicanos (MXN) con el IVA desglosado al momento de la compra.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Privacidad y Protección de Datos</h2>
              <p>Los datos personales se tratan conforme al Aviso de Privacidad de DevLuma disponible en el Sitio y no se comparten sin consentimiento salvo requerimiento legal.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Proceso de Compra y Formas de Pago</h2>
              <p>Al seleccionar un plan se genera un resumen con el detalle del servicio y costo total. DevLuma envía confirmación por correo electrónico y acepta tarjetas de crédito y débito mediante pasarela segura sin almacenar información bancaria.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Prohibiciones</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Realizar actividades ilegales o fraudulentas;</li>
                <li>Alterar o dañar el funcionamiento del sitio web;</li>
                <li>Infringir derechos de terceros;</li>
                <li>Difundir software malicioso o contenido ofensivo;</li>
                <li>Suplantar identidad o interferir en compras de otros usuarios.</li>
              </ol>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Propiedad Intelectual</h2>
              <p>Todos los textos, logotipos, diseños y software del Sitio son propiedad de DevLuma o cuentan con licencia de uso. Queda prohibida su reproducción sin autorización escrita.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Soporte Técnico</h2>
              <p>Para dudas técnicas o seguimiento operativo escríbenos a <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a>. Respondemos en un plazo máximo de 48 horas hábiles.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Jurisdicción y Solución de Controversias</h2>
              <p>Cualquier conflicto se resolverá conforme a las leyes mexicanas y, en su caso, ante la Procuraduría Federal del Consumidor (PROFECO) en la vía administrativa.</p>
            </>
          ) : (
            <>
              <p>By accessing, browsing, or contracting services on this website, you agree to comply with these Terms and Conditions.</p>
              <p>The website located at <strong>devluma.com.mx</strong> is operated by GRUPO LISBOA 12 ESTRATEGIAS EN CREATIVIDAD S.A. DE C.V., based in Mexico City (&quot;DevLuma&quot;).</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Legal Capacity &amp; Site Use</h2>
              <p>Only adults with full legal capacity or authorized corporate representatives may contract services. Users must use the Site exclusively for lawful purposes and verify the HTTPS connection.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Services Offered</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Information technology (IT) systems maintenance plans;</li>
                <li>Preventive and corrective computer equipment maintenance;</li>
                <li>Personalized technology consulting.</li>
              </ol>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Privacy, Purchase &amp; Payments</h2>
              <p>Personal data is processed under DevLuma&apos;s Privacy Notice. Card payments are processed securely without storing banking credentials. Order confirmations are sent via email.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Intellectual Property</h2>
              <p>All content, logos, designs, and software on devluma.com.mx belong to DevLuma or are licensed for use. Reproduction without written consent is prohibited.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Technical Support &amp; Jurisdiction</h2>
              <p>For support, email <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a> (response within 48 business hours). Disputes are governed by Mexican law before PROFECO where applicable.</p>
            </>
          )}
        </article>
      </div>
    </section>
  )
}