import { useState } from 'react';
import {
  AlertTriangle,
  Download,
  ExternalLink,
  FileText,
  ScanSearch,
  ShieldCheck,
} from 'lucide-react';
import { HELPLINE_INFO } from '../data/scenarios';
import { getTranslations } from '../i18n/translations';
import type { LanguageCode, PageId, ScamAnalysisResult } from '../types/fraud';
import { downloadSafetyReportPdf } from '../utils/pdfReport';
import { buildRedactedReportSummary, getRiskVisualMeta } from '../utils/safety';

interface SafetyReportPageProps {
  analysis: ScamAnalysisResult | null;
  seniorMode: boolean;
  language: LanguageCode;
  onNavigate: (page: PageId) => void;
}

export function SafetyReportPage({
  analysis,
  seniorMode,
  language,
  onNavigate,
}: SafetyReportPageProps) {
  const t = getTranslations(language);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  if (!analysis) {
    return (
      <div className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-12 text-center space-y-5 max-w-2xl mx-auto">
        <FileText
          className="w-10 h-10 text-neutral-950 dark:text-white mx-auto"
          aria-hidden="true"
        />
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
            No Report Ready Yet
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-lg mx-auto">
            Analyze a suspicious message, phone call description, or screenshot first to generate a downloadable, redacted PDF Evidence Safety Report.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
        >
          <ScanSearch className="w-4 h-4" aria-hidden="true" />
          <span>Open AI Scam Analyzer</span>
        </button>
      </div>
    );
  }

  const report = buildRedactedReportSummary(analysis, additionalNotes);
  const riskMeta = getRiskVisualMeta(analysis.riskLevel);

  const handleDownloadPdf = () => {
    downloadSafetyReportPdf(analysis, additionalNotes);
    setDownloadedNotice(true);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
            {t.reportTitle}
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-2xl">
            Review and download a personal, automatically redacted PDF summary of your analysis to share with family, your bank, or when filing an official cybercrime complaint.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap self-start md:self-auto ${
            seniorMode ? 'px-6 py-3.5 text-lg' : 'px-5 py-3 text-sm'
          }`}
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.downloadPdfBtn}</span>
        </button>
      </div>

      {/* Explicit Non-Filing Legal Disclaimer */}
      <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-500/45 p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
          <p className="font-semibold text-neutral-950 dark:text-white">
            This Report Does Not Automatically File a Police Complaint
          </p>
          <p>
            Downloading a FraudShield AI Safety Report only saves a PDF reference document on your own device. To file an official cybercrime complaint in India, call{' '}
            <strong className="font-mono text-neutral-950 dark:text-white tabular-nums">
              {HELPLINE_INFO.number}
            </strong>{' '}
            or submit directly on{' '}
            <a
              href={HELPLINE_INFO.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-neutral-950 dark:text-white hover:opacity-75 inline-flex items-center gap-1"
            >
              <span>{HELPLINE_INFO.portalUrl}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            .
          </p>
        </div>
      </div>

      {downloadedNotice && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-300 dark:border-emerald-500/45 px-5 py-3.5 flex items-center gap-2.5 text-sm text-emerald-900 dark:text-emerald-200"
        >
          <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>
            Your redacted PDF Safety Report has been generated locally and downloaded to your device.
          </span>
        </div>
      )}

      {/* Optional Redacted User Notes */}
      <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-2.5">
        <label
          htmlFor="report-notes"
          className="block text-sm font-semibold text-neutral-950 dark:text-white"
        >
          Optional Incident Notes (automatically redacted before export)
        </label>
        <textarea
          id="report-notes"
          rows={3}
          value={additionalNotes}
          onChange={(e) => setAdditionalNotes(e.target.value)}
          placeholder="Example: Received WhatsApp video call at 4:15 PM; hung up immediately and did not transfer money."
          className="w-full rounded-lg bg-neutral-50 dark:bg-black border border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white px-4 py-3 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-500"
        />
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Phone numbers, Aadhaar-like numbers, PAN, UPI IDs, emails, OTPs, and long account numbers are automatically masked in the preview and PDF.
        </p>
      </section>

      {/* Structured Report Preview */}
      <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              Report Preview (Redacted)
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5 font-mono tabular-nums">
              Analysis Date &amp; Time: {report.analyzedAtFormatted}
            </p>
          </div>
          <p className={`text-sm font-semibold font-mono tabular-nums ${riskMeta.textClass}`}>
            {analysis.riskLevel} · {analysis.riskScore}/100 (AI Estimate)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1">
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Suspected Fraud Category
            </p>
            <p className="font-semibold text-neutral-950 dark:text-white text-base">
              {analysis.scamType}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Detected Psychological Pressures
            </p>
            <p className="text-neutral-800 dark:text-neutral-200">
              {report.activePressures.length > 0
                ? report.activePressures.join(' · ')
                : 'None prominently detected'}
            </p>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
          <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
            Identified Warning Signs
          </h3>
          {analysis.detectedRedFlags.length > 0 ? (
            <ul className="list-disc pl-5 text-sm text-neutral-800 dark:text-neutral-200 space-y-1.5">
              {analysis.detectedRedFlags.map((flag, i) => (
                <li key={i}>{flag}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neutral-600 dark:text-neutral-400">None listed.</p>
          )}
        </div>

        <div className="space-y-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
          <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
            Recommended Immediate Actions
          </h3>
          <ol className="list-decimal pl-5 text-sm text-neutral-800 dark:text-neutral-200 space-y-1.5">
            {analysis.recommendedActions.map((act, i) => (
              <li key={i}>{act}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
          <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
            Redacted Incident Summary
          </h3>
          <div className="rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 p-4 text-sm text-neutral-800 dark:text-neutral-200 whitespace-pre-wrap break-words font-mono">
            {report.redactedExcerpt}
          </div>
          {report.redactedNotes && (
            <div className="rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 p-4 text-sm text-neutral-800 dark:text-neutral-200 whitespace-pre-wrap break-words">
              <strong className="text-neutral-950 dark:text-white">Additional Notes: </strong>
              {report.redactedNotes}
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-2xl">
            {report.disclaimer}
          </p>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.downloadPdfBtn}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
