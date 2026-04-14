import React from 'react';

export default function WelcomeScreen({ onStart, totalQuestions }) {
  return (
    <section className="card animate-fade-in-up text-center max-w-2xl mx-auto">
      <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-4 py-1.5 text-xs sm:text-sm font-semibold text-brand-blue">
        <span className="h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
        Pagine AI &middot; Partner Zero to AI
      </div>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-brand-ink">
        Audit Gratuito
        <br className="hidden sm:block" />{' '}
        <span className="text-brand-blue">Automazione Aziendale</span>
      </h1>

      <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
        Scopri in pochi minuti il tuo <strong>AI-Index</strong>: un punteggio di efficienza che
        misura quanto la tua PMI sta sfruttando l&rsquo;automazione e l&rsquo;AI. Ricevi una
        fotografia chiara delle aree con più margine di miglioramento.
      </p>

      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-brand-slate">
        <li className="rounded-xl bg-brand-mist px-4 py-3">
          <span className="block text-xl font-bold text-brand-blue">{totalQuestions}</span>
          domande mirate
        </li>
        <li className="rounded-xl bg-brand-mist px-4 py-3">
          <span className="block text-xl font-bold text-brand-blue">~3 min</span>
          tempo necessario
        </li>
        <li className="rounded-xl bg-brand-mist px-4 py-3">
          <span className="block text-xl font-bold text-brand-blue">100%</span>
          gratuito
        </li>
      </ul>

      <button type="button" onClick={onStart} className="btn-primary mt-8 w-full sm:w-auto">
        Inizia il Test
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 11H3a1 1 0 110-2h10.586l-3.293-3.293a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <p className="mt-4 text-xs text-brand-slate/80">
        Nessuna registrazione richiesta. I tuoi dati non vengono salvati durante il test.
      </p>
    </section>
  );
}
