import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getLanguageOption,
  getTranslations,
  SUPPORTED_LANGUAGES,
} from './translations';

test('all 5 supported languages provide complete emergency steps, nav items, and pressure labels', () => {
  assert.equal(SUPPORTED_LANGUAGES.length, 5);

  for (const lang of SUPPORTED_LANGUAGES) {
    const t = getTranslations(lang.code);
    assert.ok(t.heroTitle.length > 0, `${lang.code} missing heroTitle`);
    assert.ok(t.helpNowBtn.length > 0, `${lang.code} missing helpNowBtn`);
    assert.equal(t.emergencySteps.length, 6, `${lang.code} should have 6 emergency steps`);
    assert.equal(t.suggestedQuestions.length, 4, `${lang.code} should have 4 suggested questions`);
    assert.equal(Object.keys(t.nav).length, 8, `${lang.code} should have 8 nav items`);
    assert.equal(
      Object.keys(t.pressureCategories).length,
      6,
      `${lang.code} should have 6 pressure categories`
    );
    assert.ok(getLanguageOption(lang.code).speechLocale.endsWith('-IN'));
  }
});
