import React from 'react';

/**
 * Barra di avanzamento del questionario.
 * @param {number} current - indice della domanda corrente (0-based)
 * @param {number} total   - numero totale di domande
 */
export default function ProgressBar({ current, total }) {
  const safeTotal = Math.max(total, 1);
  const percent = Math.min(100, Math.round((current / safeTotal) * 100));

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2 text-xs sm:text-sm font-medium text-brand-slate">
        <span>
          Domanda <span className="text-brand-ink font-semibold">{Math.min(current + 1, total)}</span>{' '}
          di {total}
        </span>
        <span className="tabular-nums">{percent}%</span>
      </div>
      <div
        className="h-2 w-full rounded-full bg-brand-blue-soft overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="h-full rounded-full bg-brand-blue transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
