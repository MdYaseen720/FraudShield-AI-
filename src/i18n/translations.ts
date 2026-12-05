import type { LanguageCode, PageId, PressureCategory } from '../types/fraud';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishName: string;
  speechLocale: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English', speechLocale: 'en-IN' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishName: 'Kannada', speechLocale: 'kn-IN' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi', speechLocale: 'hi-IN' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishName: 'Tamil', speechLocale: 'ta-IN' },
  { code: 'te', nativeLabel: 'తెలుగు', englishName: 'Telugu', speechLocale: 'te-IN' },
];

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0]
  );
}

export interface TranslatedEmergencyStep {
  number: number;
  title: string;
  detail: string;
}

export interface UITranslations {
  nav: Record<PageId, string>;
  navSenior: Record<PageId, string>;
  guidesGroup: string;
  helpNowBtn: string;
  languageLabel: string;
  backgroundLabel: string;
  bgWhite: string;
  bgBlack: string;
  seniorModeLabel: string;
  helplineShort: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroSubtitleSenior: string;
  analyzeBtn: string;
  emergencyBtn: string;
  listenGuideBtn: string;
  goldenRuleTitle: string;
  goldenRuleBody: string;
  helplineTitle: string;
  howItProtectsTitle: string;
  howItProtectsSub: string;
  demoSectionTitle: string;
  demoSectionSub: string;
  testLiveAiBtn: string;
  analyzerTitle: string;
  analyzerTitleSenior: string;
  analyzerSubtitle: string;
  privacyTitle: string;
  privacyBody: string;
  step1Label: string;
  tabSms: string;
  tabCall: string;
  tabScreenshot: string;
  analyzeSubmitBtn: string;
  analyzingBtn: string;
  clearFormBtn: string;
  scenariosHeading: string;
  resultsTitle: string;
  readResultsBtn: string;
  generateReportBtn: string;
  analyzeAnotherBtn: string;
  pressureDetectorTitle: string;
  pressureCategories: Record<PressureCategory, string>;
  warningSignsTitle: string;
  recommendedActionsTitle: string;
  emergencyBadge: string;
  emergencyHeading: string;
  emergencyHeadingSenior: string;
  emergencyIntro: string;
  readAllStepsBtn: string;
  stopReadingBtn: string;
  call1930Btn: string;
  openPortalBtn: string;
  sixStepsTitle: string;
  sixStepsSub: string;
  emergencySteps: TranslatedEmergencyStep[];
  assistantTitle: string;
  assistantTitleSenior: string;
  assistantSubtitle: string;
  assistantWelcome: string;
  assistantPlaceholder: string;
  sendBtn: string;
  clearChatBtn: string;
  suggestedQuestions: string[];
  awarenessTitle: string;
  reportTitle: string;
  downloadPdfBtn: string;
  aboutTitle: string;
}

const EN: UITranslations = {
  nav: {
    dashboard: 'Home Dashboard',
    analyzer: 'AI Scam Analyzer',
    results: 'Risk Results',
    emergency: 'Emergency Protection',
    assistant: 'AI Safety Assistant',
    awareness: 'Scam Awareness Center',
    report: 'Safety Report',
    about: 'About the Project',
  },
  navSenior: {
    dashboard: 'Home',
    analyzer: 'Check a Scam',
    results: 'Check Results',
    emergency: 'Urgent Safety Help',
    assistant: 'Ask Safety Helper',
    awareness: 'Learn About Scams',
    report: 'Save Safety Report',
    about: 'About FraudShield',
  },
  guidesGroup: 'Guides & Reports',
  helpNowBtn: 'I Need Help Now',
  languageLabel: 'Language',
  backgroundLabel: 'Background',
  bgWhite: 'White',
  bgBlack: 'Black',
  seniorModeLabel: 'Senior Citizen Mode',
  helplineShort: 'India Cyber Helpline',
  heroKicker: 'PromptWars Bengaluru · Digital Arrest & Impersonation Defense',
  heroTitle: 'Detect the Scam. Break the Pressure. Protect Your Future.',
  heroSubtitle:
    'FraudShield AI spots psychological manipulation during the critical Hook stage of digital arrest and fake police scams in India—helping you pause, verify, and stay safe before losing money or personal data.',
  heroSubtitleSenior:
    'Received a scary call or message claiming to be police, CBI, or a bank? Paste it here. We explain the warning signs in simple words before you lose money.',
  analyzeBtn: 'Analyze a Message',
  emergencyBtn: 'Emergency Steps',
  listenGuideBtn: 'Listen to Guide',
  goldenRuleTitle: 'Remember This Golden Rule',
  goldenRuleBody:
    'There is no such thing as "Digital Arrest" in Indian law. Real police, CBI, ED, or courts never hold you on WhatsApp video or ask for money transfers to prove innocence.',
  helplineTitle: 'India Cyber Fraud Helpline',
  howItProtectsTitle: 'How FraudShield AI Protects You',
  howItProtectsSub: 'No login required. Your conversations are never permanently stored.',
  demoSectionTitle: 'Try Interactive Demo Scenarios',
  demoSectionSub:
    'All four examples below are fictional. Clicking any scenario loads it into the analyzer and runs it through the live AI engine—never predetermined results.',
  testLiveAiBtn: 'Test with Live AI',
  analyzerTitle: 'AI Scam Analyzer',
  analyzerTitleSenior: 'Check a Suspicious Call or Message',
  analyzerSubtitle:
    'Paste suspicious SMS/WhatsApp messages, enter a phone or video call transcript, or upload a conversation screenshot. FraudShield AI analyzes psychological pressure patterns in real time.',
  privacyTitle: 'Privacy Reminder Before You Submit',
  privacyBody:
    'Please remove or hide personal Aadhaar numbers, OTPs, bank passwords, or full account numbers before pasting or uploading screenshots. FraudShield AI never asks for confidential credentials and does not permanently store uploaded conversations.',
  step1Label: '1. Choose what you want to check',
  tabSms: 'SMS / WhatsApp',
  tabCall: 'Phone / Video Call',
  tabScreenshot: 'Upload Screenshot',
  analyzeSubmitBtn: 'Analyze Scam',
  analyzingBtn: 'Analyzing Patterns with AI...',
  clearFormBtn: 'Clear Form',
  scenariosHeading: 'Fictional Test Scenarios',
  resultsTitle: 'Risk Analysis Results',
  readResultsBtn: 'Read Results Aloud',
  generateReportBtn: 'Generate Safety Report',
  analyzeAnotherBtn: 'Analyze Another',
  pressureDetectorTitle: 'AI Psychological Pressure Detector',
  pressureCategories: {
    'Fear & Threats': 'Fear & Threats',
    'Fake Government Authority': 'Fake Government Authority',
    'Urgency & Deadlines': 'Urgency & Deadlines',
    'Demands for Secrecy': 'Demands for Secrecy',
    'Emotional Manipulation': 'Emotional Manipulation',
    'Money or Confidential Info Request': 'Money or Confidential Info Request',
  },
  warningSignsTitle: 'Detected Warning Signs',
  recommendedActionsTitle: 'Recommended Immediate Safety Actions',
  emergencyBadge: 'Emergency Protection Mode · No Sign-In Required',
  emergencyHeading: 'Pause Immediately. Break the Scammer’s Pressure.',
  emergencyHeadingSenior: 'Stop. Breathe. Hang Up the Call Now.',
  emergencyIntro:
    'Indian law has no "digital arrest" over phone or video calls. No real police officer, judge, CBI, ED, or RBI official will ever ask you to stay on camera in secret or transfer money to prove your innocence.',
  readAllStepsBtn: 'Read All Steps Aloud',
  stopReadingBtn: 'Stop Voice Guide',
  call1930Btn: 'Call 1930 Helpline',
  openPortalBtn: 'Open cybercrime.gov.in',
  sixStepsTitle: '6 Immediate Safety Actions',
  sixStepsSub: 'Follow these steps in order if you feel threatened, rushed, or confused.',
  emergencySteps: [
    {
      number: 1,
      title: 'End the suspicious call or video chat immediately',
      detail:
        'Hang up right away. Real Indian police, CBI, ED, or courts NEVER conduct "digital arrest" over WhatsApp, Skype, or phone video calls.',
    },
    {
      number: 2,
      title: 'Do not transfer any money',
      detail:
        'Never send funds to any "RBI verification account", "safe custody account", UPI ID, or bank account requested by a caller—even if they promise a refund.',
    },
    {
      number: 3,
      title: 'Do not share OTPs, passwords, or banking information',
      detail:
        'Keep your Aadhaar number, PAN, ATM PIN, UPI PIN, net-banking password, and SMS OTPs completely private. Never install remote screen-sharing apps.',
    },
    {
      number: 4,
      title: 'Contact a trusted person right away',
      detail:
        'Scammers demand secrecy so you cannot think clearly. Call a spouse, child, friend, or neighbour immediately and tell them what happened.',
    },
    {
      number: 5,
      title: 'Independently verify through official channels',
      detail:
        'Never call back numbers given in the suspicious message. Look up your local police station, bank, or agency number independently on official .gov.in websites.',
    },
    {
      number: 6,
      title: 'Contact your bank immediately if money was transferred',
      detail:
        'If you already transferred funds or shared credentials, call your bank’s official fraud desk immediately to freeze transfers and report to 1930 within the golden hour.',
    },
  ],
  assistantTitle: 'AI Safety Assistant',
  assistantTitleSenior: 'Ask the Safety Helper',
  assistantSubtitle:
    'Get short, calm, practical guidance when dealing with suspicious calls, messages, or pressure tactics.',
  assistantWelcome:
    'Hello, I am the FraudShield AI Safety Assistant. Tell me briefly what happened—such as a threatening call, fake police message, or urgent payment demand—and I will give you calm, practical next steps. Please do not share OTPs, Aadhaar numbers, passwords, or bank details here.',
  assistantPlaceholder:
    'Ask about a suspicious call, threat, or message (do not enter OTPs or passwords)...',
  sendBtn: 'Send',
  clearChatBtn: 'Clear Chat',
  suggestedQuestions: [
    'Someone on WhatsApp video says I am under digital arrest. Is this real?',
    'A caller claiming to be from CBI asked me to transfer money for account verification. What should I do?',
    'How can I check if a police notice or parcel claim is genuine?',
    'My elderly parent is on a scary call right now. How do I help them?',
  ],
  awarenessTitle: 'Scam Awareness Center',
  reportTitle: 'Evidence Safety Report',
  downloadPdfBtn: 'Download PDF Report',
  aboutTitle: 'About FraudShield AI',
};

