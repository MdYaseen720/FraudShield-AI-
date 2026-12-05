import type { FictionalScenario } from '../types/fraud';

export const FICTIONAL_DEMO_SCENARIOS: FictionalScenario[] = [
  {
    id: 'digital-arrest',
    title: 'Suspected Digital Arrest',
    shortLabel: 'Digital Arrest',
    categoryHint: 'Fictional Demo · Fake Video Interrogation',
    inputType: 'call',
    channel: 'WhatsApp Video Call Transcript (Fictional)',
    content:
      'Caller claiming to be "Inspector Rajesh Verma, Mumbai Cyber Crime Branch" called on WhatsApp video wearing a khaki uniform. He said: "An illegal parcel with expired passports and narcotics was seized in your name at Delhi Customs. An arrest warrant is active. You are now under Digital Arrest. Do not disconnect this video call, do not inform your family or neighbours, and keep your camera on while our Senior Officer verifies your bank accounts. Transfer Rs. 2,50,000 to the RBI Supreme Court Safe Custody account within 30 minutes for verification or police will reach your house immediately."',
    contextNote:
      'Fictional scenario demonstrating classic Hook-stage digital arrest tactics: fear, secrecy, isolation, fake uniform authority, and a fake verification transfer.',
  },
  {
    id: 'fake-police-impersonation',
    title: 'Fake Police Impersonation',
    shortLabel: 'Fake Police SMS',
    categoryHint: 'Fictional Demo · TRAI / CBI Threat',
    inputType: 'message',
    channel: 'SMS & WhatsApp Notice (Fictional)',
    content:
      'URGENT LEGAL NOTICE - TELECOM & CBI ENFORCEMENT CELL: Your mobile number +91-90000-00000 will be disconnected within 2 hours due to 14 illegal money-laundering complaints linked to your identity card. A non-bailable warrant (Ref: DEMO-0001) has been issued. Contact Duty Officer immediately on WhatsApp +91-90000-00001 and send your Aadhaar copy and live location to avoid immediate arrest and freezing of all family bank accounts. Treat this matter strictly confidential.',
    contextNote:
      'Fictional scenario illustrating fake TRAI/CBI authority notices designed to trigger panic before the victim verifies the claim.',
  },
  {
    id: 'suspicious-payment-demand',
    title: 'Suspicious Payment Demand',
    shortLabel: 'Payment Demand',
    categoryHint: 'Fictional Demo · Urgent Fee / Fine Scam',
    inputType: 'message',
    channel: 'WhatsApp Message (Fictional)',
    content:
      'Dear Citizen, your Aadhaar-linked bank account has been flagged for unpaid e-Challan and tax clearance penalty of Rs. 18,500. To stop automatic account seizure tonight at 11:00 PM, pay immediately via UPI ID demo-clearance-desk@exampleupi and reply with the 6-digit OTP sent to your phone so our officer can close the file. Do not visit the local branch as the matter is already escalated.',
    contextNote:
      'Fictional scenario combining an artificial midnight deadline, urgent UPI payment demand, OTP theft attempt, and deterrence from visiting an official branch.',
  },
  {
    id: 'legitimate-notification',
    title: 'Ordinary Legitimate Notification',
    shortLabel: 'Legitimate Notice',
    categoryHint: 'Fictional Demo · Routine Service Alert',
    inputType: 'message',
    channel: 'Standard Utility SMS (Fictional)',
    content:
      'BESCOM Bengaluru Alert: Your electricity bill for Account ID DEMO-44102 for the month of November is Rs. 1,420. Due date is 18 Dec 2026. You may pay at your convenience via the official BESCOM portal, authorized BBPS apps, or nearest BengaluruOne center. BESCOM never asks for OTPs or urgent personal transfers.',
    contextNote:
      'Fictional example of a calm, non-threatening notification with no urgency trap, secrecy demand, or OTP request.',
  },
];

