import React from 'react';
import { SkipLink } from '@/components/ui/SkipLink';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { MarqueeBanner } from '@/components/layout/MarqueeBanner';
import { TopNavBar } from '@/components/layout/TopNavBar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFAB } from '@/components/ui/WhatsAppFAB';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <SkipLink />
      <div className="fixed inset-0 radial-glow pointer-events-none z-0" />
      <MarqueeBanner />
      <TopNavBar />
      <main id="main-content" className="flex-1 w-full relative z-10">
        {children}
      </main>
      <Footer />
      <WhatsAppFAB />
    </SmoothScroll>
  );
}
