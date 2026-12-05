import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ImagePlus,
  Loader2,
  MessageSquareText,
  PhoneCall,
  RefreshCw,
  ScanSearch,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { FICTIONAL_DEMO_SCENARIOS, HELPLINE_INFO } from '../data/scenarios';
import { getTranslations } from '../i18n/translations';
import type {
  AnalyzeRequestPayload,
  FictionalScenario,
  LanguageCode,
  PageId,
  SubmissionType,
} from '../types/fraud';

interface ScamAnalyzerPageProps {
  seniorMode: boolean;
  language: LanguageCode;
  inputType: SubmissionType;
  onInputTypeChange: (type: SubmissionType) => void;
  textContent: string;
  onTextContentChange: (value: string) => void;
  scenarioLabel?: string;
  onClearScenarioLabel: () => void;
  onLoadScenario: (scenario: FictionalScenario) => void;
  onAnalyze: (payload: AnalyzeRequestPayload) => Promise<void>;
  isAnalyzing: boolean;
  errorMessage: string | null;
  errorSafetySteps: string[];
  onNavigate: (page: PageId) => void;
}

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export function ScamAnalyzerPage({
  seniorMode,
  language,
  inputType,
  onInputTypeChange,
  textContent,
  onTextContentChange,
  scenarioLabel,
  onClearScenarioLabel,
  onLoadScenario,
  onAnalyze,
  isAnalyzing,
  errorMessage,
  errorSafetySteps,
  onNavigate,
}: ScamAnalyzerPageProps) {
  const t = getTranslations(language);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageData, setImageData] = useState<AnalyzeRequestPayload['imageData']>(undefined);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleFileSelection = (file: File | null) => {
    setLocalError(null);
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setLocalError(
        'Unsupported file format. Please choose a PNG, JPG, or WebP screenshot.'
      );
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setLocalError(
        'File is too large. Please upload a screenshot smaller than 5 MB.'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.split(',')[1] || '';
      if (!base64) {
        setLocalError('Could not read the selected image file. Please try another screenshot.');
        return;
      }
      setImagePreviewUrl(result);
      setImageData({
        mimeType: file.type,
        base64,
        fileName: file.name,
      });
      onInputTypeChange('screenshot');
      onClearScenarioLabel();
    };
    reader.onerror = () => {
      setLocalError('Failed to read the screenshot file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setImagePreviewUrl(null);
    setImageData(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    const trimmed = textContent.trim();
    if (!trimmed && !imageData) {
      setLocalError(
        'Please paste a suspicious message, describe the call, or upload a screenshot first.'
      );
      return;
    }

    if (trimmed.length > 10000) {
      setLocalError('Text is too long. Please keep your submission under 10,000 characters.');
      return;
    }

    await onAnalyze({
      inputType,
      textContent: trimmed,
      imageData,
      seniorMode,
      language,
      scenarioLabel,
    });
  };

  const activeError = localError || errorMessage;

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
          {seniorMode ? t.analyzerTitleSenior : t.analyzerTitle}
        </h1>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-3xl">
          {t.analyzerSubtitle}
        </p>
      </div>

      {/* Privacy Notice */}
      <div className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert
          className="w-5 h-5 text-neutral-950 dark:text-white shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-1">
          <p className="font-semibold text-neutral-950 dark:text-white">
            {t.privacyTitle}
          </p>
          <p>{t.privacyBody}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-6"
          noValidate
        >
          {/* Channel Selector */}
          <div className="space-y-2">
            <span className="block text-sm font-semibold text-neutral-950 dark:text-white">
              {t.step1Label}
            </span>
            <div
              role="tablist"
              aria-label="Submission Type"
              className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-xl bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-neutral-800"
            >
              {(
                [
                  {
                    id: 'message',
                    label: t.tabSms,
                    icon: MessageSquareText,
                  },
                  {
                    id: 'call',
                    label: t.tabCall,
                    icon: PhoneCall,
                  },
                  {
                    id: 'screenshot',
                    label: t.tabScreenshot,
                    icon: ImagePlus,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = inputType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onInputTypeChange(tab.id)}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-neutral-950 text-white dark:bg-white dark:text-black'
                        : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/70 dark:hover:bg-neutral-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {scenarioLabel && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-neutral-100">
              <span>
                Loaded Fictional Demo Scenario: <strong>{scenarioLabel}</strong> (runs through real AI engine)
              </span>
              <button
                type="button"
                data-compact="true"
                onClick={() => {
                  onTextContentChange('');
                  onClearScenarioLabel();
                }}
                className="text-xs font-semibold underline hover:opacity-75 whitespace-nowrap shrink-0"
              >
                Clear
              </button>
            </div>
          )}

          {/* Text Input */}
          <div className="space-y-2">
            <label
              htmlFor="scam-text-input"
              className="block text-sm font-semibold text-neutral-950 dark:text-white"
            >
              {inputType === 'call'
                ? '2. Describe what the caller said or paste a call transcript'
                : inputType === 'screenshot'
                  ? '2. Optional note about the screenshot (or leave blank)'
                  : '2. Paste the suspicious SMS or WhatsApp message'}
            </label>
            <textarea
              id="scam-text-input"
              rows={seniorMode ? 7 : 6}
              value={textContent}
              onChange={(e) => {
                onTextContentChange(e.target.value);
                if (scenarioLabel) onClearScenarioLabel();
                if (localError) setLocalError(null);
              }}
              placeholder={
                inputType === 'call'
                  ? 'Example: A caller wearing a police uniform on WhatsApp video claimed a parcel in my name had illegal items and told me not to hang up or tell my family...'
                  : 'Example: Paste the exact message text here. Do not click any suspicious links inside it.'
              }
              className={`w-full rounded-xl bg-neutral-50 dark:bg-black border border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white px-4 py-3.5 text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-500 resize-y ${
                seniorMode ? 'text-lg leading-relaxed' : 'text-sm sm:text-base'
              }`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              <span>Suspicious URLs are analyzed as plain text and never opened automatically.</span>
              <span className="font-mono tabular-nums">
                {textContent.length.toLocaleString()} / 10,000
              </span>
            </div>
          </div>

          {/* Screenshot Upload */}
          <div className="space-y-2.5">
            <label
              htmlFor="screenshot-upload"
              className="block text-sm font-semibold text-neutral-950 dark:text-white"
            >
              {inputType === 'screenshot'
                ? '3. Upload suspicious conversation screenshot (PNG, JPG, WebP — max 5 MB)'
                : 'Optional: Attach a screenshot of the message or video call'}
            </label>

            <input
              ref={fileInputRef}
              id="screenshot-upload"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleFileSelection(e.target.files?.[0] ?? null)}
              className="sr-only"
            />

            {!imagePreviewUrl ? (
              <div className="rounded-xl border border-dashed border-neutral-400 dark:border-neutral-700 bg-neutral-50 dark:bg-black p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-neutral-900 dark:text-white shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-neutral-950 dark:text-white">
                      Choose a screenshot from your phone or computer
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                      PNG, JPEG, or WebP · Max 5 MB · Analyzed in memory only
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg text-sm font-semibold text-neutral-950 dark:text-white bg-white dark:bg-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap shrink-0"
                >
                  Select Screenshot
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-black p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={imagePreviewUrl}
                    alt="Uploaded suspicious conversation preview"
                    className="w-20 h-20 object-cover rounded-lg border border-neutral-300 dark:border-neutral-700 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-neutral-950 dark:text-white truncate">
                      {imageData?.fileName || 'Attached screenshot'}
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                      Ready for multimodal AI review · Not saved to disk
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearImage}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 border border-red-300 dark:border-red-500/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Remove Image</span>
                </button>
              </div>
            )}
          </div>

          {/* Error Box with Basic Safety Steps */}
          {activeError && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-500/50 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold text-red-900 dark:text-red-100 text-sm">
                    Could Not Complete AI Analysis
                  </p>
                  <p className="text-sm text-red-800 dark:text-red-200 leading-relaxed">
                    {activeError}
                  </p>
                </div>
              </div>

              {errorSafetySteps.length > 0 && (
                <div className="pt-3 border-t border-red-200 dark:border-red-500/30 space-y-2">
                  <p className="text-xs font-semibold text-red-900 dark:text-red-200">
                    While AI analysis is unavailable, follow these basic safety rules immediately:
                  </p>
                  <ul className="list-disc pl-5 text-sm text-neutral-900 dark:text-neutral-200 space-y-1">
                    {errorSafetySteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retry Analysis</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('emergency')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Emergency Protection</span>
                </button>
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
            <button
              type="button"
              onClick={() => {
                onTextContentChange('');
                onClearScenarioLabel();
                handleClearImage();
                setLocalError(null);
              }}
              disabled={isAnalyzing}
              className="w-full sm:w-auto px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-800 dark:text-neutral-200 bg-neutral-50 dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {t.clearFormBtn}
            </button>

            <button
              type="submit"
              disabled={isAnalyzing}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 ${
                seniorMode ? 'px-7 py-3.5 text-lg' : 'px-6 py-3 text-sm'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>{t.analyzingBtn}</span>
                </>
              ) : (
                <>
                  <ScanSearch className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.analyzeSubmitBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Fictional Interactive Test Scenarios Panel */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                {t.scenariosHeading}
              </h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                All examples are fictional. Select one to populate the form and click{' '}
                <strong className="text-neutral-950 dark:text-white">{t.analyzeSubmitBtn}</strong> to run it through the real AI engine.
              </p>
            </div>

            <div className="space-y-3">
              {FICTIONAL_DEMO_SCENARIOS.map((scenario) => {
                const isSelected = scenarioLabel === scenario.title;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    aria-label={`Load fictional scenario: ${scenario.title}`}
                    onClick={() => {
                      handleClearImage();
                      setLocalError(null);
                      onLoadScenario(scenario);
                    }}
                    className={`w-full text-left rounded-lg p-3.5 border transition-colors ${
                      isSelected
                        ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white'
                        : 'bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 text-neutral-900 dark:text-neutral-100'
                    }`}
                  >
                    <p
                      className={`text-xs ${
                        isSelected
                          ? 'text-neutral-300 dark:text-neutral-700'
                          : 'text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {scenario.categoryHint}
                    </p>
                    <p className="font-display text-sm font-bold mt-0.5">
                      {scenario.title}
                    </p>
                    <p
                      className={`text-xs mt-1 line-clamp-2 ${
                        isSelected
                          ? 'text-neutral-300 dark:text-neutral-700'
                          : 'text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {scenario.contextNote}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
            <p className="font-display font-bold text-neutral-950 dark:text-white">
              On an active threatening call right now?
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Do not wait for an analysis. Hang up immediately, call a trusted family member, and dial{' '}
              <strong className="font-mono text-neutral-950 dark:text-white tabular-nums">
                {HELPLINE_INFO.number}
              </strong>{' '}
              if money was transferred.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