export interface EmergencyStep {
  number: number;
  title: string;
  seniorTitle: string;
  detail: string;
  seniorDetail: string;
}

export const EMERGENCY_STEPS: EmergencyStep[] = [
  {
    number: 1,
    title: 'End the suspicious call or video chat immediately',
    seniorTitle: 'Cut the phone or video call right now',
    detail:
      'Hang up right away. Real Indian police, CBI, ED, or courts NEVER conduct "digital arrest" over WhatsApp, Skype, or phone video calls.',
    seniorDetail:
      'Press the red button and end the call. Real police never arrest anyone on a phone or video call.',
  },
  {
    number: 2,
    title: 'Do not transfer any money',
    seniorTitle: 'Do NOT send any money',
    detail:
      'Never send funds to any "RBI verification account", "safe custody account", UPI ID, or bank account requested by a caller—even if they promise a refund.',
    seniorDetail:
      'Never send money for "checking" or "bail". Even if they say it will be refunded, it is a scam.',
  },
  {
    number: 3,
    title: 'Do not share OTPs, passwords, or banking information',
    seniorTitle: 'Do NOT tell anyone your OTP or PIN',
    detail:
      'Keep your Aadhaar number, PAN, ATM PIN, UPI PIN, net-banking password, and SMS OTPs completely private. Never install remote screen-sharing apps.',
    seniorDetail:
      'Never share OTP codes, bank passwords, Aadhaar details, or install apps a caller asks you to download.',
  },
  {
    number: 4,
    title: 'Contact a trusted person right away',
    seniorTitle: 'Call a family member or trusted friend',
    detail:
      'Scammers demand secrecy so you cannot think clearly. Call a spouse, child, friend, or neighbour immediately and tell them what happened.',
    seniorDetail:
      'Talk to your family, son, daughter, or close friend right away. Scammers want you alone so you feel scared.',
  },
  {
    number: 5,
    title: 'Independently verify through official channels',
    seniorTitle: 'Check directly with official offices',
    detail:
      'Never call back numbers given in the suspicious message. Look up your local police station, bank, or agency number independently on official .gov.in websites.',
    seniorDetail:
      'Do not call the number that threatened you. Visit your local police station or bank branch directly if unsure.',
  },
  {
    number: 6,
    title: 'Contact your bank immediately if money was transferred',
    seniorTitle: 'Call your bank right now if you paid money',
    detail:
      'If you already transferred funds or shared credentials, call your bank\'s official fraud desk immediately to freeze transfers and report to 1930 within the golden hour.',
    seniorDetail:
      'If money already left your account, call your bank and dial 1930 immediately so they can try to block the transfer.',
  },
];

export interface AwarenessModule {
  id: string;
  category: 'digital-arrest' | 'psychological' | 'verification';
  title: string;
  summary: string;
  hookExample: string;
  howToBreakPressure: string;
  keyFacts: string[];
}

