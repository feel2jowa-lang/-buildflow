import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'
import '@/styles/variables.css'

export const metadata: Metadata = {
  title: 'BuildFlow - KEPCO 토건운영부 현장관리',
  description: 'KEPCO 토건운영부 스마트 업무관리 플랫폼',
  keywords: ['BuildFlow', 'KEPCO', '현장관리', '토건운영', '프로젝트관리'],
  authors: [{ name: 'BuildFlow Team' }],
  creator: 'BuildFlow',
  publisher: 'KEPCO',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'BuildFlow - KEPCO 토건운영부 현장관리',
    description: '토건운영부 스마트 업무관리 플랫폼',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50 antialiased">
        <div className="w-full h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}
