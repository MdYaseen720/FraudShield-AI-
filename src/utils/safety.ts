import type {
  HighlightedPhrase,
  RiskLevel,
  ScamAnalysisResult,
} from '../types/fraud';

/**
 * Redacts common Indian and global sensitive patterns (Aadhaar, PAN, OTPs,
 * phone numbers, UPI IDs, emails, and long account numbers) before exporting
 * or displaying an incident summary report.
 */
export function redactSensitiveInfo(input: string): string {
  if (!input) return '';

  let text = input;

  // Email addresses
  text = text.replace(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    '[REDACTED-EMAIL]'
  );

  // UPI IDs (e.g. name@okaxis, user-desk@upi)
  text = text.replace(
    /\b[A-Za-z0-9._-]{2,}@[A-Za-z]{2,}\b/g,
    '[REDACTED-UPI]'
  );

  // Indian PAN pattern (e.g. ABCDE1234F)
  text = text.replace(/\b[A-Z]{5}[0-9]{4}[A-Z]\b/g, '[REDACTED-PAN]');

  // Aadhaar-like 12-digit numbers (with optional spaces or hyphens)
  text = text.replace(
    /\b(?:\d{4}[\s-]?){2}\d{4}\b/g,
    '[REDACTED-ID-NUMBER]'
  );

  // Phone numbers (+91 or 10-digit Indian mobile numbers)
  text = text.replace(
    /(?:\+91[\s-]?)?(?:\d{5}[\s-]?\d{5}|\b[6-9]\d{9}\b)/g,
    '[REDACTED-PHONE]'
  );

  // OTP / PIN numbers mentioned next to OTP/PIN/code keywords
  text = text.replace(
    /\b(otp|pin|passcode|cvv|code)(\s*(?:is|:|-)?\s*)\d{4,8}\b/gi,
    '$1$2[REDACTED-CODE]'
  );

  // Long bank account / card numbers (9 to 18 digits)
  text = text.replace(/\b\d{9,18}\b/g, '[REDACTED-ACCOUNT]');

  return text;
}

export interface TextHighlightSegment {
  text: string;
  match?: HighlightedPhrase;
}

/**
 * Splits submitted plain text into safe non-overlapping segments so matched
 * suspicious phrases can be highlighted with plain React nodes (no raw HTML).
 */
export function buildHighlightedSegments(
  sourceText: string,
  phrases: HighlightedPhrase[]
): TextHighlightSegment[] {
  if (!sourceText) return [];
  if (!phrases.length) return [{ text: sourceText }];

  const lowerSource = sourceText.toLowerCase();
  const ranges: Array<{ start: number; end: number; match: HighlightedPhrase }> = [];

  for (const item of phrases) {
    const target = item.phrase.trim();
    if (target.length < 3) continue;
    const lowerTarget = target.toLowerCase();
    let searchFrom = 0;

    while (searchFrom < lowerSource.length) {
      const idx = lowerSource.indexOf(lowerTarget, searchFrom);
      if (idx === -1) break;
      const end = idx + target.length;
      const overlaps = ranges.some((r) => idx < r.end && end > r.start);
      if (!overlaps) {
        ranges.push({ start: idx, end, match: item });
        break; // Highlight first clear occurrence per phrase
      }
      searchFrom = idx + 1;
    }
  }

  if (ranges.length === 0) {
    return [{ text: sourceText }];
  }

  ranges.sort((a, b) => a.start - b.start);

  const segments: TextHighlightSegment[] = [];
  let cursor = 0;

  for (const range of ranges) {
    if (range.start > cursor) {
      segments.push({ text: sourceText.slice(cursor, range.start) });
    }
    segments.push({
      text: sourceText.slice(range.start, range.end),
      match: range.match,
    });
    cursor = range.end;
  }

  if (cursor < sourceText.length) {
    segments.push({ text: sourceText.slice(cursor) });
  }

  return segments;
}

