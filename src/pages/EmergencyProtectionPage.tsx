import {
  AlertTriangle,
  ExternalLink,
  Phone,
  PhoneOff,
  ScanSearch,
  ShieldAlert,
} from 'lucide-react';
import { SpeakButton } from '../components/SpeakButton';
import { EMERGENCY_STEPS, HELPLINE_INFO } from '../data/scenarios';
import { getLanguageOption, getTranslations } from '../i18n/translations';
import type { LanguageCode, PageId } from '../types/fraud';

interface EmergencyProtectionPageProps {
  seniorMode: boolean;
  language: LanguageCode;
  onNavigate: (page: PageId) => void;
}

export function EmergencyProtectionPage({
  seniorMode,
  language,
  onNavigate,
}: EmergencyProtectionPageProps) {
  const t = getTranslations(language);
  const speechLocale = getLanguageOption(language).speechLocale;

  const displayedSteps =
    language === 'en'
      ? EMERGENCY_STEPS.map((step) => ({
          number: step.number,
          title: seniorMode ? step.seniorTitle : step.title,
          detail: seniorMode ? step.seniorDetail : step.detail,
        }))
      : t.emergencySteps;

  const fullSpokenInstructions = [
    seniorMode ? t.emergencyHeadingSenior : t.emergencyHeading,
    t.emergencyIntro,
    ...displayedSteps.map((step) => `${step.number}. ${step.title}. ${step.detail}`),
    `${t.helplineTitle}: 1930.`,
  ].join(' ');

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Urgent Reassurance Banner */}
      <section className="rounded-xl bg-red-50 dark:bg-red-950/35 border border-red-300 dark:border-red-500/50 p-5 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2 text-red-800 dark:text-red-300">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold">
                {t.emergencyBadge}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-neutral-950 dark:text-white">
              {seniorMode ? t.emergencyHeadingSenior : t.emergencyHeading}
            </h1>
            <p
              className={`text-neutral-800 dark:text-red-100/90 leading-relaxed ${
                seniorMode ? 'text-lg sm:text-xl leading-loose' : 'text-sm sm:text-base'
              }`}
            >
              {t.emergencyIntro}
            </p>
          </div>

          <SpeakButton
            text={fullSpokenInstructions}
            label={t.readAllStepsBtn}
            stopLabel={t.stopReadingBtn}
            lang={speechLocale}
            seniorMode={seniorMode}
          />
        </div>
      </section>

      {/* Official Indian Reporting Helplines */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <div className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-red-300 dark:border-red-500/45 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-red-700 dark:text-red-300">
              {t.helplineTitle}
            </p>
            <p className="font-mono text-4xl sm:text-5xl font-bold text-neutral-950 dark:text-white tabular-nums tracking-tight">
              {HELPLINE_INFO.number}
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Call immediately if you transferred money or shared banking details. Reporting quickly helps banks freeze fraudulent transfers.
            </p>
          </div>
          <a
            href={`tel:${HELPLINE_INFO.number}`}
            className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-white bg-red-600 hover:bg-red-700 dark:hover:bg-red-500 transition-colors whitespace-nowrap ${
              seniorMode ? 'px-6 py-4 text-lg' : 'px-5 py-3 text-sm'
            }`}
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.call1930Btn}</span>
          </a>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
              Official Government of India Reporting Portal
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white break-all">
              {HELPLINE_INFO.portalLabel}
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              File an official complaint on the National Cyber Crime Reporting Portal managed by the Ministry of Home Affairs.
            </p>
          </div>
          <a
            href={HELPLINE_INFO.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap ${
              seniorMode ? 'px-6 py-4 text-lg' : 'px-5 py-3 text-sm'
            }`}
          >
            <span>{t.openPortalBtn}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 6 Immediate Safety Steps */}
      <section className="space-y-4 sm:space-y-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
            {t.sixStepsTitle}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            {t.sixStepsSub}
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {displayedSteps.map((step) => (
            <li
              key={step.number}
              className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-500/45 text-red-700 dark:text-red-300 font-mono font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                  {step.number}
                </span>
                <div className="space-y-1.5">
                  <h3
                    className={`font-display font-bold text-neutral-950 dark:text-white ${
                      seniorMode ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-neutral-700 dark:text-neutral-300 leading-relaxed ${
                      seniorMode ? 'text-base sm:text-lg' : 'text-sm'
                    }`}
                  >
                    {step.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Quick Post-Emergency Actions */}
      <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <PhoneOff className="w-5 h-5 text-neutral-950 dark:text-white shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
              Once You Have Hung Up Safely
            </h2>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              You can paste the suspicious message or call notes into the AI Scam Analyzer to document warning signs and save a personal redacted PDF safety report.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('analyzer')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            <ScanSearch className="w-4 h-4" aria-hidden="true" />
            <span>Analyze What Happened</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('assistant')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-900 dark:text-white bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap"
          >
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>Ask Safety Assistant</span>
          </button>
        </div>
      </section>
    </div>
  );
}
