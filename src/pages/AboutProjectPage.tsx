import { Cpu, Lock, Shield, ShieldCheck } from 'lucide-react';
import { getTranslations } from '../i18n/translations';
import type { LanguageCode, PageId } from '../types/fraud';

interface AboutProjectPageProps {
  language: LanguageCode;
  onNavigate: (page: PageId) => void;
}

export function AboutProjectPage({ language, onNavigate }: AboutProjectPageProps) {
  const t = getTranslations(language);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400">
          PromptWars Bengaluru Challenge
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
          {t.aboutTitle}
        </h1>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-3xl leading-relaxed">
          FraudShield AI is a defensive cybersecurity web application built to interrupt the critical{' '}
          <strong className="text-neutral-950 dark:text-white">Hook stage</strong> of digital arrest and fake police impersonation scams in India—before victims transfer money or surrender sensitive identity credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-neutral-950 dark:text-white" aria-hidden="true" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
              Why Focus on the Hook Stage?
            </h2>
          </div>
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Digital arrest fraudsters succeed not by hacking bank servers, but by engineering intense psychological pressure in the first five minutes: fake police uniforms, forged warrants, threats of immediate arrest, forced secrecy, and artificial transfer deadlines. By surfacing those six pressure tactics visually in plain English, FraudShield AI helps citizens and senior family members break the panic loop immediately.
          </p>
        </section>

        <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-5 h-5 text-neutral-950 dark:text-white" aria-hidden="true" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
              Modular Full-Stack Architecture
            </h2>
          </div>
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            The frontend is built with React, TypeScript, and Tailwind CSS, communicating exclusively with a Node.js + Express backend. All AI calls go through a modular{' '}
            <code className="font-mono text-neutral-950 dark:text-white font-semibold">
              AIProvider
            </code>{' '}
            interface backed by Gemini multimodal text and image analysis, keeping API credentials strictly server-side so providers can be swapped without redesigning the application.
          </p>
        </section>

        <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
              Privacy &amp; Defensive Security Design
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 list-disc pl-5">
            <li>Zero permanent storage of uploaded messages, call notes, or screenshots.</li>
            <li>Strict image MIME type, magic-byte header, and 5 MB upload validation.</li>
            <li>Prompt-injection isolation: submitted text is framed as untrusted data, never executable instructions.</li>
            <li>Automatic redaction of phone numbers, OTPs, PAN, Aadhaar-like numbers, emails, and UPI IDs in downloadable PDF reports.</li>
            <li>Suspicious URLs are rendered strictly as plain text and never opened automatically.</li>
          </ul>
        </section>

        <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
              Honest AI Boundaries &amp; Limitations
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 list-disc pl-5">
            <li>Risk scores (0–100) are AI pattern estimates, never verified statistical probabilities or guarantees of safety.</li>
            <li>FraudShield AI does not verify caller identities, search police databases, or run deepfake detection.</li>
            <li>Generating a Safety Report creates a local PDF reference and does not automatically file a police complaint.</li>
            <li>If the AI service is temporarily unreachable, the app honestly reports the error and displays emergency safety guidance instead of fabricating simulated AI results.</li>
          </ul>
        </section>
      </div>

      <section className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
            Ready to test the analyzer with a fictional scenario?
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Try any of the 4 clearly labeled fictional scenarios to see real AI pattern detection in action.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
        >
          Open AI Scam Analyzer
        </button>
      </section>
    </div>
  );
}
