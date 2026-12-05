import type { RiskLevel } from '../types/fraud';
import { getRiskVisualMeta } from '../utils/safety';

interface RiskGaugeProps {
  score: number;
  level: RiskLevel;
  seniorMode?: boolean;
}

export function RiskGauge({ score, level, seniorMode = false }: RiskGaugeProps) {
  const meta = getRiskVisualMeta(level);
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const progress = (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
        <svg
          viewBox="0 0 160 160"
          className="w-full h-full -rotate-90"
          role="img"
          aria-label={`Estimated scam risk score ${clamped} out of 100, level ${level}`}
        >
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            className="stroke-neutral-200 dark:stroke-neutral-800"
            strokeWidth="12"
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={meta.strokeHex}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            className="transition-[stroke-dashoffset] duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`font-mono font-bold tabular-nums text-neutral-950 dark:text-white ${
              seniorMode ? 'text-4xl' : 'text-3xl'
            }`}
          >
            {clamped}
          </span>
          <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400 tabular-nums">
            out of 100
          </span>
        </div>
      </div>

      <p
        className={`mt-2 font-display font-bold ${meta.textClass} ${
          seniorMode ? 'text-xl' : 'text-base'
        }`}
      >
        {meta.label}
      </p>
      <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 max-w-[260px]">
        AI pattern estimate only — not a verified probability or guarantee of safety.
      </p>
    </div>
  );
}
