import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'bellputrii-project frontend performance optimalization',
    template: '%s | bellputrii-project',
  },
  description:
    'A personal Next.js TypeScript exercise about frontend performance optimization and lazy loading for images, video, and components.',
  keywords: [
    'Next.js',
    'TypeScript',
    'frontend performance',
    'lazy loading',
    'Lighthouse',
  ],
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fffaf7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
