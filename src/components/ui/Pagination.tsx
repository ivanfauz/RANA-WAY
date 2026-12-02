import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PaginationProps {
  totalItems: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
}

/** Accessible pagination: buttons 44px, aria-current, sr-only context. */
export const Pagination: React.FC<PaginationProps> = ({ totalItems, pageSize = 12, onPageChange }) => {
  const { language } = useLanguage();
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalItems, totalPages, page]);

  const goTo = (p: number) => {
    const next = Math.min(Math.max(1, p), totalPages);
    setPage(next);
    onPageChange?.(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (totalPages <= 1) return null;

  const pages: (number | '…')[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }

  return (
    <nav className="flex items-center justify-center gap-1.5 mt-10" aria-label={language === 'id' ? 'Navigasi halaman' : 'Pagination'}>
      <button
        onClick={() => goTo(page - 1)}
        disabled={page === 1}
        className="p-2.5 rounded-lg border border-cream-300 text-charcoal hover:border-maroon disabled:opacity-40 disabled:cursor-not-allowed min-h-11 min-w-11 flex items-center justify-center"
        aria-label={language === 'id' ? 'Halaman sebelumnya' : 'Previous page'}
      >
        <ChevronLeft size={16} aria-hidden="true" />
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`e${i}`} className="px-2 text-gray-700" aria-hidden="true">…</span>
        ) : (
          <button
            key={p}
            onClick={() => goTo(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`min-h-11 min-w-11 rounded-lg border text-sm font-medium flex items-center justify-center transition-colors ${
              p === page ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'
            }`}
          >
            {p}
          </button>
        )
      )}
      <button
        onClick={() => goTo(page + 1)}
        disabled={page === totalPages}
        className="p-2.5 rounded-lg border border-cream-300 text-charcoal hover:border-maroon disabled:opacity-40 disabled:cursor-not-allowed min-h-11 min-w-11 flex items-center justify-center"
        aria-label={language === 'id' ? 'Halaman berikutnya' : 'Next page'}
      >
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </nav>
  );
};

/** Floating back-to-top button — appears after 2 viewports of scroll. */
export const BackToTop: React.FC = () => {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 2);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 lg:bottom-6 left-5 z-40 p-3.5 rounded-full bg-maroon text-white shadow-lg hover:bg-maroon-700 transition-colors min-h-11 min-w-11 flex items-center justify-center"
      aria-label={language === 'id' ? 'Kembali ke atas' : 'Back to top'}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
};

export default Pagination;
