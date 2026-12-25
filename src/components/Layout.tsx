import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { BookVisitModal } from './BookVisitModal';

interface LayoutContextValue {
  openBookVisit: () => void;
}

const LayoutContext = createContext<LayoutContextValue>({ openBookVisit: () => {} });

export function useBookVisit() {
  return useContext(LayoutContext);
}

export function Layout({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { pathname } = useLocation();

  // Always start at top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <LayoutContext.Provider value={{ openBookVisit: () => setModalOpen(true) }}>
      <div className="min-h-screen flex flex-col bg-white text-[#12233D]">
        <Header onBookVisit={() => setModalOpen(true)} />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <BookVisitModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </LayoutContext.Provider>
  );
}
