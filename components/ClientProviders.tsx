'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPortal = pathname === '/';

  return (
    <LanguageProvider>
      {!isPortal && <Navbar />}
      <main className="min-h-screen">{children}</main>
      {!isPortal && <Footer />}
      <WhatsAppWidget />
    </LanguageProvider>
  );
}
