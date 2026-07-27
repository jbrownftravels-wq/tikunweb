import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import Providers from './providers'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'TikunTech — IT Solutions & Software Development',
    template: '%s | TikunTech',
  },
  description:
    'TikunTech delivers cutting-edge IT solutions including web & mobile development, cloud computing, cybersecurity, CRM platforms, and digital marketing services for businesses worldwide.',
  keywords: [
    'TikunTech',
    'IT solutions',
    'software development',
    'web development',
    'mobile development',
    'cloud computing',
    'cybersecurity',
    'digital marketing',
    'CRM',
    'TikunCRM',
  ],
  authors: [{ name: 'TikunTech' }],
  creator: 'TikunTech',
  publisher: 'TikunTech',
  metadataBase: new URL('https://tikuntech.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TikunTech',
    title: 'TikunTech — IT Solutions & Software Development',
    description:
      'Delivering customized IT solutions — web & mobile development, cloud computing, cybersecurity, and digital marketing.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TikunTech — IT Solutions & Software Development',
    description:
      'Delivering customized IT solutions — web & mobile development, cloud computing, cybersecurity, and digital marketing.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#11112B',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
