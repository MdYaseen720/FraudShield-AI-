import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { AboutProjectPage } from './pages/AboutProjectPage';
import { AwarenessCenterPage } from './pages/AwarenessCenterPage';
import { EmergencyProtectionPage } from './pages/EmergencyProtectionPage';
import { HomeDashboard } from './pages/HomeDashboard';
import { RiskResultsPage } from './pages/RiskResultsPage';
import { SafetyAssistantPage } from './pages/SafetyAssistantPage';
import { SafetyReportPage } from './pages/SafetyReportPage';
import { ScamAnalyzerPage } from './pages/ScamAnalyzerPage';
import { analyzeScamSubmission, ApiRequestError } from './services/api';
import type {
  AnalyzeRequestPayload,
  FictionalScenario,
  LanguageCode,
  PageId,
  ScamAnalysisResult,
  SubmissionType,
} from './types/fraud';

export type ThemeMode = 'light' | 'dark';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [seniorMode, setSeniorMode] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [language, setLanguage] = useState<LanguageCode>('en');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Analyzer form state shared across navigation (transient memory only)
  const [inputType, setInputType] = useState<SubmissionType>('message');
  const [textContent, setTextContent] = useState('');
  const [scenarioLabel, setScenarioLabel] = useState<string | undefined>(undefined);

  // Latest analysis result & network states
  const [latestAnalysis, setLatestAnalysis] = useState<ScamAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisErrorSteps, setAnalysisErrorSteps] = useState<string[]>([]);

  const handleAnalyze = async (payload: AnalyzeRequestPayload) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setAnalysisErrorSteps([]);

    try {
      const result = await analyzeScamSubmission({
        ...payload,
        language: payload.language ?? language,
      });
      setLatestAnalysis(result);
      setActivePage('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setAnalysisError(err.message);
        setAnalysisErrorSteps(err.basicSafetySteps);
      } else {
        setAnalysisError(
          'Unable to complete AI analysis right now. Please treat suspicious requests cautiously and follow the emergency steps.'
        );
        setAnalysisErrorSteps([
          'Hang up any threatening call immediately.',
          'Do not transfer money or share OTPs.',
          'Call 1930 or visit https://cybercrime.gov.in/.',
        ]);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadScenario = (scenario: FictionalScenario) => {
    setInputType(scenario.inputType);
    setTextContent(scenario.content);
    setScenarioLabel(scenario.title);
    setAnalysisError(null);
    setAnalysisErrorSteps([]);
  };

  const handleRunScenarioFromDashboard = (scenario: FictionalScenario) => {
    handleLoadScenario(scenario);
    setActivePage('analyzer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppShell
      activePage={activePage}
      onNavigate={setActivePage}
      seniorMode={seniorMode}
      onToggleSeniorMode={() => setSeniorMode((prev) => !prev)}
      theme={theme}
      onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      language={language}
      onLanguageChange={setLanguage}
      hasAnalysisResult={latestAnalysis !== null}
    >
      {activePage === 'dashboard' && (
        <HomeDashboard
          seniorMode={seniorMode}
          language={language}
          onToggleSeniorMode={() => setSeniorMode((prev) => !prev)}
          onNavigate={setActivePage}
          onRunScenario={handleRunScenarioFromDashboard}
          latestAnalysis={latestAnalysis}
        />
      )}

      {activePage === 'analyzer' && (
        <ScamAnalyzerPage
          seniorMode={seniorMode}
          language={language}
          inputType={inputType}
          onInputTypeChange={setInputType}
          textContent={textContent}
          onTextContentChange={setTextContent}
          scenarioLabel={scenarioLabel}
          onClearScenarioLabel={() => setScenarioLabel(undefined)}
          onLoadScenario={handleLoadScenario}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          errorMessage={analysisError}
          errorSafetySteps={analysisErrorSteps}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'results' && (
        <RiskResultsPage
          analysis={latestAnalysis}
          seniorMode={seniorMode}
          language={language}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'emergency' && (
        <EmergencyProtectionPage
          seniorMode={seniorMode}
          language={language}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'assistant' && (
        <SafetyAssistantPage
          seniorMode={seniorMode}
          language={language}
          latestAnalysis={latestAnalysis}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'awareness' && (
        <AwarenessCenterPage
          seniorMode={seniorMode}
          language={language}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'report' && (
        <SafetyReportPage
          analysis={latestAnalysis}
          seniorMode={seniorMode}
          language={language}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'about' && (
        <AboutProjectPage language={language} onNavigate={setActivePage} />
      )}
    </AppShell>
  );
}
