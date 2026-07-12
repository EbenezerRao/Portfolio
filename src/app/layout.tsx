import type { Metadata } from 'next';
import { Inter, Space_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  weight: ['400', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ebenezer Rao — Full-Stack Engineer',
  description:
    'Full-Stack Software Engineer specializing in React Native ecosystems and high-performance FastAPI infrastructures. Building mobile and backend architectures that actually scale.',
  keywords: [
    'Ebenezer Rao',
    'Full Stack Engineer',
    'React Native',
    'FastAPI',
    'Mobile Developer',
    'Backend Engineer',
    'Portfolio',
    'Lucknow',
  ],
  authors: [{ name: 'Ebenezer Rao' }],
  metadataBase: new URL('https://ebenezerrao.dev'),
  openGraph: {
    title: 'Ebenezer Rao — Full-Stack Engineer',
    description: 'Code wahi jo impact kare. Building mobile and backend architectures that actually scale.',
    type: 'website',
    url: 'https://ebenezerrao.dev',
    siteName: 'Ebenezer Rao Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ebenezer Rao — Full-Stack Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ebenezer Rao — Full-Stack Engineer',
    description: 'Code wahi jo impact kare. Building mobile and backend architectures that actually scale.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable}`}>
      <body className="bg-bg antialiased text-slate-100 flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
