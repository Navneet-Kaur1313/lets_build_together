import { useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { SUPPORTED_LANGS } from '../i18n';

export default function SeoHead({ title, description }) {
  const { lang } = useParams();
  const { pathname } = useLocation();
  const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  const baseUrl = 'https://lets-build-together.vercel.app';
  const cleanPath = pathname.replace(/^\/(en|fr|pa)/, '') || '/';

  useEffect(() => {
    document.documentElement.lang = activeLang;

    const defaultTitles = {
      en: "Let's Build Together | Construction & Renovation in Laval & Montreal",
      fr: 'Construisons Ensemble | Construction et rénovation à Laval et Montréal',
      pa: "ਆਓ ਮਿਲ ਕੇ ਬਣਾਈਏ | Let's Build Together — Laval & Montreal"
    };

    const defaultDescs = {
      en: 'Construction, renovation, drywall, kitchen & bathroom, custom cabinets, and 24/7 snow removal in Laval & Montreal.',
      fr: 'Construction, rénovation, cloisons sèches, cuisine et salle de bain, armoires sur mesure et déneigement 24/7 à Laval et Montréal.',
      pa: 'ਲਾਵਾਲ ਅਤੇ ਮਾਂਟਰੀਅਲ ਵਿੱਚ ਕੰਸਟਰਕਸ਼ਨ, ਰੈਨੋਵੇਸ਼ਨ, ਡ੍ਰਾਈਵਾਲ, ਰਸੋਈ ਅਤੇ ਬਾਥਰੂਮ, ਕਸਟਮ ਕੈਬਨਿਟਸ ਅਤੇ 24/7 ਬਰਫ਼ ਹਟਾਉਣ ਦੀ ਸੇਵਾ।'
    };

    document.title = title || defaultTitles[activeLang];

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description || defaultDescs[activeLang];

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

    [
      { hrefLang: 'en', href: `${baseUrl}/en${cleanPath}` },
      { hrefLang: 'fr', href: `${baseUrl}/fr${cleanPath}` },
      { hrefLang: 'pa', href: `${baseUrl}/pa${cleanPath}` },
      { hrefLang: 'x-default', href: `${baseUrl}/en${cleanPath}` }
    ].forEach(({ hrefLang, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hrefLang;
      link.href = href;
      document.head.appendChild(link);
    });

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${baseUrl}/${activeLang}${cleanPath}`;
  }, [activeLang, cleanPath, title, description]);

  return null;
}
