import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';

/**
 * Schermata singola domanda con 4 opzioni cliccabili.
 * Una volta selezionata l'opzione, si attende un breve delay per dare
 * feedback visivo e poi si passa alla domanda successiva tramite onAnswer(value).
 */
export default function QuestionScreen({
  question,
  index,
  total,
  onAnswer,
  onBack,
  canGoBack,
}) {
  const [selected, setSelected] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Reset dello stato quando cambia la domanda
  useEffect(() => {
    setSelected(null);
    setIsTransitioning(false);
  }, [question.id]);

  const handleSelect = (optionIndex, value) => {
    if (isTransitioning) return;
    setSelected(optionIndex);
    setIsTransitioning(true);
    // Piccolo delay per dare feedback visivo prima della transizione
    window.setTimeout(() => {
      onAnswer(value);
    }, 280);
  };

  return (
    <section
      key={question.id}
      className="card animate-fade-in-up max-w-2xl mx-auto"
      aria-live="polite"
    >
      <ProgressBar current={index} total={total} />

      <h2 className="mt-6 text-xl sm:text-2xl lg:text-3xl font-bold text-brand-ink leading-snug">
        {question.title}
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-3">
        {question.options.map((option, i) => {
          const isSelected = selected === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => handleSelect(i, option.value)}
              disabled={isTransitioning && !isSelected}
              className={[
                'group w-full text-left rounded-xl border-2 px-4 sm:px-5 py-4 transition-all duration-200',
                'flex items-start gap-3 sm:gap-4',
                isSelected
                  ? 'border-brand-blue bg-brand-blue-soft shadow-soft'
                  : 'border-slate-200 bg-white hover:border-brand-blue hover:bg-brand-blue-soft/50 hover:-translate-y-0.5',
              ].join(' ')}
            >
              <span
                className={[
                  'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
                  isSelected
                    ? 'border-brand-blue bg-brand-blue text-white'
                    : 'border-slate-300 bg-white text-transparent group-hover:border-brand-blue',
                ].join(' ')}
                aria-hidden="true"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <span className="text-sm sm:text-base font-medium text-brand-ink">
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack || isTransitioning}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-slate hover:text-brand-blue disabled:opacity-40 disabled:hover:text-brand-slate"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L6.414 9H17a1 1 0 110 2H6.414l3.293 3.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Indietro
        </button>
        <span className="text-xs text-brand-slate/80">Seleziona una risposta per continuare</span>
      </div>
    </section>
  );
}
