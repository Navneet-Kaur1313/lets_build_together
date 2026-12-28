import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { GlobeIcon } from './Icons';

const LANGUAGES = [
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'fr', label: 'FR', title: 'Français' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ', title: 'Punjabi' }
];

export default function LanguageSwitch({ compact = false }) {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();
  const current = lang || i18n.language || 'en';

  const switchTo = (nextLang) => {
    if (nextLang === current) return;
    i18n.changeLanguage(nextLang);
    localStorage.setItem('i18nextLng', nextLang);
    const hasPrefix = /^\/(en|fr|pa)(\/|$)/.test(location.pathname);
    const nextPath = hasPrefix
      ? location.pathname.replace(/^\/(en|fr|pa)/, `/${nextLang}`)
      : `/${nextLang}${location.pathname}`;
    navigate(`${nextPath}${location.hash}${location.search}`, { replace: true });
  };

  return (
    <div className={`lang-switch ${compact ? 'lang-switch--compact' : ''}`} role="group" aria-label="Language switcher">
      {!compact && (
        <span className="lang-switch__icon" aria-hidden="true">
          <GlobeIcon size={14} />
        </span>
      )}
      {LANGUAGES.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => switchTo(item.code)}
          title={item.title}
          className={`lang-switch__btn ${current === item.code ? 'is-active' : ''}`}
          aria-pressed={current === item.code}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
