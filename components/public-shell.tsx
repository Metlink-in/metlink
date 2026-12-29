'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Header } from '@/components/header';
import { Footer } from '@/components/sections/footer';
import { AnalyticsEvents } from '@/components/analytics-events';

// Not needed for reading the page, so they load after it.
const ChatBot = dynamic(() => import('@/components/chatbot').then((m) => m.ChatBot), { ssr: false });
const PopupForm = dynamic(() => import('@/components/popup-form').then((m) => m.PopupForm), { ssr: false });

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/metlink-portal');

  // The page transition plays when moving between pages, not on the first load,
  // where it would hide the content.
  const [firstPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  if (!hasNavigated && pathname !== firstPath) setHasNavigated(true);

  // Reset scroll to top on every route change.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isAdmin) return <>{children}</>;

  return (
    <>
      {hasNavigated && <div key={pathname} className="page-curtain" aria-hidden />}
      <Header />
      <main key={pathname} className={hasNavigated ? 'animate-slideInUp' : undefined}>
        {children}
      </main>
      <Footer />
      <ChatBot />
      <PopupForm />
      <AnalyticsEvents />
    </>
  );
}