const KN: UITranslations = {
  nav: {
    dashboard: 'ಮುಖಪುಟ',
    analyzer: 'AI ವಂಚನೆ ಪರಿಶೀಲಕ',
    results: 'ಅಪಾಯದ ಫಲಿತಾಂಶ',
    emergency: 'ತುರ್ತು ರಕ್ಷಣೆ',
    assistant: 'AI ಸುರಕ್ಷತಾ ಸಹಾಯಕ',
    awareness: 'ವಂಚನೆ ಜಾಗೃತಿ ಕೇಂದ್ರ',
    report: 'ಸುರಕ್ಷತಾ ವರದಿ',
    about: 'ಯೋಜನೆಯ ಬಗ್ಗೆ',
  },
  navSenior: {
    dashboard: 'ಮುಖಪುಟ',
    analyzer: 'ಮೋಸ ಪರಿಶೀಲಿಸಿ',
    results: 'ಫಲಿತಾಂಶ ನೋಡಿ',
    emergency: 'ತುರ್ತು ಸಹಾಯ',
    assistant: 'ಸಹಾಯ ಕೇಳಿ',
    awareness: 'ಮೋಸದ ಮಾಹಿತಿ',
    report: 'ವರದಿ ಉಳಿಸಿ',
    about: 'ನಮ್ಮ ಬಗ್ಗೆ',
  },
  guidesGroup: 'ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ವರದಿಗಳು',
  helpNowBtn: 'ನನಗೆ ಈಗ ಸಹಾಯ ಬೇಕು',
  languageLabel: 'ಭಾಷೆ',
  backgroundLabel: 'ಹಿನ್ನೆಲೆ',
  bgWhite: 'ಬಿಳಿ',
  bgBlack: 'ಕಪ್ಪು',
  seniorModeLabel: 'ಹಿರಿಯ ನಾಗರಿಕರ ಮೋಡ್',
  helplineShort: 'ಭಾರತ ಸೈಬರ್ ಸಹಾಯವಾಣಿ',
  heroKicker: 'PromptWars ಬೆಂಗಳೂರು · ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮತ್ತು ನಕಲಿ ಪೊಲೀಸ್ ರಕ್ಷಣೆ',
  heroTitle: 'ವಂಚನೆ ಗುರುತಿಸಿ. ಒತ್ತಡ ಮುರಿಯಿರಿ. ನಿಮ್ಮ ಭವಿಷ್ಯ ರಕ್ಷಿಸಿ.',
  heroSubtitle:
    'ಭಾರತದಲ್ಲಿ ನಡೆಯುವ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮತ್ತು ನಕಲಿ ಪೊಲೀಸ್ ವಂಚನೆಗಳ ಮೊದಲ ಹಂತದಲ್ಲೇ ಮಾನಸಿಕ ಒತ್ತಡವನ್ನು FraudShield AI ಗುರುತಿಸುತ್ತದೆ—ಹಣ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಕಳೆದುಕೊಳ್ಳುವ ಮುನ್ನ ನಿಮ್ಮನ್ನು ಎಚ್ಚರಿಸುತ್ತದೆ.',
  heroSubtitleSenior:
    'ಪೊಲೀಸ್, CBI ಅಥವಾ ಬ್ಯಾಂಕ್ ಹೆಸರಿನಲ್ಲಿ ಭಯಪಡಿಸುವ ಕರೆ ಅಥವಾ ಸಂದೇಶ ಬಂದಿದೆಯೇ? ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ. ನಾವು ಸರಳ ಕನ್ನಡದಲ್ಲಿ ಎಚ್ಚರಿಕೆಗಳನ್ನು ವಿವರಿಸುತ್ತೇವೆ.',
  analyzeBtn: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
  emergencyBtn: 'ತುರ್ತು ಕ್ರಮಗಳು',
  listenGuideBtn: 'ಮಾರ್ಗದರ್ಶಿ ಕೇಳಿ',
  goldenRuleTitle: 'ಈ ಮುಖ್ಯ ನಿಯಮ ನೆನಪಿಡಿ',
  goldenRuleBody:
    'ಭಾರತದ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದೇ ಇಲ್ಲ. ನಿಜವಾದ ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು WhatsApp ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಯಾರನ್ನೂ ಬಂಧಿಸುವುದಿಲ್ಲ ಅಥವಾ ಪರಿಶೀಲನೆಗಾಗಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
  helplineTitle: 'ಭಾರತ ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ',
  howItProtectsTitle: 'FraudShield AI ನಿಮ್ಮನ್ನು ಹೇಗೆ ರಕ್ಷಿಸುತ್ತದೆ',
  howItProtectsSub: 'ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
  demoSectionTitle: 'ಮಾದರಿ ವಂಚನೆ ಪ್ರಕರಣಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ',
  demoSectionSub:
    'ಕೆಳಗಿನ ನಾಲ್ಕು ಉದಾಹರಣೆಗಳು ಕಾಲ್ಪನಿಕವಾಗಿವೆ. ಯಾವುದನ್ನಾದರೂ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಅದು ನೇರವಾಗಿ AI ಎಂಜಿನ್ ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲ್ಪಡುತ್ತದೆ.',
  testLiveAiBtn: 'AI ನೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ',
  analyzerTitle: 'AI ವಂಚನೆ ಪರಿಶೀಲಕ',
  analyzerTitleSenior: 'ಅನುಮಾನಾಸ್ಪದ ಕರೆ ಅಥವಾ ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
  analyzerSubtitle:
    'ಅನುಮಾನಾಸ್ಪದ SMS/WhatsApp ಸಂದೇಶ, ಫೋನ್ ಕರೆಯ ವಿವರ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. FraudShield AI ತಕ್ಷಣವೇ ವಂಚನೆಯ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
  privacyTitle: 'ಸಲ್ಲಿಸುವ ಮೊದಲು ಗೌಪ್ಯತಾ ಎಚ್ಚರಿಕೆ',
  privacyBody:
    'ದಯವಿಟ್ಟು ಆಧಾರ್ ಸಂಖ್ಯೆ, OTP, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಸಲ್ಲಿಸಿ. FraudShield AI ಎಂದಿಗೂ ರಹಸ್ಯ ಮಾಹಿತಿ ಕೇಳುವುದಿಲ್ಲ ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಉಳಿಸುವುದಿಲ್ಲ.',
  step1Label: '1. ನೀವು ಏನನ್ನು ಪರಿಶೀಲಿಸಲು ಬಯಸುತ್ತೀರಿ?',
  tabSms: 'SMS / WhatsApp',
  tabCall: 'ಫೋನ್ / ವೀಡಿಯೊ ಕರೆ',
  tabScreenshot: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್',
  analyzeSubmitBtn: 'ವಂಚನೆ ಪರಿಶೀಲಿಸಿ',
  analyzingBtn: 'AI ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...',
  clearFormBtn: 'ತೆರವುಗೊಳಿಸಿ',
  scenariosHeading: 'ಕಾಲ್ಪನಿಕ ಪರೀಕ್ಷಾ ಮಾದರಿಗಳು',
  resultsTitle: 'ಅಪಾಯದ ವಿಶ್ಲೇಷಣೆ ಫಲಿತಾಂಶ',
  readResultsBtn: 'ಫಲಿತಾಂಶ ಓದಿ ಕೇಳಿ',
  generateReportBtn: 'ಸುರಕ್ಷತಾ ವರದಿ ರಚಿಸಿ',
  analyzeAnotherBtn: 'ಇನ್ನೊಂದು ಪರಿಶೀಲಿಸಿ',
  pressureDetectorTitle: 'AI ಮಾನಸಿಕ ಒತ್ತಡ ಪತ್ತೆದಾರ',
  pressureCategories: {
    'Fear & Threats': 'ಭಯ ಮತ್ತು ಬೆದರಿಕೆ',
    'Fake Government Authority': 'ನಕಲಿ ಸರ್ಕಾರಿ ಅಧಿಕಾರ',
    'Urgency & Deadlines': 'ತುರ್ತು ಮತ್ತು ಸಮಯದ ಒತ್ತಡ',
    'Demands for Secrecy': 'ರಹಸ್ಯವಾಗಿಡುವ ಒತ್ತಾಯ',
    'Emotional Manipulation': 'ಭಾವನಾತ್ಮಕ ಒತ್ತಡ',
    'Money or Confidential Info Request': 'ಹಣ ಅಥವಾ ರಹಸ್ಯ ಮಾಹಿತಿ ಬೇಡಿಕೆ',
  },
  warningSignsTitle: 'ಪತ್ತೆಯಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು',
  recommendedActionsTitle: 'ತಕ್ಷಣ ಕೈಗೊಳ್ಳಬೇಕಾದ ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು',
  emergencyBadge: 'ತುರ್ತು ರಕ್ಷಣಾ ಮೋಡ್ · ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ',
  emergencyHeading: 'ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ. ವಂಚಕರ ಒತ್ತಡವನ್ನು ಮುರಿಯಿರಿ.',
  emergencyHeadingSenior: 'ನಿಲ್ಲಿಸಿ. ಶಾಂತವಾಗಿರಿ. ಈಗಲೇ ಕರೆ ಕಟ್ ಮಾಡಿ.',
  emergencyIntro:
    'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ಫೋನ್ ಅಥವಾ ವೀಡಿಯೊ ಕರೆಯ ಮೂಲಕ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಇಲ್ಲ. ಯಾವುದೇ ನಿಜವಾದ ಪೊಲೀಸ್, ನ್ಯಾಯಾಧೀಶರು, CBI, ED ಅಥವಾ RBI ಅಧಿಕಾರಿಗಳು ಕ್ಯಾಮೆರಾ ಮುಂದೆ ರಹಸ್ಯವಾಗಿ ಇರಲು ಅಥವಾ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳುವುದಿಲ್ಲ.',
  readAllStepsBtn: 'ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ಓದಿ ಕೇಳಿ',
  stopReadingBtn: 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
  call1930Btn: '1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ',
  openPortalBtn: 'cybercrime.gov.in ತೆರೆಯಿರಿ',
  sixStepsTitle: 'ತಕ್ಷಣ ಮಾಡಬೇಕಾದ 6 ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು',
  sixStepsSub: 'ನಿಮಗೆ ಭಯ, ಗೊಂದಲ ಅಥವಾ ಒತ್ತಡ ಅನಿಸಿದರೆ ಈ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.',
  emergencySteps: [
    {
      number: 1,
      title: 'ಅನುಮಾನಾಸ್ಪದ ಕರೆ ಅಥವಾ ವೀಡಿಯೊ ಚಾಟ್ ತಕ್ಷಣ ಕಟ್ ಮಾಡಿ',
      detail:
        'ತಕ್ಷಣ ಫೋನ್ ಕಟ್ ಮಾಡಿ. ನಿಜವಾದ ಪೊಲೀಸ್, CBI ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು WhatsApp ಅಥವಾ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮಾಡುವುದಿಲ್ಲ.',
    },
    {
      number: 2,
      title: 'ಯಾವುದೇ ಹಣವನ್ನು ವರ್ಗಾಯಿಸಬೇಡಿ',
      detail:
        '"RBI ಪರಿಶೀಲನಾ ಖಾತೆ" ಅಥವಾ "ಸೇಫ್ ಕಸ್ಟಡಿ" ಹೆಸರಿನಲ್ಲಿ ಯಾರಿಗೂ UPI ಅಥವಾ ಬ್ಯಾಂಕ್ ಮೂಲಕ ಹಣ ಕಳುಹಿಸಬೇಡಿ.',
    },
    {
      number: 3,
      title: 'OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ',
      detail:
        'ನಿಮ್ಮ ಆಧಾರ್, PAN, ATM/UPI PIN ಮತ್ತು OTP ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಕರೆ ಮಾಡಿದವರು ಹೇಳುವ ಯಾವುದೇ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
    },
    {
      number: 4,
      title: 'ನಂಬಿಕಸ್ಥ ಕುಟುಂಬದವರು ಅಥವಾ ಸ್ನೇಹಿತರಿಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ',
      detail:
        'ವಂಚಕರು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ ಎಂದು ಒತ್ತಾಯಿಸುತ್ತಾರೆ. ತಕ್ಷಣ ನಿಮ್ಮ ಕುಟುಂಬದವರಿಗೆ ಅಥವಾ ನೆರೆಹೊರೆಯವರಿಗೆ ವಿಷಯ ತಿಳಿಸಿ.',
    },
    {
      number: 5,
      title: 'ಅಧಿಕೃತ ಮೂಲಗಳಿಂದ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ',
      detail:
        'ಸಂದೇಶದಲ್ಲಿ ಬಂದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ. ನಿಮ್ಮ ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾಖೆಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
    },
    {
      number: 6,
      title: 'ಹಣ ಕಳುಹಿಸಿದ್ದರೆ ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮತ್ತು 1930 ಗೆ ತಿಳಿಸಿ',
      detail:
        'ಹಣ ಈಗಾಗಲೇ ವರ್ಗಾವಣೆಯಾಗಿದ್ದರೆ ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು 1930 ಸಹಾಯವಾಣಿಯಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
    },
  ],
  assistantTitle: 'AI ಸುರಕ್ಷತಾ ಸಹಾಯಕ',
  assistantTitleSenior: 'ಸುರಕ್ಷತಾ ಸಹಾಯಕರನ್ನು ಕೇಳಿ',
  assistantSubtitle:
    'ಅನುಮಾನಾಸ್ಪದ ಕರೆ, ಸಂದೇಶ ಅಥವಾ ಬೆದರಿಕೆಯ ಬಗ್ಗೆ ಶಾಂತವಾದ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಸಲಹೆ ಪಡೆಯಿರಿ.',
  assistantWelcome:
    'ನಮಸ್ಕಾರ, ನಾನು FraudShield AI ಸುರಕ್ಷತಾ ಸಹಾಯಕ. ನಿಮಗೆ ಬಂದ ಅನುಮಾನಾಸ್ಪದ ಕರೆ ಅಥವಾ ಸಂದೇಶದ ಬಗ್ಗೆ ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸಿ. ದಯವಿಟ್ಟು OTP, ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಬೇಡಿ.',
  assistantPlaceholder: 'ಅನುಮಾನಾಸ್ಪದ ಕರೆ ಅಥವಾ ಸಂದೇಶದ ಬಗ್ಗೆ ಕೇಳಿ (OTP/ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಬೇಡಿ)...',
  sendBtn: 'ಕಳುಹಿಸಿ',
  clearChatBtn: 'ಚಾಟ್ ಅಳಿಸಿ',
  suggestedQuestions: [
    'WhatsApp ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ನಾನು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್‌ನಲ್ಲಿದ್ದೇನೆ ಎನ್ನುತ್ತಿದ್ದಾರೆ. ಇದು ನಿಜವೇ?',
    'CBI ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿ ಖಾತೆ ಪರಿಶೀಲನೆಗೆ ಹಣ ಕಳುಹಿಸಲು ಕೇಳುತ್ತಿದ್ದಾರೆ. ಏನು ಮಾಡಲಿ?',
    'ಪೊಲೀಸ್ ನೋಟಿಸ್ ಅಥವಾ ಪಾರ್ಸೆಲ್ ದೂರು ನಿಜವೇ ಎಂದು ಹೇಗೆ ಪರಿಶೀಲಿಸುವುದು?',
    'ನನ್ನ ಹಿರಿಯ ಪೋಷಕರು ಭಯಪಡಿಸುವ ಕರೆಯಲ್ಲಿದ್ದಾರೆ. ಅವರಿಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
  ],
  awarenessTitle: 'ವಂಚನೆ ಜಾಗೃತಿ ಕೇಂದ್ರ',
  reportTitle: 'ಸುರಕ್ಷತಾ ಸಾಕ್ಷ್ಯ ವರದಿ',
  downloadPdfBtn: 'PDF ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
  aboutTitle: 'FraudShield AI ಬಗ್ಗೆ',
};

