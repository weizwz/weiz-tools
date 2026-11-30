import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { I18nProvider } from '@/lib/i18n'

export const metadata: Metadata = {
  metadataBase: new URL('https://tools.weizwz.com'),
  title: '知了工具箱 | 一站式在线工具平台',
  description: '一站式在线工具平台，轻松提效，干活从未如此流畅！',
  keywords: ['工具箱', '在线工具', '实用工具', '开发者工具', '效率工具', '知了工具箱'],
  authors: [{ name: '知了' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  manifest: '/manifest.json',
  openGraph: {
    title: '知了工具箱 | 一站式在线工具平台',
    description: '一站式在线工具平台，轻松提效，干活从未如此流畅！',
    url: 'https://tools.weizwz.com',
    siteName: '知了工具箱',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: '知了工具箱 Logo'
      }
    ],
    locale: 'zh_CN',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: '知了工具箱 | 一站式在线工具平台',
    description: '一站式在线工具平台，轻松提效，干活从未如此流畅！',
    images: ['/logo.png']
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='zh-CN' suppressHydrationWarning>
      <head>
        <meta name='color-scheme' content='light dark' />
        <meta name='theme-color' content='#2563eb' />
      </head>
      <body className='min-h-screen bg-background text-foreground font-sans antialiased selection:bg-main/15 selection:text-main'>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
