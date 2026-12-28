import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRightIcon, CalculatorIcon, CheckIcon } from './Icons';

const RATES = {
  kitchen: { min: 135, max: 210, defaultSqft: 180, minSqft: 80, maxSqft: 600, step: 10 },
  bathroom: { min: 170, max: 265, defaultSqft: 90, minSqft: 40, maxSqft: 300, step: 10 },
  drywall: { min: 5, max: 9, defaultSqft: 800, minSqft: 150, maxSqft: 3500, step: 50 },
  cabinets: { min: 65, max: 120, defaultSqft: 140, minSqft: 50, maxSqft: 500, step: 10 },
  basement: { min: 52, max: 85, defaultSqft: 650, minSqft: 200, maxSqft: 2000, step: 50 },
  snow: { flatMin: 480, flatMax: 780, isFlat: true, defaultSqft: 1, minSqft: 1, maxSqft: 10, step: 1 }
};

const FINISH_MULT = {
  standard: 1.0,
  premium: 1.32,
  custom: 1.65
};

function fmtCAD(value) {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0
  }).format(Math.round(value / 50) * 50);
}

export default function CostEstimator() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();

  const serviceLabels = t('estimator.services', { returnObjects: true }) || {};
  const finishLabels = t('estimator.finishes', { returnObjects: true }) || {};
  const includes = t('estimator.includes', { returnObjects: true }) || [];

  const [serviceKey, setServiceKey] = useState('kitchen');
  const [size, setSize] = useState(RATES.kitchen.defaultSqft);
  const [finish, setFinish] = useState('premium');
  const [priority, setPriority] = useState(false);

  const cfg = RATES[serviceKey];

  const handleServiceChange = (key) => {
    setServiceKey(key);
    setSize(RATES[key].defaultSqft);
  };

  const estimate = useMemo(() => {
    const mult = (FINISH_MULT[finish] || 1) * (priority ? 1.1 : 1);
    if (cfg.isFlat) {
      const units = Math.max(1, size);
      return {
        low: cfg.flatMin * (0.75 + units * 0.25) * mult,
        high: cfg.flatMax * (0.75 + units * 0.25) * mult
      };
    }
    return {
      low: size * cfg.min * mult,
      high: size * cfg.max * mult
    };
  }, [cfg, size, finish, priority]);

  const formattedRange = `${fmtCAD(estimate.low)} – ${fmtCAD(estimate.high)}`;
  const quoteUrl = `/${lang}/quote?service=${encodeURIComponent(serviceLabels[serviceKey] || serviceKey)}&budget=${encodeURIComponent(formattedRange)}`;

  return (
    <section className="section section--white" id="estimator">
      <div className="container">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow">{t('estimator.eyebrow')}</span>
          <h2 className="section-title">{t('estimator.title')}</h2>
          <p className="section-subtitle">{t('estimator.subtitle')}</p>
        </motion.div>

        <motion.div
          className="estimator-shell"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
        >
          <div className="estimator-controls">
            <div className="field">
              <label htmlFor="est-service">{t('estimator.serviceLabel')}</label>
              <div className="estimator-chips">
                {Object.entries(serviceLabels).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`estimator-chip ${serviceKey === key ? 'is-active' : ''}`}
                    onClick={() => handleServiceChange(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <div className="slider-head">
                <label htmlFor="est-size">
                  {cfg.isFlat
                    ? `${t('estimator.sizeLabel').split('(')[0].trim()} (Units / Lanes)`
                    : t('estimator.sizeLabel')}
                </label>
                <span className="slider-value">
                  {cfg.isFlat ? `${size}x` : `${size.toLocaleString()} sq. ft.`}
                </span>
              </div>
              <input
                id="est-size"
                type="range"
                className="estimator-slider"
                min={cfg.minSqft}
                max={cfg.maxSqft}
                step={cfg.step}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
              />
              <div className="slider-bounds">
                <span>{cfg.isFlat ? `${cfg.minSqft}x` : `${cfg.minSqft} sq. ft.`}</span>
                <span>{cfg.isFlat ? `${cfg.maxSqft}x` : `${cfg.maxSqft.toLocaleString()} sq. ft.`}</span>
              </div>
            </div>

            <div className="field">
              <label>{t('estimator.finishLabel')}</label>
              <div className="finish-grid">
                {Object.entries(finishLabels).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`radio-pill ${finish === key ? 'is-selected' : ''}`}
                    onClick={() => setFinish(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="priority-toggle">
              <input
                type="checkbox"
                checked={priority}
                onChange={(e) => setPriority(e.target.checked)}
              />
              <span>{t('estimator.priorityLabel')}</span>
            </label>
          </div>

          <div className="estimator-output">
            <div className="estimator-output__badge">
              <CalculatorIcon size={16} />
              <span>{t('estimator.resultLabel')}</span>
            </div>

            <motion.div
              key={`${serviceKey}-${size}-${finish}-${priority}`}
              className="estimator-price"
              initial={{ opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {formattedRange}
            </motion.div>

            <p className="estimator-disclaimer">{t('estimator.disclaimer')}</p>

            <ul className="estimator-includes">
              {includes.map((item, idx) => (
                <li key={idx}>
                  <CheckIcon size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link to={quoteUrl} className="btn btn--primary btn--full">
              <span>{t('estimator.cta')}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
