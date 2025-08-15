import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tom Lucksted - Fullstack Developer',
  description: 'Personal portfolio of Tom Lucksted, a 27-year-old fullstack developer specializing in React, Next.js, TypeScript, and mobile development.',
  keywords: ['Tom Lucksted', 'Fullstack Developer', 'React', 'Next.js', 'TypeScript', 'Flutter', 'React Native'],
  authors: [{ name: 'Tom Lucksted' }],
  creator: 'Tom Lucksted',
  openGraph: {
    title: 'Tom Lucksted - Fullstack Developer',
    description: 'Personal portfolio of Tom Lucksted, a 27-year-old fullstack developer',
    url: 'https://tomlucksted.com',
    siteName: 'Tom Lucksted Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tom Lucksted - Fullstack Developer',
    description: 'Personal portfolio of Tom Lucksted, a 27-year-old fullstack developer',
    creator: '@tomlucksted',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
          {children}
        </div>
      </body>
    </html>
  )
}
