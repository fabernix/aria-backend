import React from 'react';

const DELIVERABLES = [
  {
    title: 'Scoperta',
    desc: 'Sessione di analisi approfondita dei processi chiave della tua azienda.',
  },
  {
    title: 'Report',
    desc: 'Documento strategico personalizzato con roadmap di automazione e AI.',
  },
  {
    title: 'Formazione AI Play',
    desc: 'Percorso formativo pratico per il tuo team sugli strumenti AI essenziali.',
  },
  {
    title: 'Assistente PARLA.AI',
    desc: 'Setup del tuo assistente AI vocale su misura per l\u2019attivit\u00e0.',
  },
];

export default function UpsellBox({ onCta }) {
  return (
    <section className="mt-8 rounded-2xl border-2 border-brand-blue/20 bg-white shadow-card overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-blue to-brand-blue-dark px-6 sm:px-10 py-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider opacity-90">
              La nostra soluzione per te
            </p>
            <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold leading-tight">
              Percorso in 15 giorni
            </h3>
            <p className="mt-1 text-sm sm:text-base opacity-90">
              Da AI-curioso a PMI automatizzata, in modo guidato e concreto.
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs uppercase tracking-wider opacity-80">Investimento</p>
            <p className="text-3xl sm:text-4xl font-extrabold tabular-nums">
              1.970&nbsp;&euro;
            </p>
            <p className="text-xs opacity-80">+ IVA</p>
          </div>
        </div>
      </div>

      {/* Deliverables */}
      <div className="p-6 sm:p-10">
        <p className="text-sm font-semibold text-brand-slate uppercase tracking-wider">
          Cosa include
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DELIVERABLES.map((item) => (
            <div
              key={item.title}
              className="flex gap-3 rounded-xl bg-brand-mist p-4 border border-slate-100"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-brand-ink">{item.title}</p>
                <p className="text-sm text-brand-slate leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagamento */}
        <div className="mt-8 rounded-xl border border-brand-blue/20 bg-brand-blue-soft/60 p-5 sm:p-6">
          <p className="text-sm font-semibold text-brand-blue uppercase tracking-wider">
            Regole di pagamento
          </p>
          <ul className="mt-3 space-y-2 text-sm sm:text-base text-brand-ink">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-blue shrink-0" />
              <span>
                <strong>50% di acconto</strong> alla firma del contratto
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-blue shrink-0" />
              <span>
                <strong>50% al rilascio del report</strong> finale
              </span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onCta}
            className="btn-primary w-full text-base sm:text-xl py-5"
          >
            Prenota la Call di Mappatura e Blocca il tuo Posto
          </button>
          <p className="mt-3 text-xs text-brand-slate">
            Posti limitati. Nessun impegno: confermi solo dopo la call conoscitiva.
          </p>
        </div>
      </div>
    </section>
  );
}