const HI: UITranslations = {
  nav: {
    dashboard: 'होम डैशबोर्ड',
    analyzer: 'AI स्कैम जाँच',
    results: 'जोखिम परिणाम',
    emergency: 'आपातकालीन सुरक्षा',
    assistant: 'AI सुरक्षा सहायक',
    awareness: 'जागरूकता केंद्र',
    report: 'सुरक्षा रिपोर्ट',
    about: 'प्रोजेक्ट के बारे में',
  },
  navSenior: {
    dashboard: 'होम',
    analyzer: 'धोखाधड़ी जाँचें',
    results: 'परिणाम देखें',
    emergency: 'तुरंत मदद',
    assistant: 'सहायक से पूछें',
    awareness: 'स्कैम की जानकारी',
    report: 'रिपोर्ट सेव करें',
    about: 'हमारे बारे में',
  },
  guidesGroup: 'गाइड और रिपोर्ट',
  helpNowBtn: 'मुझे अभी मदद चाहिए',
  languageLabel: 'भाषा',
  backgroundLabel: 'बैकग्राउंड',
  bgWhite: 'सफ़ेद',
  bgBlack: 'काला',
  seniorModeLabel: 'वरिष्ठ नागरिक मोड',
  helplineShort: 'भारत साइबर हेल्पलाइन',
  heroKicker: 'PromptWars बेंगलुरु · डिजिटल अरेस्ट और नकली पुलिस सुरक्षा',
  heroTitle: 'स्कैम पहचानें। दबाव तोड़ें। अपना भविष्य सुरक्षित रखें।',
  heroSubtitle:
    'FraudShield AI भारत में डिजिटल अरेस्ट और नकली पुलिस स्कैम के शुरुआती चरण में मानसिक दबाव और धमकी को पहचानता है—ताकि पैसा या निजी जानकारी खोने से पहले आप सुरक्षित कदम उठा सकें।',
  heroSubtitleSenior:
    'क्या पुलिस, CBI या बैंक के नाम से कोई डरावना कॉल या मैसेज आया है? यहाँ पेस्ट करें। हम आसान भाषा में खतरे के संकेत बताएँगे।',
  analyzeBtn: 'मैसेज जाँचें',
  emergencyBtn: 'आपातकालीन कदम',
  listenGuideBtn: 'गाइड सुनें',
  goldenRuleTitle: 'यह सबसे ज़रूरी नियम याद रखें',
  goldenRuleBody:
    'भारतीय कानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं होता। असली पुलिस, CBI, ED या अदालत कभी भी WhatsApp वीडियो कॉल पर गिरफ्तार नहीं करते और न ही जांच के नाम पर पैसे ट्रांसफर करने को कहते हैं।',
  helplineTitle: 'भारत राष्ट्रीय साइबर धोखाधड़ी हेल्पलाइन',
  howItProtectsTitle: 'FraudShield AI आपकी कैसे मदद करता है',
  howItProtectsSub: 'किसी लॉगिन की ज़रूरत नहीं। आपकी चैट स्थायी रूप से सेव नहीं होती।',
  demoSectionTitle: 'डेमो उदाहरण आज़माएँ',
  demoSectionSub:
    'नीचे दिए गए चारों उदाहरण काल्पनिक (fictional) हैं। किसी पर भी क्लिक करने पर वह असली AI इंजन से जाँचा जाता है।',
  testLiveAiBtn: 'लाइव AI से जाँचें',
  analyzerTitle: 'AI स्कैम विश्लेषक',
  analyzerTitleSenior: 'संदिग्ध कॉल या मैसेज की जाँच करें',
  analyzerSubtitle:
    'संदिग्ध SMS/WhatsApp मैसेज पेस्ट करें, कॉल का विवरण लिखें या स्क्रीनशॉट अपलोड करें। FraudShield AI तुरंत चेतावनी के संकेतों का विश्लेषण करता है।',
  privacyTitle: 'जमा करने से पहले गोपनीयता सूचना',
  privacyBody:
    'कृपया अपना आधार नंबर, OTP, बैंक पासवर्ड या पूरा खाता नंबर हटाकर ही मैसेज या स्क्रीनशॉट डालें। हम कभी भी गोपनीय जानकारी नहीं माँगते और डेटा स्थायी रूप से स्टोर नहीं करते।',
  step1Label: '1. आप क्या जाँचना चाहते हैं?',
  tabSms: 'SMS / WhatsApp',
  tabCall: 'फोन / वीडियो कॉल',
  tabScreenshot: 'स्क्रीनशॉट अपलोड',
  analyzeSubmitBtn: 'स्कैम जाँचें',
  analyzingBtn: 'AI विश्लेषण कर रहा है...',
  clearFormBtn: 'साफ़ करें',
  scenariosHeading: 'काल्पनिक परीक्षण उदाहरण',
  resultsTitle: 'जोखिम विश्लेषण परिणाम',
  readResultsBtn: 'परिणाम सुनें',
  generateReportBtn: 'सुरक्षा रिपोर्ट बनाएँ',
  analyzeAnotherBtn: 'दूसरा जाँचें',
  pressureDetectorTitle: 'AI मानसिक दबाव पहचानकर्ता',
  pressureCategories: {
    'Fear & Threats': 'डर और धमकी',
    'Fake Government Authority': 'नकली सरकारी अधिकारी',
    'Urgency & Deadlines': 'जल्दबाज़ी और समय सीमा',
    'Demands for Secrecy': 'गोपनीय रखने का दबाव',
    'Emotional Manipulation': 'भावनात्मक हेरफेर',
    'Money or Confidential Info Request': 'पैसे या गोपनीय जानकारी की माँग',
  },
  warningSignsTitle: 'पहचाने गए चेतावनी संकेत',
  recommendedActionsTitle: 'तुरंत करने योग्य सुरक्षा कदम',
  emergencyBadge: 'आपातकालीन सुरक्षा मोड · लॉगिन की आवश्यकता नहीं',
  emergencyHeading: 'तुरंत रुकें। स्कैमर का दबाव तोड़ें।',
  emergencyHeadingSenior: 'रुकें। शांत रहें। अभी कॉल काट दें।',
  emergencyIntro:
    'भारतीय कानून में फोन या वीडियो कॉल पर कोई "डिजिटल अरेस्ट" नहीं होता। कोई भी असली पुलिस, जज, CBI, ED या RBI अधिकारी आपसे चुपचाप कैमरे पर रहने या पैसे भेजने के लिए नहीं कहेगा।',
  readAllStepsBtn: 'सभी कदम सुनें',
  stopReadingBtn: 'बोलना बंद करें',
  call1930Btn: '1930 हेल्पलाइन पर कॉल करें',
  openPortalBtn: 'cybercrime.gov.in खोलें',
  sixStepsTitle: '6 तुरंत सुरक्षा कदम',
  sixStepsSub: 'यदि कोई आपको डरा रहा है या जल्दी करने को कह रहा है, तो क्रम से ये कदम अपनाएँ।',
  emergencySteps: [
    {
      number: 1,
      title: 'संदिग्ध फोन या वीडियो कॉल तुरंत काट दें',
      detail:
        'तुरंत कॉल बंद करें। असली पुलिस, CBI या कोर्ट कभी WhatsApp या वीडियो कॉल पर डिजिटल अरेस्ट नहीं करते।',
    },
    {
      number: 2,
      title: 'कोई भी पैसा ट्रांसफर न करें',
      detail:
        '"RBI वेरिफिकेशन अकाउंट" या "सेफ कस्टडी" के नाम पर किसी भी UPI या बैंक खाते में पैसे न भेजें।',
    },
    {
      number: 3,
      title: 'OTP, पासवर्ड या बैंक जानकारी किसी को न बताएँ',
      detail:
        'अपना आधार, PAN, ATM/UPI PIN और OTP पूरी तरह गोपनीय रखें। कॉलर के कहने पर कोई भी स्क्रीन-शेयरिंग ऐप इंस्टॉल न करें।',
    },
    {
      number: 4,
      title: 'तुरंत किसी भरोसेमंद व्यक्ति से बात करें',
      detail:
        'ठग आपको अकेला रखना चाहते हैं। तुरंत अपने परिवार, बच्चों या किसी करीबी दोस्त को फोन करके पूरी बात बताएँ।',
    },
    {
      number: 5,
      title: 'अधिकारिक माध्यम से खुद पुष्टि करें',
      detail:
        'संदिग्ध मैसेज में दिए नंबर पर कॉल न करें। सीधे अपने नज़दीकी पुलिस स्टेशन, बैंक या आधिकारिक .gov.in वेबसाइट से जाँच करें।',
    },
    {
      number: 6,
      title: 'पैसे चले गए हों तो तुरंत बैंक और 1930 को सूचित करें',
      detail:
        'यदि पैसा ट्रांसफर हो चुका है तो तुरंत अपने बैंक को कॉल करें और 1930 पर रिपोर्ट करें ताकि रकम फ्रीज़ की जा सके।',
    },
  ],
  assistantTitle: 'AI सुरक्षा सहायक',
  assistantTitleSenior: 'सुरक्षा सहायक से पूछें',
  assistantSubtitle:
    'संदिग्ध कॉल, मैसेज या दबाव की स्थिति में शांत, संक्षिप्त और व्यावहारिक सलाह पाएँ।',
  assistantWelcome:
    'नमस्ते, मैं FraudShield AI सुरक्षा सहायक हूँ। संक्षेप में बताएँ कि क्या हुआ—जैसे कोई धमकी भरा कॉल या नकली पुलिस मैसेज—और मैं आपको आसान सुरक्षित कदम बताऊँगा। कृपया OTP, आधार या बैंक पासवर्ड यहाँ न लिखें।',
  assistantPlaceholder: 'संदिग्ध कॉल या मैसेज के बारे में पूछें (OTP या पासवर्ड न लिखें)...',
  sendBtn: 'भेजें',
  clearChatBtn: 'चैट साफ़ करें',
  suggestedQuestions: [
    'WhatsApp वीडियो कॉल पर कोई कह रहा है कि मैं डिजिटल अरेस्ट में हूँ। क्या यह सच है?',
    'CBI अधिकारी बनकर कोई अकाउंट वेरिफिकेशन के लिए पैसे माँग रहा है। मैं क्या करूँ?',
    'कैसे पता करूँ कि पुलिस नोटिस या पार्सल का दावा असली है या नकली?',
    'मेरे बुज़ुर्ग माता-पिता अभी एक डरावने कॉल पर हैं। उनकी मदद कैसे करूँ?',
  ],
  awarenessTitle: 'स्कैम जागरूकता केंद्र',
  reportTitle: 'साक्ष्य सुरक्षा रिपोर्ट',
  downloadPdfBtn: 'PDF रिपोर्ट डाउनलोड करें',
  aboutTitle: 'FraudShield AI के बारे में',
};

