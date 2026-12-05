import { jsPDF } from 'jspdf';
import type { ScamAnalysisResult } from '../types/fraud';
import { buildRedactedReportSummary } from './safety';

/**
 * Generates and downloads a clean, client-side PDF evidence safety report.
 * No report content is uploaded or permanently stored on any server.
 */
export function downloadSafetyReportPdf(
  analysis: ScamAnalysisResult,
  additionalNotes = ''
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const report = buildRedactedReportSummary(analysis, additionalNotes);

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 54) {
      doc.addPage();
      y = 52;
    }
  };

  const addHeading = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(title, margin, y);
    y += 6;
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
  };

  const addParagraph = (text: string, fontSize = 10, color: [number, number, number] = [30, 41, 59]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth);
    for (const line of lines) {
      ensureSpace(15);
      doc.text(line, margin, y);
      y += 14;
    }
    y += 4;
  };

  const addBulletList = (items: string[]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    for (const item of items) {
      const wrapped = doc.splitTextToSize(`• ${item}`, maxWidth - 8);
      for (const line of wrapped) {
        ensureSpace(15);
        doc.text(line, margin + 6, y);
        y += 14;
      }
      y += 3;
    }
  };

  // Header Banner
  doc.setFillColor(11, 22, 44);
  doc.rect(0, 0, pageWidth, 86, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('FraudShield AI — Incident Safety Report', margin, 40);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(191, 219, 254);
  doc.text(
    'Detect the Scam. Break the Pressure. Protect Your Future. | Personal Reference Copy (Redacted)',
    margin,
    60
  );
  y = 108;

  // Important Legal Notice Box
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(239, 68, 68);
  const noticeLines = doc.splitTextToSize(report.disclaimer, maxWidth - 20);
  const boxHeight = noticeLines.length * 13 + 18;
  doc.rect(margin, y, maxWidth, boxHeight, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(153, 27, 27);
  let ny = y + 15;
  for (const line of noticeLines) {
    doc.text(line, margin + 10, ny);
    ny += 13;
  }
  y += boxHeight + 16;

  // Metadata Summary
  addHeading('1. Assessment Overview');
  addParagraph(`Analysis Date & Time: ${report.analyzedAtFormatted}`);
  addParagraph(`Suspected Fraud Category: ${analysis.scamType}`);
  addParagraph(
    `Estimated Risk Level: ${analysis.riskLevel} (AI Pattern Estimate: ${analysis.riskScore}/100 — not a verified probability)`
  );
  addParagraph(
    `Submission Channel: ${
      analysis.inputType === 'call'
        ? 'Suspicious Call Description / Transcript'
        : analysis.inputType === 'screenshot'
          ? 'Uploaded Conversation Screenshot'
          : 'SMS / WhatsApp Message'
    }${analysis.scenarioLabel ? ` | Demo Scenario: ${analysis.scenarioLabel} (Fictional)` : ''}`
  );

  // Plain-English Summary
  addHeading('2. Plain-English Explanation');
  addParagraph(analysis.summary);

  // Warning Signs
  addHeading('3. Identified Warning Signs');
  if (analysis.detectedRedFlags.length > 0) {
    addBulletList(analysis.detectedRedFlags);
  } else {
    addParagraph('No major warning signs were listed in this assessment.');
  }

  // Psychological Pressure Tactics
  addHeading('4. Psychological Pressure Indicators');
  if (report.activePressures.length > 0) {
    addBulletList(report.activePressures);
  } else {
    addParagraph('No strong psychological pressure patterns were highlighted.');
  }

  // Recommended Actions
  addHeading('5. Recommended Immediate Actions');
  addBulletList(analysis.recommendedActions);

  // Redacted Incident Summary
  addHeading('6. Redacted Incident Summary');
  addParagraph(
    'Sensitive patterns such as phone numbers, OTPs, UPI IDs, emails, PAN, Aadhaar-like numbers, and long account numbers are automatically redacted below:'
  );
  addParagraph(report.redactedExcerpt, 9.5, [51, 65, 85]);

  if (report.redactedNotes) {
    addHeading('7. Additional User Notes (Redacted)');
    addParagraph(report.redactedNotes, 9.5, [51, 65, 85]);
  }

  // Limitations & Official Reporting
  addHeading('Official Reporting Channels (India) & Limitations');
  addParagraph(`AI Analysis Limitations: ${analysis.analysisLimitations}`, 9.5, [71, 85, 105]);
  addParagraph(
    'To report suspected financial cyber fraud in India immediately: Call National Cyber Crime Helpline 1930 or submit an official complaint at https://cybercrime.gov.in/.',
    10,
    [15, 23, 42]
  );

  const safeDate = new Date(analysis.analyzedAt).toISOString().slice(0, 10);
  doc.save(`FraudShield-Safety-Report-${safeDate}.pdf`);
}
