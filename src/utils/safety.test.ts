import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHighlightedSegments,
  buildRedactedReportSummary,
  getRiskVisualMeta,
  redactSensitiveInfo,
} from './safety';
import type { ScamAnalysisResult } from '../types/fraud';

test('redactSensitiveInfo masks Aadhaar, PAN, phone, OTP, UPI, email, and account numbers', () => {
  const sample =
    'Call +91 98765 43210, send Aadhaar 1234 5678 9012, PAN ABCDE1234F, OTP 482910, UPI fraud@okaxis, email test.user@example.com, acct 12345678901234.';
  const redacted = redactSensitiveInfo(sample);

  assert.equal(redacted.includes('98765'), false);
  assert.equal(redacted.includes('1234 5678 9012'), false);
  assert.equal(redacted.includes('ABCDE1234F'), false);
  assert.equal(redacted.includes('482910'), false);
  assert.equal(redacted.includes('fraud@okaxis'), false);
  assert.equal(redacted.includes('test.user@example.com'), false);
  assert.equal(redacted.includes('12345678901234'), false);
  assert.ok(redacted.includes('[REDACTED-PHONE]'));
  assert.ok(redacted.includes('[REDACTED-ID-NUMBER]'));
  assert.ok(redacted.includes('[REDACTED-PAN]'));
  assert.ok(redacted.includes('[REDACTED-CODE]'));
  assert.ok(redacted.includes('[REDACTED-UPI]'));
  assert.ok(redacted.includes('[REDACTED-EMAIL]'));
});

test('buildHighlightedSegments creates non-overlapping ordered segments matching phrases case-insensitively', () => {
  const source =
    'You are under Digital Arrest. Do not inform your family or police will arrive.';
  const segments = buildHighlightedSegments(source, [
    {
      phrase: 'do not inform your family',
      category: 'Demands for Secrecy',
      explanation: 'Isolation tactic',
      severity: 'Critical',
    },
    {
      phrase: 'Digital Arrest',
      category: 'Fear & Threats',
      explanation: 'No digital arrest exists in Indian law',
      severity: 'Critical',
    },
  ]);

  const reconstructed = segments.map((s) => s.text).join('');
  assert.equal(reconstructed, source);
  const highlighted = segments.filter((s) => s.match);
  assert.equal(highlighted.length, 2);
  assert.equal(highlighted[0].text, 'Digital Arrest');
  assert.equal(highlighted[1].text, 'Do not inform your family');
});

test('getRiskVisualMeta returns explicit non-guaranteed AI estimate labels for all risk levels', () => {
  assert.ok(getRiskVisualMeta('Critical').label.includes('Critical'));
  assert.ok(getRiskVisualMeta('Low').guidanceTone.includes('never treat'));
  assert.ok(getRiskVisualMeta('Uncertain').label.includes('Uncertain'));
});

test('buildRedactedReportSummary redacts sensitive info and includes non-complaint disclaimer', () => {
  const mockResult: ScamAnalysisResult = {
    riskScore: 92,
    riskLevel: 'Critical',
    scamType: 'Digital Arrest Scam',
    summary: 'Classic digital arrest impersonation.',
    detectedRedFlags: ['Demand for secrecy'],
    highlightedPhrases: [],
    psychologicalPressureIndicators: [
      {
        category: 'Fear & Threats',
        detected: true,
        intensity: 'Severe',
        explanation: 'Threatens immediate arrest.',
        evidencePhrases: ['arrest warrant'],
      },
    ],
    recommendedActions: ['Hang up immediately'],
    analysisLimitations: 'AI pattern estimate only.',
    isUncertain: false,
    analyzedAt: '2026-12-04T10:00:00.000Z',
    providerName: 'Gemini (gemini-4-hydrogen)',
    inputType: 'call',
    submittedTextPreview: 'Caller demanded OTP 998877 and transfer to scammer@upi.',
    hadScreenshot: false,
  };

  const summary = buildRedactedReportSummary(mockResult, 'My phone is 9876543210');
  assert.equal(summary.redactedExcerpt.includes('998877'), false);
  assert.equal(summary.redactedExcerpt.includes('scammer@upi'), false);
  assert.equal(summary.redactedNotes.includes('9876543210'), false);
  assert.ok(summary.disclaimer.includes('does NOT file a police complaint'));
  assert.deepEqual(summary.activePressures, ['Fear & Threats (Severe)']);
});
