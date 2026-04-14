import React, { useEffect, useState } from 'react';
import UpsellBox from './UpsellBox.jsx';
import { MIN_SCORE, MAX_SCORE } from '../data/questions.js';

/**
 * Messaggi dinamici in base al punteggio.
 *  - score < 60  => ALLERTA (situazione critica)
 *  - score > 60  => AVVISO  (margini di miglioramento)
 *  - score = 60  => zona neutra, trattata come avviso
 */
function getFeedback(score) {
  if (score < 60) {
    return {
      level: 'critical',
      label: 'Situazione critica',
      accent: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200',
      title: 'Attenzione: la tua azienda sta perdendo tempo e denaro.',
      message:
        'Il tuo AI-Index indica un livello di automazione molto basso. Oggi stai sostenendo costi nascosti importanti in termini di ore uomo, errori manuali e opportunit\u00e0 commerciali mancate. Agire ora pu\u00f2 trasformare radicalmente la tua produttivit\u00e0.',
    };
  }
  return {
    level: 'warning',
    label: 'Margini di miglioramento',
    accent: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    title: 'Sei sulla strada giusta, ma puoi fare molto di pi\u00f9.',
    message:
      'Il tuo AI-Index mostra che hai gi\u00e0 iniziato a strutturare processi efficienti, per\u00f2 ci sono ancora aree importanti dove AI e automazione possono farti guadagnare tempo, margini e controllo sul business.',
  };
}

export default function ResultScreen({ score, onRestart }) {
  const feedback = getFeedback(score);
  const [displayScore, setDisplayScore] = useState(MIN_SCORE);

  // Animazione conteggio da MIN_SCORE a score
  useEffect(() => {
    const duration = 900; // ms
    const start = performance.now();
    const from = MIN_SCORE;
    const to = score;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(from + (to - from) * eased);
      setDisplayScore(value);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [score]);

  const percentFilled = Math.min(
    100,
    Math.max(0, ((score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100)
  );

  const handleCta = () => {
    // Hook per il CRM / sistema di booking: sostituire con URL reale o integrazione.
    // eslint-disable-next-line no-alert
    window.alert('Ottimo! Verrai reindirizzato al calendario per prenotare la tua call.');
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Card punteggio */}
      <section className="card text-center animate-fade-in-up">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-blue">
          Il tuo AI-Index
        </p>

        <div className="relative mx-auto mt-4 flex h-44 w-44 sm:h-56 sm:w-56 items-center justify-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#e8f5fc"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={feedback.level === 'critical' ? '#dc2626' : '#30a0db'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 54}
              strokeDashoffset={2 * Math.PI * 54 * (1 - percentFilled / 100)}
              style={{ transition: 'stroke-dashoffset 900ms ease-out' }}
            />
          </svg>
          <div className="relative text-center">
            <p className="text-5xl sm:text-6xl font-extrabold text-brand-ink tabular-nums">
              {displayScore}
            </p>
            <p className="text-sm text-brand-slate">/ {MAX_SCORE}</p>
          </div>
        </div>

        <div
          className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${feedback.bg} ${feedback.border} ${feedback.accent}`}
        >
          <span className="h-2 w-2 rounded-full bg-current" />
          {feedback.label}
        </div>

        <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-brand-ink">{feedback.title}</h2>
        <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed">
          {feedback.message}
        </p>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 text-sm font-medium text-brand-blue hover:underline"
        >
          Ripeti il test
        </button>
      </section>

      {/* Upsell */}
      <UpsellBox onCta={handleCta} />
    </div>
  );
}
