import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeLanguageCode,
  sanitizeAnalysisOutput,
  sanitizePlainText,
  validateAnalyzeRequest,
  validateChatRequest,
  validateSpeakRequest,
  verifyImageMagicBytes,
} from './validation';

test('validateAnalyzeRequest rejects empty submissions', () => {
  const res = validateAnalyzeRequest({ inputType: 'message', textContent: '   ' });
  assert.equal(res.ok, false);
  assert.ok(res.error);
});

test('validateAnalyzeRequest accepts valid text and rejects unsupported image MIME types', () => {
  const valid = validateAnalyzeRequest({
    inputType: 'message',
    textContent: 'Urgent CBI warrant notice.',
    language: 'kn',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.language, 'kn');

  const badMime = validateAnalyzeRequest({
    inputType: 'screenshot',
    textContent: '',
    imageData: {
      mimeType: 'image/svg+xml',
      base64: Buffer.from('<svg></svg>').toString('base64'),
    },
  });
  assert.equal(badMime.ok, false);
});

test('normalizeLanguageCode allowlists supported Indian languages and falls back to en', () => {
  assert.equal(normalizeLanguageCode('en'), 'en');
  assert.equal(normalizeLanguageCode('kn'), 'kn');
  assert.equal(normalizeLanguageCode('hi'), 'hi');
  assert.equal(normalizeLanguageCode('ta'), 'ta');
  assert.equal(normalizeLanguageCode('te'), 'te');
  assert.equal(normalizeLanguageCode('fr'), 'en');
  assert.equal(normalizeLanguageCode(null), 'en');
  assert.equal(normalizeLanguageCode(123), 'en');
});

test('verifyImageMagicBytes detects valid PNG header and rejects forged PNG bytes', () => {
  const pngHeader = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
  ]);
  assert.equal(verifyImageMagicBytes(pngHeader, 'image/png'), true);

  const fakePng = Buffer.from('not really a png file at all');
  assert.equal(verifyImageMagicBytes(fakePng, 'image/png'), false);
});

test('sanitizePlainText removes HTML tags and control characters', () => {
  const cleaned = sanitizePlainText('<script>alert(1)</script>Stay calm\u0007 now');
  assert.equal(cleaned, 'alert(1)Stay calm now');
});

test('sanitizeAnalysisOutput clamps riskScore and guarantees all 6 psychological pressure categories', () => {
  const result = sanitizeAnalysisOutput(
    {
      riskScore: 145,
      riskLevel: 'Critical',
      scamType: '<b>Digital Arrest</b>',
      summary: 'High threat language detected.',
      detectedRedFlags: ['<img src=x>Urgent arrest threat'],
      highlightedPhrases: [
        {
          phrase: 'Digital Arrest',
          category: 'Fear & Threats',
          explanation: 'Fake legal term',
          severity: 'Critical',
        },
      ],
      psychologicalPressureIndicators: [
        {
          category: 'Fear & Threats',
          detected: true,
          intensity: 'Severe',
          explanation: 'Threatens immediate arrest.',
          evidencePhrases: ['Digital Arrest'],
        },
      ],
      recommendedActions: ['Hang up immediately'],
    },
    {
      providerName: 'Gemini (gemini-4-hydrogen)',
      inputType: 'call',
      submittedText: 'Digital Arrest threat',
      hadScreenshot: false,
    }
  );

  assert.equal(result.riskScore, 100);
  assert.equal(result.scamType, 'Digital Arrest');
  assert.equal(result.detectedRedFlags[0], 'Urgent arrest threat');
  assert.equal(result.psychologicalPressureIndicators.length, 6);
});

test('validateChatRequest ensures last message is from user and normalizes language', () => {
  const invalid = validateChatRequest({
    messages: [{ role: 'assistant', content: 'Hello' }],
  });
  assert.equal(invalid.ok, false);

  const valid = validateChatRequest({
    messages: [{ role: 'user', content: 'Is digital arrest real in India?' }],
    language: 'hi',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.language, 'hi');
});

test('validateSpeakRequest validates text and normalizes target and source languages', () => {
  const empty = validateSpeakRequest({ text: '   ', language: 'kn' });
  assert.equal(empty.ok, false);

  const valid = validateSpeakRequest({
    text: 'High scam risk detected. Hang up immediately.',
    language: 'ta',
    sourceLanguage: 'en',
    seniorMode: true,
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.language, 'ta');
  assert.equal(valid.data?.sourceLanguage, 'en');
  assert.equal(valid.data?.seniorMode, true);
});
