import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VALKYRIA NAIL STUDIO - Manicuría y Belleza',
  description: 'Salon de belleza especializado en manicuría. Servicios profesionales de uñas y cuidado personal en Caballito, Buenos Aires.',
  keywords: 'manicuría, uñas, belleza, salon, nail art, caballito, buenos aires',
  authors: [{ name: 'VALKYRIA NAIL STUDIO' }],
  openGraph: {
    title: 'VALKYRIA NAIL STUDIO',
    description: 'Tu salon de belleza de confianza',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