export interface RiskVisualMeta {
  level: RiskLevel;
  label: string;
  textClass: string;
  surfaceClass: string;
  borderClass: string;
  strokeHex: string;
  guidanceTone: string;
}

export function getRiskVisualMeta(level: RiskLevel): RiskVisualMeta {
  switch (level) {
    case 'Critical':
      return {
        level,
        label: 'Critical Risk (AI Estimate)',
        textClass: 'text-red-700 dark:text-red-400',
        surfaceClass: 'bg-red-50 dark:bg-red-950/40',
        borderClass: 'border-red-300 dark:border-red-500/45',
        strokeHex: '#DC2626',
        guidanceTone: 'Strong scam indicators detected. Stop interacting immediately.',
      };
    case 'High':
      return {
        level,
        label: 'High Risk (AI Estimate)',
        textClass: 'text-orange-700 dark:text-orange-400',
        surfaceClass: 'bg-orange-50 dark:bg-orange-950/35',
        borderClass: 'border-orange-300 dark:border-orange-500/45',
        strokeHex: '#EA580C',
        guidanceTone: 'Multiple warning signs detected. Do not pay or share information.',
      };
    case 'Medium':
      return {
        level,
        label: 'Medium Risk (AI Estimate)',
        textClass: 'text-amber-800 dark:text-amber-300',
        surfaceClass: 'bg-amber-50 dark:bg-amber-950/35',
        borderClass: 'border-amber-300 dark:border-amber-500/45',
        strokeHex: '#D97706',
        guidanceTone: 'Some suspicious elements spotted. Verify independently before acting.',
      };
    case 'Low':
      return {
        level,
        label: 'Lower Risk (AI Estimate)',
        textClass: 'text-emerald-700 dark:text-emerald-400',
        surfaceClass: 'bg-emerald-50 dark:bg-emerald-950/35',
        borderClass: 'border-emerald-300 dark:border-emerald-500/45',
        strokeHex: '#16A34A',
        guidanceTone: 'Fewer scam patterns detected, but never treat any AI score as a safety guarantee.',
      };
    case 'Uncertain':
    default:
      return {
        level: 'Uncertain',
        label: 'Uncertain — Needs Verification',
        textClass: 'text-neutral-800 dark:text-neutral-200',
        surfaceClass: 'bg-neutral-100 dark:bg-neutral-900',
        borderClass: 'border-neutral-300 dark:border-neutral-700',
        strokeHex: '#52525B',
        guidanceTone: 'Insufficient context to estimate reliably. Verify through official channels.',
      };
  }
}

export function formatAnalysisDate(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return isoDate;
  }
}

/**
 * Builds a structured, redacted safety summary for previewing or exporting.
 */
export function buildRedactedReportSummary(
  analysis: ScamAnalysisResult,
  additionalNotes = ''
): {
  analyzedAtFormatted: string;
  redactedExcerpt: string;
  redactedNotes: string;
  activePressures: string[];
  disclaimer: string;
} {
  const redactedExcerpt = analysis.submittedTextPreview
    ? redactSensitiveInfo(analysis.submittedTextPreview)
    : analysis.hadScreenshot
      ? '[Screenshot was analyzed in transient session memory and is not stored.]'
      : '[No text excerpt recorded.]';

  const redactedNotes = additionalNotes.trim()
    ? redactSensitiveInfo(additionalNotes.trim())
    : '';

  const activePressures = analysis.psychologicalPressureIndicators
    .filter((i) => i.detected)
    .map((i) => `${i.category} (${i.intensity})`);

  return {
    analyzedAtFormatted: formatAnalysisDate(analysis.analyzedAt),
    redactedExcerpt,
    redactedNotes,
    activePressures,
    disclaimer:
      'IMPORTANT NOTICE: Generating or downloading this FraudShield AI Safety Report does NOT file a police complaint or official FIR. The risk score is an AI pattern estimate, not a verified legal finding or probability. To report suspected cyber fraud in India, call 1930 or file directly at https://cybercrime.gov.in/.',
  };
}