export const AWARENESS_MODULES: AwarenessModule[] = [
  {
    id: 'what-is-digital-arrest',
    category: 'digital-arrest',
    title: 'What Is a "Digital Arrest" Scam?',
    summary:
      'Fraudsters impersonate police, CBI, Narcotics, Customs, TRAI, or ED officers on phone or video calls, falsely accusing victims of a seized illegal parcel or money laundering.',
    hookExample:
      '"Stay on camera, lock your room door, and do not hang up until our senior officer clears your bank balance."',
    howToBreakPressure:
      'Remember one absolute rule: Indian law has NO provision called "digital arrest". Hanging up breaks the scammer\'s control instantly.',
    keyFacts: [
      'Scammers often wear rented uniforms and sit in front of fake police-station backdrops on Skype or WhatsApp video.',
      'They send forged PDF "arrest warrants" or "Supreme Court orders" with official-looking seals to overwhelm victims.',
      'Their real goal is to isolate you emotionally and push you to wire savings into mule accounts called "verification accounts".',
    ],
  },
  {
    id: 'hook-stage-mechanics',
    category: 'psychological',
    title: 'Inside the Hook Stage: How Scammers Hijack Calm Thinking',
    summary:
      'The first 5 minutes—the Hook stage—are engineered to trigger fight-or-flight panic before you can question the story.',
    hookExample:
      '"Your SIM card will be blocked in 2 hours and local police are already on their way unless you cooperate privately right now."',
    howToBreakPressure:
      'Pause for 60 seconds, breathe, disconnect the call, and speak to someone you trust. Legitimate legal processes never rely on 30-minute secret ultimatums.',
    keyFacts: [
      'Authority Shock: Dropping big agency names (CBI, ED, RBI, Supreme Court) triggers automatic obedience.',
      'Artificial Deadlines: Short countdowns (15 min, 2 hours, tonight) prevent you from calling family or checking facts.',
      'Forced Secrecy: Calling it a "national security matter" stops relatives from spotting the scam immediately.',
    ],
  },
  {
    id: 'fake-verification-transfers',
    category: 'digital-arrest',
    title: 'The "Safe Custody / RBI Verification" Money Trap',
    summary:
      'No genuine government body, court, or police unit asks citizens to transfer money to prove innocence or verify bank balances.',
    hookExample:
      '"Transfer 80% of your fixed deposit to the RBI Audit Account; it will be refunded automatically after verification."',
    howToBreakPressure:
      'The moment anyone links a legal threat with moving money via RTGS, NEFT, IMPS, or UPI, treat it as confirmed fraud and hang up.',
    keyFacts: [
      'RBI does not hold personal "verification" transfers from citizens.',
      'Scammers coach victims on what to tell bank tellers (e.g., "say it is for property or medical expense") to bypass bank warnings.',
      'Acting within the first hour via 1930 significantly improves chances of freezing stolen funds.',
    ],
  },
  {
    id: 'how-real-police-work',
    category: 'verification',
    title: 'How Real Law Enforcement Contacts Citizens in India',
    summary:
      'Knowing real legal procedure protects you and elderly family members from fake intimidation.',
    hookExample:
      'Real summons are delivered formally with verifiable station details—never as secret WhatsApp video demands for bank transfers.',
    howToBreakPressure:
      'If you ever receive a legal claim, hang up and verify independently at your nearest local police station or with a lawyer.',
    keyFacts: [
      'Police never demand money transfers, gift cards, crypto, or OTPs to settle an FIR or clear your name.',
      'You always have the right to inform family members and consult a lawyer.',
      'Official cybercrime complaints are filed at https://cybercrime.gov.in/ or via national helpline 1930.',
    ],
  },
];

export const REAL_VS_FAKE_ROWS = [
  {
    aspect: 'Mode of Contact',
    fake: 'Unsolicited WhatsApp/Skype video call with uniform backdrop',
    real: 'Formal written notice or verifiable local police station contact',
  },
  {
    aspect: 'Secrecy',
    fake: 'Orders you to lock the room and tell nobody',
    real: 'Never prohibits speaking to family or legal counsel',
  },
  {
    aspect: 'Money & Accounts',
    fake: 'Demands transfer to "RBI / Court verification account"',
    real: 'Never asks citizens to transfer money to prove innocence',
  },
  {
    aspect: 'Urgency',
    fake: '"Pay or stay on camera in the next 30 minutes or face arrest"',
    real: 'Follows formal legal timelines and due process',
  },
  {
    aspect: 'Sensitive Codes',
    fake: 'Asks for OTPs, Aadhaar photos, bank passwords, or screen-share apps',
    real: 'Never asks for OTPs, banking PINs, or remote screen control',
  },
];

export const HELPLINE_INFO = {
  number: '1930',
  portalUrl: 'https://cybercrime.gov.in/',
  portalLabel: 'cybercrime.gov.in',
  emergencyPolice: '112',
};
