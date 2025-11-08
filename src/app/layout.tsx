import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { SmoothScroll } from '@/components/smooth-scroll';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BackgroundParticles } from '@/components/background-particles';
import { portfolioData } from '@/lib/data';
import './globals.css';

export const metadata: Metadata = {
  title: 'OrbitFolio',
  description: portfolioData.hero.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SmoothScroll>
          <Header />
          <BackgroundParticles />
          <div className="relative z-10">{children}</div>
          <Footer />
          <Toaster />
        </SmoothScroll>
      </body>
    </html>
  );
}
