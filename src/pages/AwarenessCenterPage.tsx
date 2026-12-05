import { useState } from 'react';
import { BookOpen, CheckCircle2, ScanSearch, ShieldAlert } from 'lucide-react';
import { SpeakButton } from '../components/SpeakButton';
import { AWARENESS_MODULES, REAL_VS_FAKE_ROWS } from '../data/scenarios';
import { getLanguageOption, getTranslations } from '../i18n/translations';
import type { LanguageCode, PageId } from '../types/fraud';

interface AwarenessCenterPageProps {
  seniorMode: boolean;
  language: LanguageCode;
  onNavigate: (page: PageId) => void;
}

type FilterKey = 'all' | 'digital-arrest' | 'psychological' | 'verification';

export function AwarenessCenterPage({
  seniorMode,
  language,
  onNavigate,
}: AwarenessCenterPageProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const t = getTranslations(language);
  const speechLocale = getLanguageOption(language).speechLocale;

  const visibleModules =
    filter === 'all'
      ? AWARENESS_MODULES
      : AWARENESS_MODULES.filter((m) => m.category === filter);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
            {t.awarenessTitle}
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-3xl">
            Learn how digital arrest and fake police impersonation scams operate during the first five minutes—so you and your family can spot the Hook stage before losing money.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors self-start md:self-auto whitespace-nowrap"
        >
          <ScanSearch className="w-4 h-4" aria-hidden="true" />
          <span>Test a Message Now</span>
        </button>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Awareness Topics"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-neutral-100 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 w-fit max-w-full"
      >
        {(
          [
            { id: 'all', label: 'All Guides' },
            { id: 'digital-arrest', label: 'Digital Arrest' },
            { id: 'psychological', label: 'Hook Tactics' },
            { id: 'verification', label: 'Official Verification' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              filter === tab.id
                ? 'bg-neutral-950 text-white dark:bg-white dark:text-black'
                : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/70 dark:hover:bg-neutral-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Awareness Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {visibleModules.map((mod) => (
          <article
            key={mod.id}
            className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <BookOpen
                    className="w-5 h-5 text-neutral-950 dark:text-white shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
                    {mod.title}
                  </h2>
                </div>
                <SpeakButton
                  text={`${mod.title}. ${mod.summary} How to break the pressure: ${mod.howToBreakPressure}`}
                  label="Listen"
                  stopLabel="Stop"
                  lang={speechLocale}
                  seniorMode={false}
                  className="!px-2.5 !py-1.5 !text-xs !min-h-0"
                />
              </div>

              <p
                className={`text-neutral-800 dark:text-neutral-200 leading-relaxed ${
                  seniorMode ? 'text-lg' : 'text-sm sm:text-[15px]'
                }`}
              >
                {mod.summary}
              </p>

              <div className="rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 p-4 space-y-1">
                <p className="text-xs font-semibold text-orange-700 dark:text-orange-300">
                  Typical Scammer Hook Line (Example)
                </p>
                <p className="text-sm text-neutral-800 dark:text-neutral-200 italic">
                  {mod.hookExample}
                </p>
              </div>

              <ul className="space-y-2 pt-1">
                {mod.keyFacts.map((fact, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-neutral-950 dark:text-white shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                How to Break the Pressure
              </p>
              <p className="text-sm text-neutral-800 dark:text-neutral-200 mt-1 leading-relaxed">
                {mod.howToBreakPressure}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Real Police vs Fake Impersonator Comparison (Cards on Mobile, Table on Tablet/PC) */}
      <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2.5">
          <ShieldAlert
            className="w-5 h-5 text-neutral-950 dark:text-white shrink-0"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
              Fake Police Scam vs. Real Legal Process in India
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
              Share this checklist with parents, elders, and colleagues.
            </p>
          </div>
        </div>

        {/* Mobile Stacked View (No horizontal scroll) */}
        <div className="md:hidden divide-y divide-neutral-200 dark:divide-neutral-800">
          {REAL_VS_FAKE_ROWS.map((row) => (
            <div key={row.aspect} className="p-4 space-y-2.5 text-sm">
              <p className="font-display font-bold text-neutral-950 dark:text-white">
                {row.aspect}
              </p>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-red-700 dark:text-red-400">
                  Scammer / Fake Officer
                </p>
                <p className="text-neutral-700 dark:text-neutral-300">{row.fake}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Real Indian Law Enforcement
                </p>
                <p className="text-neutral-900 dark:text-neutral-100">{row.real}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & PC Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 dark:bg-black border-b border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                <th className="py-3.5 px-6">Situation</th>
                <th className="py-3.5 px-6 text-red-700 dark:text-red-400">
                  Scammer / Fake Officer
                </th>
                <th className="py-3.5 px-6 text-emerald-700 dark:text-emerald-400">
                  Real Indian Law Enforcement
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-sm">
              {REAL_VS_FAKE_ROWS.map((row) => (
                <tr
                  key={row.aspect}
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
                >
                  <td className="py-4 px-6 font-semibold text-neutral-950 dark:text-white whitespace-nowrap">
                    {row.aspect}
                  </td>
                  <td className="py-4 px-6 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {row.fake}
                  </td>
                  <td className="py-4 px-6 text-neutral-900 dark:text-neutral-100 leading-relaxed">
                    {row.real}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
