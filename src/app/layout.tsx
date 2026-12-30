import type { Metadata } from 'next'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { CartProvider } from '@/contexts/CartContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'
import './globals.css'
import { CurrencyProvider } from '@/contexts/CurrencyContext'

export const metadata: Metadata = {
  title: 'DevLuma — Ingeniería y Continuidad Tecnológica',
  description:
    'Mantenimiento preventivo, soporte ágil y arquitectura TI clara para empresas que no pueden detener su operación.',
  icons: {
    icon: '/logo.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-luma-paper text-luma-ink antialiased selection:bg-luma-coral selection:text-white">
        <LanguageProvider>
          <CurrencyProvider>
            <CartProvider>
              <Header />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: '#111815',
                    color: '#F7F4EE',
                    border: '1px solid #E8533F',
                    borderRadius: '0px',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  },
                }}
              />
            </CartProvider>
          </CurrencyProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}