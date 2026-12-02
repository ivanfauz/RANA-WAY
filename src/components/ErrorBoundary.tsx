import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
  message?: string;
}

/**
 * Global error boundary — a render error in one page must not blank the whole
 * app. Navbar/footer stay alive; user gets a recovery path.
 */
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error('Page render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="pt-16 min-h-[70vh] flex items-center justify-center bg-cream-50">
        <div className="max-w-md mx-auto px-4 text-center py-16" role="alert">
          <div className="text-5xl mb-4" aria-hidden="true">⚠️</div>
          <h1 className="text-2xl font-bold text-charcoal mb-3">Terjadi kesalahan</h1>
          <p className="text-gray-700 mb-8">
            Maaf, halaman ini gagal dimuat. Coba muat ulang, atau jelajahi bagian lain — menu di atas tetap bisa digunakan.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => window.location.reload()} className="btn-primary text-sm">
              Muat Ulang Halaman
            </button>
            <Link to="/" className="btn-outline text-sm">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
