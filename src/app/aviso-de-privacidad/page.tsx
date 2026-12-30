'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function AvisoPrivacidadPage() {
  const { language } = useLanguage()

  return (
    <section className="min-h-screen pt-32 pb-24 bg-luma-paper px-5">
      <div className="max-w-4xl mx-auto">
        <div className="pb-10 mb-10 border-b border-luma-line">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-luma-coral mb-3">
            DevLuma · devluma.com.mx
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-luma-ink">
            {language === 'en' ? 'Privacy Notice' : 'Aviso de privacidad'}
          </h1>
        </div>

        <article className="bg-luma-white border border-luma-ink/15 p-8 md:p-12 space-y-6 text-luma-pine leading-relaxed text-[15px]">
          {language === 'es' ? (
            <>
              <p>
                En cumplimiento con lo establecido por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, GRUPO LISBOA 12 ESTRATEGIAS EN CREATIVIDAD S.A. DE C.V. (en lo sucesivo, &quot;DevLuma&quot;), con domicilio en la Ciudad de México y correo electrónico{' '}
                <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a>, es el responsable del uso y protección de los datos que usted, como titular, nos proporciona de manera voluntaria, ya que en DevLuma estamos comprometidos al tratamiento legítimo, controlado e informado de los datos personales de nuestros usuarios cuando utilizan nuestros servicios.
              </p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Datos personales que recabamos</h2>
              <p>Para el correcto funcionamiento de nuestros servicios y la gestión adecuada de nuestra relación con usted, recabamos los siguientes datos personales:</p>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Nombre completo</li>
                <li>Número telefónico</li>
                <li>Correo electrónico</li>
                <li>Domicilio</li>
              </ol>
              <p>Estos datos pueden ser recabados a través de nuestro sitio web, formularios electrónicos, comunicación directa o medios digitales de contacto. No solicitamos ni tratamos datos personales sensibles, ni de personas que no sean mayores de edad.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Finalidades del tratamiento</h2>
              <p>Sus datos personales serán tratados en los principios de licitud, consentimiento, información, calidad, finalidad, lealtad, proporcionalidad, y responsabilidad en términos de la LFPDPPP. Por lo anterior, sus datos personales serán utilizados exclusivamente para proporcionarle el tratamiento adecuado de acuerdo con lo siguiente:</p>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Registrar y dar seguimiento a contrataciones de servicios y beneficios.</li>
                <li>Para mantener contacto directo con usted y estar en posibilidad de darle seguimiento continuo en la emisión de sus CFDI, así como respuesta y atención oportuna en relación a los mismos.</li>
                <li>Cumplir con obligaciones derivadas de una relación jurídica presente o futura.</li>
                <li>Brindar atención técnica, seguimiento postventa y soporte al cliente.</li>
                <li>Para fines administrativos de la empresa.</li>
                <li>Para efectos de análisis y planeación estratégica.</li>
              </ol>
              <p>De forma adicional, utilizaremos sus datos para finalidades secundarias, que nos ayudan a mejorar su experiencia como cliente:</p>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Envío de promociones, encuestas de satisfacción, actualizaciones de servicios o noticias de interés tecnológico.</li>
                <li>Invitaciones a eventos, cursos o nuevos lanzamientos de productos o servicios relacionados.</li>
              </ol>
              <p>En caso de que no desee que sus datos personales se utilicen para los fines secundarios por favor indíquenoslo al correo: <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a>.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Transferencia de datos</h2>
              <p>DevLuma no realiza transferencias de sus datos personales a terceros, salvo cuando exista un requerimiento legal de alguna autoridad competente, o cuando dicha transferencia sea necesaria para cumplir con nuestras obligaciones contractuales con usted. Antes de transferirles información a estos proveedores, nos aseguramos de firmar contratos que obliguen a estas empresas a proteger los datos personales de nuestros usuarios.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Ejercicio de Derechos ARCO</h2>
              <p>Usted tiene derecho a ejercer, en todo momento, sus derechos de Acceso, Rectificación, Cancelación u Oposición (ARCO) respecto al uso de sus datos personales.</p>
              <p>Para ejercer dichos derechos, deberá enviar una solicitud al correo electrónico <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a> con la siguiente información:</p>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Nombre completo del titular</li>
                <li>Especificación clara del derecho que desea ejercer</li>
                <li>Correo electrónico o medio para comunicar la respuesta</li>
                <li>Copia simple de su identificación oficial (INE, pasaporte u otra válida)</li>
              </ol>
              <p>Una vez recibida la solicitud completa, responderemos en un plazo máximo de 20 días hábiles.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Medios para limitar el uso o divulgación de sus datos</h2>
              <p>Si desea dejar de recibir correos electrónicos promocionales o limitar el uso de sus datos para fines mercadotécnicos, puede enviar su solicitud directamente a: <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a>.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Seguridad de la información</h2>
              <p>DevLuma ha adoptado las medidas de seguridad físicas, técnicas y administrativas necesarias para proteger su información personal contra daño, pérdida, alteración, destrucción o el uso, acceso o tratamiento no autorizado. La información transmitida al contratar servicios en línea viaja cifrada mediante protocolo SSL.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Cambios al Aviso de Privacidad</h2>
              <p>Este Aviso de Privacidad puede ser modificado en cualquier momento, derivado de actualizaciones legales, políticas internas o nuevos servicios. El Aviso modificado será publicado en devluma.com.mx indicando siempre la fecha de última actualización.</p>
            </>
          ) : (
            <>
              <p>
                In compliance with the provisions of the Federal Law on Protection of Personal Data Held by Private Parties, GRUPO LISBOA 12 ESTRATEGIAS EN CREATIVIDAD S.A. DE C.V. (hereinafter &quot;DevLuma&quot;), with address in Mexico City and email{' '}
                <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a>, is responsible for the use and protection of the data that you voluntarily provide us.
              </p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Personal Data We Collect</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Full name</li>
                <li>Phone number</li>
                <li>Email address</li>
                <li>Address</li>
              </ol>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Purposes of Processing</h2>
              <ol className="list-decimal pl-6 space-y-1.5 text-luma-stone">
                <li>Register and follow up on service contracts and benefits.</li>
                <li>Maintain direct contact regarding CFDI issuance and customer support.</li>
                <li>Comply with present or future contractual obligations.</li>
                <li>Provide technical assistance, after-sales follow-up and support.</li>
                <li>Internal administration and strategic planning.</li>
              </ol>
              <p>If you prefer not to have your data used for secondary promotional purposes, email <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a>.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Data Transfer</h2>
              <p>DevLuma does not transfer personal data to third parties except when legally required or strictly necessary to fulfill contractual obligations under data-protection agreements.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Exercise of ARCO Rights</h2>
              <p>To exercise your ARCO rights, send your request to <a href="mailto:hello@devluma.com.mx" className="text-luma-coral font-semibold hover:underline">hello@devluma.com.mx</a> with your full name, specific right requested, contact method, and a copy of a valid official ID. We will respond within 20 business days.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Information Security</h2>
              <p>DevLuma applies physical, technical, and administrative safeguards and SSL encryption to protect personal information submitted online.</p>

              <h2 className="font-display text-2xl font-semibold text-luma-ink pt-4 border-t border-luma-line">Changes to the Privacy Notice</h2>
              <p>Updates to this notice will be published on devluma.com.mx with the latest revision date.</p>
            </>
          )}
        </article>
      </div>
    </section>
  )
}