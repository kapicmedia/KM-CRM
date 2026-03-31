import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kapic Media | Client Portal',
  description: 'Your project dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'DM Sans', sans-serif", background: '#0d1b2e', color: '#fff', margin: 0 }}>
        {children}
      </body>
    </html>
  )
}
