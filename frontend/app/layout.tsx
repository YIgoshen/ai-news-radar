import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI News Radar',
  description: 'Deep research agent для анализа свежих новостей в AI',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="bg-white text-slate-900">
        {children}
      </body>
    </html>
  )
}
