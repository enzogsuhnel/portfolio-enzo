import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.className} bg-neutral-950 text-neutral-100 antialiased`}
      >
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}