const TA: UITranslations = {
  nav: {
    dashboard: 'முகப்பு',
    analyzer: 'AI மோசடி சரிபார்ப்பு',
    results: 'ஆபத்து முடிவுகள்',
    emergency: 'அவசர பாதுகாப்பு',
    assistant: 'AI பாதுகாப்பு உதவியாளர்',
    awareness: 'விழிப்புணர்வு மையம்',
    report: 'பாதுகாப்பு அறிக்கை',
    about: 'திட்டம் பற்றி',
  },
  navSenior: {
    dashboard: 'முகப்பு',
    analyzer: 'மோசடி சரிபார்',
    results: 'முடிவுகள்',
    emergency: 'அவசர உதவி',
    assistant: 'உதவி கேளுங்கள்',
    awareness: 'மோசடி தகவல்கள்',
    report: 'அறிக்கை சேமி',
    about: 'எங்களைப் பற்றி',
  },
  guidesGroup: 'வழிகாட்டிகள் & அறிக்கைகள்',
  helpNowBtn: 'எனக்கு உடனே உதவி தேவை',
  languageLabel: 'மொழி',
  backgroundLabel: 'பின்னணி',
  bgWhite: 'வெள்ளை',
  bgBlack: 'கருப்பு',
  seniorModeLabel: 'மூத்த குடிமக்கள் முறை',
  helplineShort: 'இந்திய சைபர் உதவி எண்',
  heroKicker: 'PromptWars பெங்களூரு · டிஜிட்டல் அரெஸ்ட் & போலி போலீஸ் பாதுகாப்பு',
  heroTitle: 'மோசடியை கண்டறியுங்கள். அழுத்தத்தை உடையுங்கள். உங்கள் எதிர்காலத்தை காப்பாற்றுங்கள்.',
  heroSubtitle:
    'இந்தியாவில் நடக்கும் டிஜிட்டல் அரெஸ்ட் மற்றும் போலி போலீஸ் மோசடிகளின் முதல் கட்டத்திலேயே உளவியல் அழுத்தத்தை FraudShield AI அடையாளம் கண்டு உங்களை பாதுகாக்கிறது.',
  heroSubtitleSenior:
    'போலீஸ், CBI அல்லது வங்கி என்ற பெயரில் பயமுறுத்தும் அழைப்பு அல்லது செய்தி வந்ததா? இங்கே ஒட்டுங்கள். எளிய தமிழில் எச்சரிக்கையை விளக்குகிறோம்.',
  analyzeBtn: 'செய்தியை சரிபார்',
  emergencyBtn: 'அவசர நடவடிக்கைகள்',
  listenGuideBtn: 'வழிகாட்டியைக் கேளுங்கள்',
  goldenRuleTitle: 'இந்த முக்கிய விதியை நினைவில் கொள்ளுங்கள்',
  goldenRuleBody:
    'இந்திய சட்டத்தில் "டிஜிட்டல் அரெஸ்ட்" என்ற ஒன்று இல்லை. உண்மையான போலீஸ், CBI, ED அல்லது நீதிமன்றங்கள் WhatsApp வீடியோ அழைப்பில் கைது செய்யவோ சரிபார்ப்புக்கு பணம் கேட்கவோ மாட்டார்கள்.',
  helplineTitle: 'இந்திய சைபர் மோசடி உதவி எண்',
  howItProtectsTitle: 'FraudShield AI உங்களை எவ்வாறு பாதுகாக்கிறது',
  howItProtectsSub: 'உள்நுழைவு தேவையில்லை. உங்கள் உரையாடல்கள் நிரந்தரமாக சேமிக்கப்படாது.',
  demoSectionTitle: 'மாதிரி மோசடிகளை சோதித்துப் பாருங்கள்',
  demoSectionSub:
    'கீழே உள்ள நான்கு எடுத்துக்காட்டுகளும் கற்பனையானவை. எதை கிளிக் செய்தாலும் அது நேரடி AI மூலம் பகுப்பாய்வு செய்யப்படும்.',
  testLiveAiBtn: 'AI மூலம் சோதிக்கவும்',
  analyzerTitle: 'AI மோசடி பகுப்பாய்வி',
  analyzerTitleSenior: 'சந்தேக அழைப்பு அல்லது செய்தியை சரிபார்',
  analyzerSubtitle:
    'சந்தேகத்திற்கிடமான SMS/WhatsApp செய்தி, அழைப்பு விவரம் அல்லது ஸ்கிரீன்ஷாட்டை பதிவேற்றவும். FraudShield AI உடனடியாக எச்சரிக்கை அறிகுறிகளைக் கண்டறியும்.',
  privacyTitle: 'சமர்ப்பிக்கும் முன் தனியுரிமை நினைவூட்டல்',
  privacyBody:
    'ஆதார் எண், OTP, வங்கி கடவுச்சொல் அல்லது கணக்கு எண்களை நீக்கி சமர்ப்பிக்கவும். FraudShield AI ரகசிய தகவல்களை கேட்காது மற்றும் நிரந்தரமாக சேமிக்காது.',
  step1Label: '1. எதை சரிபார்க்க விரும்புகிறீர்கள்?',
  tabSms: 'SMS / WhatsApp',
  tabCall: 'தொலைபேசி / வீடியோ அழைப்பு',
  tabScreenshot: 'ஸ்கிரீன்ஷாட் பதிவேற்றம்',
  analyzeSubmitBtn: 'மோசடியை பகுப்பாய்வு செய்',
  analyzingBtn: 'AI பகுப்பாய்வு செய்கிறது...',
  clearFormBtn: 'அழி',
  scenariosHeading: 'கற்பனை சோதனை மாதிரிகள்',
  resultsTitle: 'ஆபத்து பகுப்பாய்வு முடிவுகள்',
  readResultsBtn: 'முடிவுகளைக் கேளுங்கள்',
  generateReportBtn: 'பாதுகாப்பு அறிக்கை உருவாக்கு',
  analyzeAnotherBtn: 'மற்றொன்றை சரிபார்',
  pressureDetectorTitle: 'AI உளவியல் அழுத்த கண்டறிதல்',
  pressureCategories: {
    'Fear & Threats': 'பயம் மற்றும் மிரட்டல்',
    'Fake Government Authority': 'போலி அரசு அதிகாரி',
    'Urgency & Deadlines': 'அவசர காலக்கெடு',
    'Demands for Secrecy': 'ரகசியமாக வைக்க வற்புறுத்தல்',
    'Emotional Manipulation': 'உணர்ச்சி அழுத்தம்',
    'Money or Confidential Info Request': 'பணம் அல்லது ரகசிய தகவல் கோரிக்கை',
  },
  warningSignsTitle: 'கண்டறியப்பட்ட எச்சரிக்கை அறிகுறிகள்',
  recommendedActionsTitle: 'உடனடி பாதுகாப்பு நடவடிக்கைகள்',
  emergencyBadge: 'அவசர பாதுகாப்பு முறை · உள்நுழைவு தேவையில்லை',
  emergencyHeading: 'உடனே நிறுத்துங்கள். மோசடியாளரின் அழுத்தத்தை உடையுங்கள்.',
  emergencyHeadingSenior: 'நிறுத்துங்கள். அமைதியாக இருங்கள். அழைப்பை உடனே துண்டியுங்கள்.',
  emergencyIntro:
    'இந்திய சட்டத்தில் தொலைபேசி அல்லது வீடியோ அழைப்பில் "டிஜிட்டல் அரெஸ்ட்" கிடையாது. உண்மையான போலீஸ், நீதிபதி, CBI, ED அல்லது RBI அதிகாரிகள் பணம் அனுப்பக் கேட்க மாட்டார்கள்.',
  readAllStepsBtn: 'அனைத்து படிகளையும் கேளுங்கள்',
  stopReadingBtn: 'நிறுத்து',
  call1930Btn: '1930 உதவி எண்ணை அழைக்கவும்',
  openPortalBtn: 'cybercrime.gov.in திறக்கவும்',
  sixStepsTitle: 'உடனடி 6 பாதுகாப்பு நடவடிக்கைகள்',
  sixStepsSub: 'பயம் அல்லது அவசர அழுத்தம் இருந்தால் இந்த படிகளை வரிசையாக பின்பற்றுங்கள்.',
  emergencySteps: [
    {
      number: 1,
      title: 'சந்தேக அழைப்பு அல்லது வீடியோ அழைப்பை உடனே துண்டியுங்கள்',
      detail:
        'உடனே அழைப்பை வெட்டுங்கள். உண்மையான போலீஸ் அல்லது CBI WhatsApp வீடியோ அழைப்பில் கைது செய்வதில்லை.',
    },
    {
      number: 2,
      title: 'எந்தப் பணமும் அனுப்ப வேண்டாம்',
      detail:
        '"RBI சரிபார்ப்பு கணக்கு" அல்லது "பாதுகாப்பு கணக்கு" என்ற பெயரில் UPI அல்லது வங்கி மூலம் பணம் அனுப்ப வேண்டாம்.',
    },
    {
      number: 3,
      title: 'OTP, கடவுச்சொல் அல்லது வங்கி விவரங்களைப் பகிர வேண்டாம்',
      detail:
        'ஆதார், PAN, ATM/UPI PIN மற்றும் OTP-ஐ யாருக்கும் சொல்ல வேண்டாம். அழைப்பாளர் கூறும் ஆப்களை நிறுவ வேண்டாம்.',
    },
    {
      number: 4,
      title: 'நம்பகமான குடும்பத்தினர் அல்லது நண்பரை உடனே அழைக்கவும்',
      detail:
        'மோசடியாளர்கள் யாரிடமும் சொல்ல வேண்டாம் என்பார்கள். உடனே உங்கள் குடும்பத்தினரிடம் நடப்பதைச் சொல்லுங்கள்.',
    },
    {
      number: 5,
      title: 'அதிகாரப்பூர்வ வழிகளில் சுயமாக சரிபார்க்கவும்',
      detail:
        'சந்தேக செய்தியில் உள்ள எண்ணை அழைக்க வேண்டாம். அருகிலுள்ள காவல் நிலையம் அல்லது வங்கியை நேரடியாக தொடர்பு கொள்ளவும்.',
    },
    {
      number: 6,
      title: 'பணம் அனுப்பிவிட்டால் உடனே வங்கி மற்றும் 1930-க்கு தெரிவிக்கவும்',
      detail:
        'பணம் ஏற்கனவே அனுப்பப்பட்டிருந்தால் உடனே வங்கியை அழைத்து 1930-ல் புகார் அளிக்கவும்.',
    },
  ],
  assistantTitle: 'AI பாதுகாப்பு உதவியாளர்',
  assistantTitleSenior: 'பாதுகாப்பு உதவியாளரிடம் கேளுங்கள்',
  assistantSubtitle:
    'சந்தேக அழைப்புகள் அல்லது செய்திகளுக்கு அமைதியான மற்றும் நடைமுறை வழிகாட்டுதலைப் பெறுங்கள்.',
  assistantWelcome:
    'வணக்கம், நான் FraudShield AI பாதுகாப்பு உதவியாளர். என்ன நடந்தது என்பதை சுருக்கமாக சொல்லுங்கள். தயவுசெய்து OTP, ஆதார் அல்லது வங்கி கடவுச்சொல்லை இங்கே உள்ளிட வேண்டாம்.',
  assistantPlaceholder: 'சந்தேக அழைப்பு அல்லது செய்தி பற்றி கேளுங்கள் (OTP/கடவுச்சொல் வேண்டாம்)...',
  sendBtn: 'அனுப்பு',
  clearChatBtn: 'அழி',
  suggestedQuestions: [
    'WhatsApp வீடியோ அழைப்பில் நான் டிஜிட்டல் அரெஸ்டில் உள்ளேன் என்கிறார்கள். இது உண்மையா?',
    'CBI அதிகாரி என்று கூறி கணக்கு சரிபார்ப்புக்கு பணம் கேட்கிறார்கள். என்ன செய்வது?',
    'போலீஸ் நோட்டீஸ் உண்மையானதா என எப்படி சரிபார்ப்பது?',
    'என் பெற்றோர் பயமுறுத்தும் அழைப்பில் உள்ளனர். அவர்களுக்கு எப்படி உதவுவது?',
  ],
  awarenessTitle: 'மோசடி விழிப்புணர்வு மையம்',
  reportTitle: 'பாதுகாப்பு ஆதார அறிக்கை',
  downloadPdfBtn: 'PDF அறிக்கையை பதிவிறக்கு',
  aboutTitle: 'FraudShield AI பற்றி',
};

