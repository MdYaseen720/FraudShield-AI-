import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Eye,
  FileText,
  Globe,
  Home,
  Info,
  Menu,
  MessageSquareHeart,
  Moon,
  ScanSearch,
  Shield,
  ShieldAlert,
  Sun,
  X,
} from 'lucide-react';
import type { ThemeMode } from '../App';
import { getTranslations, SUPPORTED_LANGUAGES } from '../i18n/translations';
import type { LanguageCode, PageId } from '../types/fraud';

interface AppShellProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  seniorMode: boolean;
  onToggleSeniorMode: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  hasAnalysisResult: boolean;
  children: React.ReactNode;
}

interface NavItem {
  id: PageId;
  icon: React.ComponentType<{ className?: string }>;
  group: 'primary' | 'resources';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', icon: Home, group: 'primary' },
  { id: 'analyzer', icon: ScanSearch, group: 'primary' },
  { id: 'results', icon: ShieldAlert, group: 'primary' },
  { id: 'emergency', icon: AlertTriangle, group: 'primary' },
  { id: 'assistant', icon: MessageSquareHeart, group: 'primary' },
  { id: 'awareness', icon: BookOpen, group: 'resources' },
  { id: 'report', icon: FileText, group: 'resources' },
  { id: 'about', icon: Info, group: 'resources' },
];

