import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SEOProps {
  title: string;
  description?: string;
  /** Open Graph image path (public asset) */
  image?: string;
}

const SITE_NAME = 'RANA WAY';
const DEFAULT_DESCRIPTION_ID =
  'RANA WAY — Jelajahi destinasi wisata terbaik Sumatera Barat: alam, budaya Minangkabau, kuliner halal, hotel, dan layanan ramah Muslim (masjid, kiblat, jadwal salat).';
const DEFAULT_DESCRIPTION_EN =
  'RANA WAY — Explore the best destinations in West Sumatra: nature, Minangkabau culture, halal cuisine, hotels, and Muslim-friendly services (mosques, qibla, prayer times).';

/**
 * Per-route <title>, meta description and Open Graph tags.
 * Replaces the single shared title across all 20 routes.
 */
export function useSEO({ title, description, image }: SEOProps) {
  const { language } = useLanguage();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Your Way to Explore West Sumatra`;
    document.title = fullTitle;

    const desc = description ?? (language === 'id' ? DEFAULT_DESCRIPTION_ID : DEFAULT_DESCRIPTION_EN);

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', language === 'id' ? 'id_ID' : 'en_US');
    if (image) {
      setMeta('property', 'og:image', image);
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('name', 'twitter:image', image);
    }
  }, [title, description, image, language]);
}

export default useSEO;
