import type { Metadata, Viewport } from 'next';
import { AppProvider } from '@/contexts/AppContext';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#FDFDFB',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://jinri3.com'),
  title: {
    default: '今日三件 - 在容量内，做对的事',
    template: '%s | 今日三件',
  },
  description: '极简待办清单应用，每天只做三件最重要的事。通过硬性限制保护你的心理容量，而不是追求更多功能。专注当下，保持安心。',
  keywords: ['待办清单', '任务管理', '极简主义', '时间管理', '效率工具', '今日三件', 'GTD', '专注力', '心流', '正念'],
  authors: [{ name: '今日三件团队' }],
  creator: '今日三件',
  publisher: '今日三件',

  // Open Graph (社交分享优化)
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: '/',
    title: '今日三件 - 在容量内，做对的事',
    description: '极简待办清单应用，每天只做三件最重要的事',
    siteName: '今日三件',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '今日三件 - 极简待办清单应用',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: '今日三件 - 在容量内，做对的事',
    description: '极简待办清单应用，每天只做三件最重要的事',
    images: ['/og-image.png'],
  },

  // SEO 优化
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Canonical URL (首页)
  alternates: {
    canonical: '/',
  },

  // PWA 配置
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: '今日三件',
  },

  // 其他
  other: {
    'color-scheme': 'light',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="light">
      <head>
        <meta name="color-scheme" content="light" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
