import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  FileText,
  Info,
  MessageSquareHeart,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { HighlightedContent } from '../components/HighlightedContent';
import { RiskGauge } from '../components/RiskGauge';
import { SpeakButton } from '../components/SpeakButton';
import { getLanguageOption, getTranslations } from '../i18n/translations';
import type { LanguageCode, PageId, ScamAnalysisResult } from '../types/fraud';
import { formatAnalysisDate, getRiskVisualMeta } from '../utils/safety';

interface RiskResultsPageProps {
  analysis: ScamAnalysisResult | null;
  seniorMode: boolean;
  language: LanguageCode;
  onNavigate: (page: PageId) => void;
}

function getIntensityTextClass(intensity: string): string {
  switch (intensity) {
    case 'Severe':
      return 'text-red-700 dark:text-red-400';
    case 'High':
      return 'text-orange-700 dark:text-orange-400';
    case 'Moderate':
      return 'text-amber-800 dark:text-amber-300';
    case 'Low':
      return 'text-neutral-800 dark:text-neutral-200';
    default:
      return 'text-neutral-500 dark:text-neutral-400';
  }
}

export function RiskResultsPage({
  analysis,
  seniorMode,
  language,
  onNavigate,
}: RiskResultsPageProps) {
  const t = getTranslations(language);
  const speechLocale = getLanguageOption(language).speechLocale;

  if (!analysis) {
    return (
      <div className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-12 text-center space-y-5 max-w-2xl mx-auto">
        <ScanSearch
          className="w-10 h-10 text-neutral-950 dark:text-white mx-auto"
          aria-hidden="true"
        />
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
            No Analysis Results Yet
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-lg mx-auto">
            Submit a suspicious SMS, WhatsApp message, call transcript, or screenshot in the AI Scam Analyzer—or run one of the fictional test scenarios—to see a full risk and psychological pressure breakdown here.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('analyzer')}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            Go to AI Scam Analyzer
          </button>
          <button
            type="button"
            onClick={() => onNavigate('emergency')}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-950/60 border border-red-300 dark:border-red-500/40 transition-colors whitespace-nowrap"
          >
            View Emergency Steps
          </button>
        </div>
      </div>
    );
  }

  const meta = getRiskVisualMeta(analysis.riskLevel);
  const detectedPressures = analysis.psychologicalPressureIndicators.filter(
    (p) => p.detected
  );

  const spokenSummary = [
    `FraudShield AI estimated risk level is ${analysis.riskLevel}, with an AI estimate score of ${analysis.riskScore} out of 100. Remember, this is an AI estimate, not a verified guarantee.`,
    `Suspected category: ${analysis.scamType}.`,
    analysis.summary,
    analysis.recommendedActions.length > 0
      ? `Recommended immediate steps: ${analysis.recommendedActions
          .map((a, idx) => `Step ${idx + 1}: ${a}`)
          .join(' ')}`
      : '',
  ].join(' ');

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Analyzed {formatAnalysisDate(analysis.analyzedAt)}
            <span aria-hidden="true"> · </span>
            {analysis.providerName}
            {analysis.scenarioLabel ? (
              <>
                <span aria-hidden="true"> · </span>
                <span>Fictional Demo: {analysis.scenarioLabel}</span>
              </>
            ) : null}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
            {t.resultsTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SpeakButton
            text={spokenSummary}
            label={t.readResultsBtn}
            stopLabel={t.stopReadingBtn}
            lang={speechLocale}
            seniorMode={seniorMode}
          />
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>{t.generateReportBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('analyzer')}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-900 dark:text-white bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap"
          >
            {t.analyzeAnotherBtn}
          </button>
        </div>
      </div>

      {/* Primary Risk Overview */}
      <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center lg:border-r lg:border-neutral-200 dark:lg:border-neutral-800 lg:pr-6">
            <RiskGauge
              score={analysis.riskScore}
              level={analysis.riskLevel}
              seniorMode={seniorMode}
            />
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Identified Scam Category
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                {analysis.scamType}
              </h2>
              <p className={`text-sm font-semibold ${meta.textClass}`}>
                {meta.guidanceTone}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Simple Explanation
              </p>
              <p
                className={`text-neutral-800 dark:text-neutral-200 leading-relaxed ${
                  seniorMode ? 'text-lg sm:text-xl leading-loose' : 'text-sm sm:text-base'
                }`}
              >
                {analysis.summary}
              </p>
            </div>

            {analysis.isUncertain && (
              <div className="rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 p-4 text-sm text-neutral-900 dark:text-neutral-100">
                <strong>Uncertain Assessment:</strong> There was limited or ambiguous information in this submission. Do not assume this message is safe—verify directly through official channels.
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              {(analysis.riskLevel === 'Critical' || analysis.riskLevel === 'High') && (
                <button
                  type="button"
                  onClick={() => onNavigate('emergency')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 dark:hover:bg-red-500 transition-colors whitespace-nowrap"
                >
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Open Emergency Protection Now</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('assistant')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-900 dark:text-white bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap"
              >
                <MessageSquareHeart className="w-4 h-4" aria-hidden="true" />
                <span>Ask AI Safety Assistant About This</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Psychological Pressure Detector */}
      <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-neutral-950 dark:text-white" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                {t.pressureDetectorTitle}
              </h2>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Scammers rely on six core manipulation tactics to rush victims during the Hook stage.
            </p>
          </div>
          <p className="text-sm font-mono tabular-nums text-neutral-700 dark:text-neutral-300">
            {detectedPressures.length} of 6 tactics detected
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analysis.psychologicalPressureIndicators.map((indicator) => (
            <div
              key={indicator.category}
              className={`rounded-xl p-5 border space-y-2.5 ${
                indicator.detected
                  ? 'bg-orange-50/70 dark:bg-orange-950/20 border-orange-300 dark:border-orange-500/40'
                  : 'bg-neutral-50 dark:bg-black border-neutral-200 dark:border-neutral-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
                  {t.pressureCategories[indicator.category] ?? indicator.category}
                </h3>
                <span
                  className={`text-xs font-mono font-semibold whitespace-nowrap shrink-0 ${getIntensityTextClass(
                    indicator.intensity
                  )}`}
                >
                  {indicator.detected ? indicator.intensity : 'Not Detected'}
                </span>
              </div>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {indicator.explanation}
              </p>
              {indicator.evidencePhrases.length > 0 && (
                <p className="text-xs text-neutral-600 dark:text-neutral-400 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                  Clues:{' '}
                  <span className="text-neutral-950 dark:text-neutral-100">
                    {indicator.evidencePhrases.map((p) => `"${p}"`).join(' · ')}
                  </span>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Highlighted Phrases */}
        <div className="space-y-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
              Highlighted Suspicious Phrases
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Phrases below are highlighted directly from your submission so you can see exactly how manipulation works.
            </p>
          </div>

          <HighlightedContent
            sourceText={analysis.submittedTextPreview}
            phrases={analysis.highlightedPhrases}
            seniorMode={seniorMode}
          />

          {analysis.highlightedPhrases.length > 0 ? (
            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
              {analysis.highlightedPhrases.map((item, index) => (
                <div
                  key={`${item.phrase}-${index}`}
                  className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                      “{item.phrase}”
                    </p>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {item.explanation}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 whitespace-nowrap shrink-0">
                    {t.pressureCategories[item.category] ?? item.category} · {item.severity}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              No specific threatening or manipulative phrases were flagged in this submission.
            </p>
          )}
        </div>
      </section>

      {/* Red Flags & Recommended Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              {t.warningSignsTitle}
            </h2>
          </div>
          {analysis.detectedRedFlags.length > 0 ? (
            <ul className="space-y-3">
              {analysis.detectedRedFlags.map((flag, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-neutral-800 dark:text-neutral-200 leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold text-orange-700 dark:text-orange-400 mt-1 shrink-0 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              No major warning signs were listed, though you should still verify unfamiliar messages through official channels.
            </p>
          )}
        </section>

        <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              {t.recommendedActionsTitle}
            </h2>
          </div>
          <ol className="space-y-3">
            {analysis.recommendedActions.map((action, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-neutral-800 dark:text-neutral-200 leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{action}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Explicit AI Limitations & Non-Guarantee Notice */}
      <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-neutral-950 dark:text-white shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p className="font-semibold text-neutral-950 dark:text-white">
            Important AI Limitations &amp; Disclaimer
          </p>
          <p>{analysis.analysisLimitations}</p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 pt-1">
            The risk score ({analysis.riskScore}/100) is an AI estimate based solely on visible language or screenshot patterns—never a verified probability or a guarantee that a message is safe. FraudShield AI cannot access police records, verify caller identities, or run live database lookups.
          </p>
        </div>
      </section>
    </div>
  );
}
