import type { Metadata } from 'next'
import { Lora, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Using Lora as a beautiful, free alternative to Bookman Old Style
const _serifFont = Lora({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700']
});

const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'CodeExplain - AI Code Analysis',
  description: 'Analyze, understand, and improve your code with AI-powered insights'
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      {/* We apply the serif font globally to the body */}
      <body className={`${_serifFont.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
