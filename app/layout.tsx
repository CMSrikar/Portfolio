import './globals.css';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollProgress } from '@/components/scroll-progress';
import { CustomCursor } from '@/components/custom-cursor';
import { BackToTop } from '@/components/back-to-top';
import { LoadingScreen } from '@/components/loading-screen';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cmsrikar.vercel.app'),
  title: 'M. Chandra Mouli Srikar — AI/ML Engineer & Full Stack Developer',
  description:
    'Portfolio of M. Chandra Mouli Srikar — AI & Machine Learning undergraduate and Full Stack Developer building intelligent, scalable applications.',
  keywords: [
    'Chandra Mouli Srikar',
    'AI Engineer',
    'Machine Learning',
    'Full Stack Developer',
    'Java Developer',
    'React',
    'Node.js',
    'SRKR Engineering College',
    'Portfolio',
  ],
  authors: [{ name: 'M. Chandra Mouli Srikar' }],
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f7fa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1c' },
  ],
  openGraph: {
    title: 'M. Chandra Mouli Srikar — AI/ML Engineer & Full Stack Developer',
    description:
      'Building intelligent applications through AI, Machine Learning, and Full Stack Development.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M. Chandra Mouli Srikar — AI/ML Engineer & Full Stack Developer',
    description:
      'Building intelligent applications through AI, Machine Learning, and Full Stack Development.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        className={`${sans.variable} ${display.variable} ${mono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LoadingScreen />
          <ScrollProgress />
          <CustomCursor />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
