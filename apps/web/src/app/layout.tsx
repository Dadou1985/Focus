import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mode — Gestion de modes de travail',
  description: 'Passez en mode Focus, Collaboration, Admin ou Urgence.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