const TE: UITranslations = {
  nav: {
    dashboard: 'హోమ్ డాష్‌బోర్డ్',
    analyzer: 'AI స్కామ్ తనిఖీ',
    results: 'ప్రమాద ఫలితాలు',
    emergency: 'అత్యవసర రక్షణ',
    assistant: 'AI భద్రతా సహాయకుడు',
    awareness: 'అవగాహన కేంద్రం',
    report: 'భద్రతా నివేదిక',
    about: 'ప్రాజెక్ట్ గురించి',
  },
  navSenior: {
    dashboard: 'హోమ్',
    analyzer: 'మోసం తనిఖీ',
    results: 'ఫలితాలు',
    emergency: 'తక్షణ సహాయం',
    assistant: 'సహాయం అడగండి',
    awareness: 'మోసాల సమాచారం',
    report: 'నివేదిక సేవ్',
    about: 'మా గురించి',
  },
  guidesGroup: 'మార్గదర్శకాలు & నివేదికలు',
  helpNowBtn: 'నాకు వెంటనే సహాయం కావాలి',
  languageLabel: 'భాష',
  backgroundLabel: 'బ్యాక్‌గ్రౌండ్',
  bgWhite: 'తెలుపు',
  bgBlack: 'నలుపు',
  seniorModeLabel: 'సీనియర్ సిటిజన్ మోడ్',
  helplineShort: 'భారత సైబర్ హెల్ప్‌లైన్',
  heroKicker: 'PromptWars బెంగళూరు · డిజిటల్ అరెస్ట్ & నకిలీ పోలీస్ రక్షణ',
  heroTitle: 'మోసాన్ని గుర్తించండి. ఒత్తిడిని తొలగించండి. మీ భవిష్యత్తును కాపాడుకోండి.',
  heroSubtitle:
    'భారతదేశంలో జరిగే డిజిటల్ అరెస్ట్ మరియు నకిలీ పోలీస్ మోసాల ప్రారంభ దశలోనే మానసిక ఒత్తిడిని FraudShield AI గుర్తిస్తుంది—డబ్బు లేదా వ్యక్తిగత వివరాలు కోల్పోకముందే మిమ్మల్ని రక్షిస్తుంది.',
  heroSubtitleSenior:
    'పోలీస్, CBI లేదా బ్యాంక్ పేరుతో భయపెట్టే కాల్ లేదా మెసేజ్ వచ్చిందా? ఇక్కడ పేస్ట్ చేయండి. మేము సులభమైన తెలుగులో హెచ్చరికలను వివరిస్తాము.',
  analyzeBtn: 'మెసేజ్ తనిఖీ చేయండి',
  emergencyBtn: 'అత్యవసర చర్యలు',
  listenGuideBtn: 'మార్గదర్శకం వినండి',
  goldenRuleTitle: 'ఈ ముఖ్యమైన నియమాన్ని గుర్తుంచుకోండి',
  goldenRuleBody:
    'భారత చట్టంలో "డిజిటల్ అరెస్ట్" అనేది లేదు. నిజమైన పోలీస్, CBI, ED లేదా కోర్టులు WhatsApp వీడియో కాల్‌లో ఎవరినీ అరెస్ట్ చేయవు లేదా తనిఖీ కోసం డబ్బు పంపమని అడగవు.',
  helplineTitle: 'భారత సైబర్ మోసాల హెల్ప్‌లైన్',
  howItProtectsTitle: 'FraudShield AI మిమ్మల్ని ఎలా రక్షిస్తుంది',
  howItProtectsSub: 'లాగిన్ అవసరం లేదు. మీ సంభాషణలు శాశ్వతంగా నిల్వ చేయబడవు.',
  demoSectionTitle: 'నమూనా మోసాలను పరీక్షించండి',
  demoSectionSub:
    'కింది నాలుగు ఉదాహరణలు కల్పితమైనవి. ఏదైనా క్లిక్ చేస్తే అది ప్రత్యక్ష AI ఇంజిన్ ద్వారా విశ్లేషించబడుతుంది.',
  testLiveAiBtn: 'AI తో పరీక్షించండి',
  analyzerTitle: 'AI స్కామ్ విశ్లేషకుడు',
  analyzerTitleSenior: 'అనుమానాస్పద కాల్ లేదా మెసేజ్ తనిఖీ చేయండి',
  analyzerSubtitle:
    'అనుమానాస్పద SMS/WhatsApp మెసేజ్, కాల్ వివరాలు లేదా స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి. FraudShield AI తక్షణమే హెచ్చరిక సంకేతాలను విశ్లేషిస్తుంది.',
  privacyTitle: 'సమర్పించే ముందు గోప్యతా సూచన',
  privacyBody:
    'దయచేసి ఆధార్ నంబర్, OTP, బ్యాంక్ పాస్‌వర్డ్ లేదా ఖాతా నంబర్లను తొలగించి సమర్పించండి. FraudShield AI ఎప్పుడూ రహస్య వివరాలు అడగదు మరియు డేటాను శాశ్వతంగా నిల్వ చేయదు.',
  step1Label: '1. మీరు ఏమి తనిఖీ చేయాలనుకుంటున్నారు?',
  tabSms: 'SMS / WhatsApp',
  tabCall: 'ఫోన్ / వీడియో కాల్',
  tabScreenshot: 'స్క్రీన్‌షాట్ అప్‌లోడ్',
  analyzeSubmitBtn: 'స్కామ్ విశ్లేషించు',
  analyzingBtn: 'AI విశ్లేషిస్తోంది...',
  clearFormBtn: 'క్లియర్ చేయండి',
  scenariosHeading: 'కల్పిత పరీక్ష నమూనాలు',
  resultsTitle: 'ప్రమాద విశ్లేషణ ఫలితాలు',
  readResultsBtn: 'ఫలితాలు వినండి',
  generateReportBtn: 'భద్రతా నివేదిక రూపొందించు',
  analyzeAnotherBtn: 'మరొకటి తనిఖీ చేయండి',
  pressureDetectorTitle: 'AI మానసిక ఒత్తిడి గుర్తింపు',
  pressureCategories: {
    'Fear & Threats': 'భయం మరియు బెదిరింపులు',
    'Fake Government Authority': 'నకిలీ ప్రభుత్వ అధికారం',
    'Urgency & Deadlines': 'తక్షణ గడువు ఒత్తిడి',
    'Demands for Secrecy': 'రహస్యంగా ఉంచమని ఒత్తిడి',
    'Emotional Manipulation': 'భావోద్వేగ ఒత్తిడి',
    'Money or Confidential Info Request': 'డబ్బు లేదా రహస్య సమాచారం కోరిక',
  },
  warningSignsTitle: 'గుర్తించిన హెచ్చరిక సంకేతాలు',
  recommendedActionsTitle: 'తక్షణ భద్రతా చర్యలు',
  emergencyBadge: 'అత్యవసర రక్షణ మోడ్ · లాగిన్ అవసరం లేదు',
  emergencyHeading: 'వెంటనే ఆపండి. మోసగాడి ఒత్తిడిని తొలగించండి.',
  emergencyHeadingSenior: 'ఆపండి. ప్రశాంతంగా ఉండండి. వెంటనే కాల్ కట్ చేయండి.',
  emergencyIntro:
    'భారత చట్టంలో ఫోన్ లేదా వీడియో కాల్ ద్వారా "డిజిటల్ అరెస్ట్" లేదు. ఏ నిజమైన పోలీస్, జడ్జి, CBI, ED లేదా RBI అధికారి మిమ్మల్ని రహస్యంగా కెమెరా ముందు ఉండమని లేదా డబ్బు పంపమని అడగరు.',
  readAllStepsBtn: 'అన్ని దశలు వినండి',
  stopReadingBtn: 'ఆపండి',
  call1930Btn: '1930 హెల్ప్‌లైన్‌కు కాల్ చేయండి',
  openPortalBtn: 'cybercrime.gov.in తెరవండి',
  sixStepsTitle: 'వెంటనే తీసుకోవాల్సిన 6 భద్రతా చర్యలు',
  sixStepsSub: 'మీకు భయం, గందరగోళం లేదా ఒత్తిడి అనిపిస్తే ఈ దశలను పాటించండి.',
  emergencySteps: [
    {
      number: 1,
      title: 'అనుమానాస్పద ఫోన్ లేదా వీడియో కాల్ వెంటనే కట్ చేయండి',
      detail:
        'వెంటనే కాల్ ఆపండి. నిజమైన పోలీస్ లేదా CBI WhatsApp వీడియో కాల్‌లో ఎవరినీ అరెస్ట్ చేయరు.',
    },
    {
      number: 2,
      title: 'ఎలాంటి డబ్బు పంపకండి',
      detail:
        '"RBI వెరిఫికేషన్ అకౌంట్" లేదా "సేఫ్ కస్టడీ" పేరుతో ఏ UPI లేదా బ్యాంక్ ఖాతాకు డబ్బు పంపకండి.',
    },
    {
      number: 3,
      title: 'OTP, పాస్‌వర్డ్ లేదా బ్యాంక్ వివరాలు పంచుకోకండి',
      detail:
        'మీ ఆధార్, PAN, ATM/UPI PIN మరియు OTP ఎవరికీ చెప్పకండి. కాలర్ చెప్పిన యాప్‌లను ఇన్‌స్టాల్ చేయకండి.',
    },
    {
      number: 4,
      title: 'వెంటనే నమ్మకమైన కుటుంబ సభ్యులకు కాల్ చేయండి',
      detail:
        'మోసగాళ్లు ఎవరికీ చెప్పొద్దని ఒత్తిడి చేస్తారు. వెంటనే మీ కుటుంబ సభ్యులు లేదా స్నేహితులకు తెలియజేయండి.',
    },
    {
      number: 5,
      title: 'అధికారిక మార్గాల ద్వారా స్వయంగా నిర్ధారించుకోండి',
      detail:
        'అనుమానాస్పద మెసేజ్‌లోని నంబర్‌కు కాల్ చేయకండి. సమీప పోలీస్ స్టేషన్ లేదా బ్యాంక్ బ్రాంచ్‌ను నేరుగా సంప్రదించండి.',
    },
    {
      number: 6,
      title: 'డబ్బు పంపినట్లయితే వెంటనే బ్యాంక్ మరియు 1930 కు తెలపండి',
      detail:
        'డబ్బు ఇప్పటికే బదిలీ అయితే వెంటనే మీ బ్యాంక్‌కు కాల్ చేసి 1930 లో ఫిర్యాదు చేయండి.',
    },
  ],
  assistantTitle: 'AI భద్రతా సహాయకుడు',
  assistantTitleSenior: 'భద్రతా సహాయకుడిని అడగండి',
  assistantSubtitle:
    'అనుమానాస్పద కాల్స్ లేదా మెసేజ్‌ల గురించి ప్రశాంతమైన, ఆచరణాత్మక సలహా పొందండి.',
  assistantWelcome:
    'నమస్కారం, నేను FraudShield AI భద్రతా సహాయకుడిని. మీకు వచ్చిన అనుమానాస్పద కాల్ లేదా మెసేజ్ గురించి సంక్షిప్తంగా చెప్పండి. దయచేసి OTP, ఆధార్ లేదా బ్యాంక్ పాస్‌వర్డ్ ఇక్కడ టైప్ చేయకండి.',
  assistantPlaceholder: 'అనుమానాస్పద కాల్ లేదా మెసేజ్ గురించి అడగండి (OTP/పాస్‌వర్డ్ వద్దు)...',
  sendBtn: 'పంపు',
  clearChatBtn: 'చాట్ క్లియర్',
  suggestedQuestions: [
    'WhatsApp వీడియో కాల్‌లో నేను డిజిటల్ అరెస్ట్‌లో ఉన్నానని చెబుతున్నారు. ఇది నిజమా?',
    'CBI అధికారి అని చెప్పి అకౌంట్ వెరిఫికేషన్ కోసం డబ్బు అడుగుతున్నారు. ఏం చేయాలి?',
    'పోలీస్ నోటీసు నిజమో కాదో ఎలా తెలుసుకోవాలి?',
    'నా తల్లిదండ్రులు భయపెట్టే కాల్‌లో ఉన్నారు. వారికి ఎలా సహాయం చేయాలి?',
  ],
  awarenessTitle: 'స్కామ్ అవగాహన కేంద్రం',
  reportTitle: 'భద్రతా ఆధార నివేదిక',
  downloadPdfBtn: 'PDF నివేదిక డౌన్‌లోడ్ చేయండి',
  aboutTitle: 'FraudShield AI గురించి',
};

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: EN,
  kn: KN,
  hi: HI,
  ta: TA,
  te: TE,
};

export function getTranslations(language: LanguageCode): UITranslations {
  return TRANSLATIONS[language] ?? EN;
}
