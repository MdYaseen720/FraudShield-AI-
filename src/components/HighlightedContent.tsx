import type { HighlightedPhrase } from '../types/fraud';
import { buildHighlightedSegments } from '../utils/safety';

interface HighlightedContentProps {
  sourceText: string;
  phrases: HighlightedPhrase[];
  seniorMode?: boolean;
}

function getHighlightTone(severity: HighlightedPhrase['severity']): string {
  switch (severity) {
    case 'Critical':
      return 'bg-red-100 text-red-950 border-b-2 border-red-600 dark:bg-red-500/25 dark:text-red-100 dark:border-red-400';
    case 'High':
      return 'bg-orange-100 text-orange-950 border-b-2 border-orange-600 dark:bg-orange-500/25 dark:text-orange-100 dark:border-orange-400';
    case 'Medium':
      return 'bg-amber-100 text-amber-950 border-b-2 border-amber-600 dark:bg-amber-500/20 dark:text-amber-100 dark:border-amber-400';
    default:
      return 'bg-neutral-200 text-neutral-950 border-b-2 border-neutral-800 dark:bg-neutral-800 dark:text-white dark:border-neutral-400';
  }
}

/**
 * Safely renders user-submitted text using React text nodes (no raw HTML,
 * never turns suspicious URLs into clickable links) and highlights matched
 * psychological pressure phrases inline.
 */
export function HighlightedContent({
  sourceText,
  phrases,
  seniorMode = false,
}: HighlightedContentProps) {
  const segments = buildHighlightedSegments(sourceText, phrases);

  if (!sourceText.trim()) {
    return (
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Analysis was based on your uploaded screenshot. Suspicious phrases detected inside the screenshot are listed below.
      </p>
    );
  }

  return (
    <div
      className={`rounded-xl bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5 leading-relaxed text-neutral-900 dark:text-neutral-100 whitespace-pre-wrap break-words ${
        seniorMode ? 'text-lg leading-loose' : 'text-sm sm:text-[15px]'
      }`}
    >
      {segments.map((seg, idx) =>
        seg.match ? (
          <mark
            key={idx}
            title={`${seg.match.category}: ${seg.match.explanation}`}
            className={`px-1 py-0.5 rounded-sm font-medium ${getHighlightTone(seg.match.severity)}`}
          >
            {seg.text}
          </mark>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </div>
  );
}