export function AppShell({
  activePage,
  onNavigate,
  seniorMode,
  onToggleSeniorMode,
  theme,
  onToggleTheme,
  language,
  onLanguageChange,
  hasAnalysisResult,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getTranslations(language);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primaryItems = NAV_ITEMS.filter((i) => i.group === 'primary');
  const resourceItems = NAV_ITEMS.filter((i) => i.group === 'resources');

  const renderNavLinks = (items: NavItem[]) =>
    items.map((item) => {
      const Icon = item.icon;
      const isActive = activePage === item.id;
      const isEmergency = item.id === 'emergency';

      return (
        <button
          key={item.id}
          type="button"
          onClick={() => handleSelectPage(item.id)}
          aria-current={isActive ? 'page' : undefined}
          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left transition-colors duration-150 whitespace-nowrap ${
            seniorMode ? 'text-base py-3 font-semibold' : 'text-sm font-medium'
          } ${
            isActive
              ? isEmergency
                ? 'bg-red-600 text-white border border-red-600'
                : 'bg-neutral-950 text-white dark:bg-white dark:text-black border border-neutral-950 dark:border-white'
              : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-transparent'
          }`}
        >
          <span className="flex items-center gap-3 min-w-0">
            <Icon
              className={`w-4 h-4 shrink-0 ${
                isActive
                  ? isEmergency
                    ? 'text-white'
                    : 'text-white dark:text-black'
                  : isEmergency
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-neutral-500 dark:text-neutral-400'
              }`}
              aria-hidden="true"
            />
            <span className="truncate">
              {seniorMode ? t.navSenior[item.id] : t.nav[item.id]}
            </span>
          </span>
          {item.id === 'results' && hasAnalysisResult && (
            <span
              className={`text-xs font-mono shrink-0 ${
                isActive
                  ? 'text-white/80 dark:text-black/75'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              Ready
            </span>
          )}
        </button>
      );
    });

  const renderSidebarFooterControls = (scope: 'desktop' | 'mobile') => (
    <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700">
        <label
          htmlFor={`language-select-${scope}`}
          className="flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-white whitespace-nowrap shrink-0"
        >
          <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.languageLabel}</span>
        </label>
        <select
          id={`language-select-${scope}`}
          aria-label="Select language"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
          className="bg-transparent text-xs font-semibold text-neutral-950 dark:text-white text-right focus:outline-none cursor-pointer min-w-0"
        >
          {SUPPORTED_LANGUAGES.map((opt) => (
            <option
              key={opt.code}
              value={opt.code}
              className="bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white"
            >
              {opt.nativeLabel}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-pressed={theme === 'dark'}
        className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900"
      >
        <span className="flex items-center gap-2">
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{t.backgroundLabel}</span>
        </span>
        <span className="font-mono text-xs">
          {theme === 'dark' ? t.bgBlack : t.bgWhite}
        </span>
      </button>

      <button
        type="button"
        onClick={onToggleSeniorMode}
        aria-pressed={seniorMode}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap ${
          seniorMode
            ? 'bg-neutral-950 text-white dark:bg-white dark:text-black border-neutral-950 dark:border-white'
            : 'bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900'
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t.seniorModeLabel}</span>
        </span>
        <span className="font-mono text-xs shrink-0">{seniorMode ? 'ON' : 'OFF'}</span>
      </button>

      <p className="text-xs text-neutral-600 dark:text-neutral-400 px-1 pt-0.5 leading-relaxed">
        {t.helplineShort}:{' '}
        <span className="font-mono font-semibold text-neutral-950 dark:text-white tabular-nums">
          1930
        </span>
      </p>
    </div>
  );

  return (
    <div
      className={`min-h-[100dvh] w-full flex flex-col lg:flex-row bg-white dark:bg-black text-neutral-950 dark:text-white overflow-x-clip ${
        seniorMode ? 'senior-mode' : ''
      }`}
    >
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Primary Sidebar Navigation"
        className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0A0A0A] sticky top-0 h-[100dvh]"
      >
        <div className="px-6 h-16 flex items-center border-b border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            data-compact="true"
            onClick={() => handleSelectPage('dashboard')}
            className="flex items-center gap-2.5 text-left rounded-md whitespace-nowrap shrink-0"
          >
            <Shield
              className="w-5 h-5 text-neutral-950 dark:text-white shrink-0"
              aria-hidden="true"
            />
            <span className="font-display text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
              Dhokha Shield AI
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          <div className="space-y-1">{renderNavLinks(primaryItems)}</div>
          <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-1">
            <p className="px-3.5 pb-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {t.guidesGroup}
            </p>
            {renderNavLinks(resourceItems)}
          </div>
        </nav>

        {renderSidebarFooterControls('desktop')}
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Responsive Top Bar */}
        <header className="sticky top-0 z-30 h-14 sm:h-16 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              data-compact="true"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-compact="true"
              onClick={() => handleSelectPage('dashboard')}
              className="lg:hidden flex items-center gap-1.5 text-neutral-950 dark:text-white font-display font-bold text-sm sm:text-base whitespace-nowrap shrink-0"
            >
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
              <span>Dhokha Shield AI</span>
            </button>

            <div className="hidden lg:flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 min-w-0">
              <button
                type="button"
                data-compact="true"
                onClick={() => handleSelectPage('dashboard')}
                className="hover:text-neutral-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Dhokha Shield AI
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-neutral-950 dark:text-white font-medium truncate">
                {t.nav[activePage]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white shrink-0">
              <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <select
                aria-label="Select language"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-neutral-950 dark:text-white focus:outline-none cursor-pointer pr-1"
              >
                {SUPPORTED_LANGUAGES.map((opt) => (
                  <option
                    key={opt.code}
                    value={opt.code}
                    className="bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white"
                  >
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              data-compact="true"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to White background'
                  : 'Switch to Black background'
              }
              title={
                theme === 'dark'
                  ? 'Switch to White background'
                  : 'Switch to Black background'
              }
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.bgWhite}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.bgBlack}</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-compact="true"
              onClick={() => handleSelectPage('emergency')}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg font-semibold text-white bg-red-600 hover:bg-red-700 dark:hover:bg-red-500 border border-red-700 dark:border-red-500 transition-colors duration-150 whitespace-nowrap shrink-0 px-2.5 sm:px-4 py-2 text-xs sm:text-sm max-w-[185px] sm:max-w-none"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t.helpNowBtn}</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden flex"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <button
              type="button"
              data-compact="true"
              aria-label="Close navigation backdrop"
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60"
            />
            <div className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#0A0A0A] border-r border-neutral-200 dark:border-neutral-800 flex flex-col h-[100dvh]">
              <div className="px-5 h-14 sm:h-16 flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-neutral-950 dark:text-white">
                  <Shield className="w-5 h-5" aria-hidden="true" />
                  <span className="font-display font-bold">Dhokha Shield AI</span>
                </div>
                <button
                  type="button"
                  data-compact="true"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
                <div className="space-y-1">{renderNavLinks(primaryItems)}</div>
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-1">
                  <p className="px-3.5 pb-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {t.guidesGroup}
                  </p>
                  {renderNavLinks(resourceItems)}
                </div>
              </nav>
              {renderSidebarFooterControls('mobile')}
            </div>
          </div>
        )}

        {/* Fluid Main Viewport matching Phone, Tablet & PC Ratios */}
        <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-9">
          {children}
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-auto">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-600 dark:text-neutral-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Zero permanent conversation storage</span>
              <span aria-hidden="true">·</span>
              <span>
                {t.helplineShort}:{' '}
                <strong className="font-mono text-neutral-950 dark:text-white tabular-nums">
                  1930
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-950 dark:text-white underline underline-offset-2 hover:opacity-75"
              >
                cybercrime.gov.in
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
