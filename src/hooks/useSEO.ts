import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SEOProps {
  title: string;
  description?: string;
  /** Open Graph image path — absolute or public asset */
  image?: string;
}

const SITE_NAME = 'RANA WAY';
const SITE_URL = 'https://rana-way.vercel.app';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const DEFAULT_DESCRIPTION_ID =
  'RANA WAY — Jelajahi destinasi wisata terbaik Sumatera Barat: alam, budaya Minangkabau, kuliner halal, hotel, dan layanan ramah Muslim (masjid, kiblat, jadwal salat).';
const DEFAULT_DESCRIPTION_EN =
  'RANA WAY — Explore the best destinations in West Sumatra: nature, Minangkabau culture, halal cuisine, hotels, and Muslim-friendly services (mosques, qibla, prayer times).';

/**
 * Per-route <title>, meta description, Open Graph, canonical & hreflang.
 * Replaces the single shared title across all 20 routes.
 */
export function useSEO({ title, description, image }: SEOProps) {
  const { language } = useLanguage();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Your Way to Explore West Sumatra`;
    document.title = fullTitle;

    const desc = description ?? (language === 'id' ? DEFAULT_DESCRIPTION_ID : DEFAULT_DESCRIPTION_EN);
    const path = window.location.pathname;
    const canonicalUrl = `${SITE_URL}${path}`;
    const ogImage = image ?? DEFAULT_OG_IMAGE;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel: string, hreflang: string | null, href: string) => {
      const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.head.querySelector<HTMLLinkElement>(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', language === 'id' ? 'id_ID' : 'en_US');
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', ogImage);

    setLink('canonical', null, canonicalUrl);
    setLink('alternate', 'id', `${SITE_URL}${path}`);
    setLink('alternate', 'en', `${SITE_URL}${path}?lang=en`);
    setLink('alternate', 'x-default', SITE_URL + path);
  }, [title, description, image, language]);
}

export default useSEO;
