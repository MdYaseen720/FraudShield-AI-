import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FileText,
  MessageSquareHeart,
  PhoneOff,
  ScanSearch,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { SpeakButton } from '../components/SpeakButton';
import { FICTIONAL_DEMO_SCENARIOS, HELPLINE_INFO } from '../data/scenarios';
import { getLanguageOption, getTranslations } from '../i18n/translations';
import type {
  FictionalScenario,
  LanguageCode,
  PageId,
  ScamAnalysisResult,
} from '../types/fraud';
import { getRiskVisualMeta } from '../utils/safety';

interface HomeDashboardProps {
  seniorMode: boolean;
  language: LanguageCode;
  onToggleSeniorMode: () => void;
  onNavigate: (page: PageId) => void;
  onRunScenario: (scenario: FictionalScenario) => void;
  latestAnalysis: ScamAnalysisResult | null;
}

export function HomeDashboard({
  seniorMode,
  language,
  onToggleSeniorMode,
  onNavigate,
  onRunScenario,
  latestAnalysis,
}: HomeDashboardProps) {
  const latestMeta = latestAnalysis ? getRiskVisualMeta(latestAnalysis.riskLevel) : null;
  const t = getTranslations(language);
  const speechLocale = getLanguageOption(language).speechLocale;

  const spokenIntro = `${t.heroTitle} ${t.goldenRuleBody}`;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Hero Section */}
      <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-8 space-y-4 sm:space-y-5">
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.15] max-w-2xl">
              {t.heroTitle}
            </h1>
            <p
              className={`text-neutral-700 dark:text-neutral-300 max-w-2xl ${
                seniorMode ? 'text-lg sm:text-xl leading-relaxed' : 'text-sm sm:text-base leading-relaxed'
              }`}
            >
              {seniorMode ? t.heroSubtitleSenior : t.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('analyzer')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 ${
                  seniorMode ? 'px-6 py-3.5 text-lg' : 'px-5 py-2.5 text-sm'
                }`}
              >
                <ScanSearch className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.analyzeBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('emergency')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-red-700 dark:text-red-200 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-950/60 border border-red-300 dark:border-red-500/50 transition-colors whitespace-nowrap shrink-0 ${
                  seniorMode ? 'px-6 py-3.5 text-lg' : 'px-4 py-2.5 text-sm'
                }`}
              >
                <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                <span>{t.emergencyBtn}</span>
              </button>

              <SpeakButton
                text={spokenIntro}
                label={t.listenGuideBtn}
                stopLabel={t.stopReadingBtn}
                lang={speechLocale}
                seniorMode={seniorMode}
              />
            </div>
          </div>

          {/* Right Summary Column separated by hairline divider */}
          <div className="lg:col-span-4 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-neutral-800 lg:pl-8 space-y-4">
            <div className="flex items-center gap-2.5 text-neutral-950 dark:text-white">
              <PhoneOff className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-base font-bold">
                {t.goldenRuleTitle}
              </h2>
            </div>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {t.goldenRuleBody}
            </p>
            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  {t.helplineTitle}
                </p>
                <p className="font-mono text-2xl font-bold text-neutral-950 dark:text-white tabular-nums">
                  {HELPLINE_INFO.number}
                </p>
              </div>
              <a
                href={HELPLINE_INFO.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-neutral-950 dark:text-white hover:opacity-75 underline underline-offset-4 whitespace-nowrap"
              >
                {HELPLINE_INFO.portalLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Analysis Banner */}
      {latestAnalysis && latestMeta && (
        <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Most Recent Session Analysis · {latestAnalysis.scamType}
            </p>
            <p className="font-display text-lg font-bold text-neutral-950 dark:text-white">
              Estimated Risk Score:{' '}
              <span className={`font-mono tabular-nums ${latestMeta.textClass}`}>
                {latestAnalysis.riskScore}/100 ({latestAnalysis.riskLevel})
              </span>
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 line-clamp-2 max-w-2xl">
              {latestAnalysis.summary}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
            >
              <span>View Full Results</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('report')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-900 dark:text-white bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Safety Report</span>
            </button>
          </div>
        </section>
      )}

      {/* Core Protection Tools Grid */}
      <section className="space-y-4 sm:space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
              {t.howItProtectsTitle}
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              {t.howItProtectsSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleSeniorMode}
            className="text-sm font-semibold text-neutral-950 dark:text-white hover:opacity-75 underline underline-offset-4 self-start sm:self-auto whitespace-nowrap"
          >
            {seniorMode
              ? 'Switch to Standard Interface'
              : 'Need larger text? Turn on Senior Mode'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {[
            {
              icon: ScanSearch,
              title: 'AI Scam Analyzer',
              desc: 'Paste SMS or WhatsApp text, describe a threatening phone call, or upload a chat screenshot for instant AI pattern analysis.',
              cta: 'Open Analyzer',
              page: 'analyzer' as PageId,
            },
            {
              icon: ShieldCheck,
              title: 'Pressure Detector',
              desc: 'Spots fear, fake government authority, artificial deadlines, secrecy demands, emotional pressure, and payment traps.',
              cta: latestAnalysis ? 'Inspect Pressure Map' : 'Try Pressure Detector',
              page: (latestAnalysis ? 'results' : 'analyzer') as PageId,
            },
            {
              icon: MessageSquareHeart,
              title: 'AI Safety Assistant',
              desc: 'Ask calm, practical questions anytime. Get short plain-English guidance without sharing sensitive details.',
              cta: 'Talk to Assistant',
              page: 'assistant' as PageId,
            },
            {
              icon: BookOpen,
              title: 'Scam Awareness Center',
              desc: 'Learn how digital arrest scams hook victims in the first 5 minutes and how real police contact citizens in India.',
              cta: 'Explore Guides',
              page: 'awareness' as PageId,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <Icon
                    className="w-5 h-5 text-neutral-950 dark:text-white"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.page)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950 dark:text-white hover:opacity-75 whitespace-nowrap self-start"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Fictional Demo Scenarios */}
      <section className="space-y-4 sm:space-y-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
            {t.demoSectionTitle}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            {t.demoSectionSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {FICTIONAL_DEMO_SCENARIOS.map((scenario) => (
            <div
              key={scenario.id}
              className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
            >
              <div className="space-y-2">
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  {scenario.categoryHint}
                </p>
                <h3 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                  {scenario.title}
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 line-clamp-3 leading-relaxed">
                  {scenario.content}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                <span className="text-xs text-neutral-600 dark:text-neutral-400">
                  {scenario.channel}
                </span>
                <button
                  type="button"
                  onClick={() => onRunScenario(scenario)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.testLiveAiBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Senior Citizen Accessibility Banner */}
      <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <Volume2
            className="w-6 h-6 text-neutral-950 dark:text-white shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
              Designed for Parents &amp; Senior Citizens Too
            </h2>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 max-w-2xl">
              Turn on Senior Citizen Mode for extra-large text, high-contrast buttons, simplified labels, and one-click voice reading of safety steps.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleSeniorMode}
          className="px-4 py-2.5 rounded-lg text-sm font-semibold text-neutral-950 dark:text-white bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap shrink-0"
        >
          {seniorMode ? 'Disable Senior Mode' : 'Enable Senior Mode'}
        </button>
      </section>
    </div>
  );
}
