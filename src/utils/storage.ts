import {
  DEFAULT_PROFILE,
  DEFAULT_WHATSAPP_PREFS,
  getProfileSignature,
} from '../data/defaults';
import type {
  ActionStatus,
  AiAnalysis,
  Language,
  MypeProfile,
  PestSolutionStatus,
  ScreenId,
  WhatsappPrefs,
} from '../types';

const KEYS = {
  PROFILE: 'yakuadapt_profile_v1',
  REGISTERED: 'yakuadapt_registered_v1',
  SCREEN: 'yakuadapt_screen_v1',
  REGISTER_DRAFT: 'yakuadapt_register_draft_v1',
  ANALYSIS: 'yakuadapt_ai_analysis_v1',
  ACTION_STATUSES: 'yakuadapt_action_statuses_v1',
  PEST_STATUSES: 'yakuadapt_pest_statuses_v1',
  WHATSAPP_PREFS: 'yakuadapt_whatsapp_prefs_v1',
  TRAININGS_DONE: 'yakuadapt_trainings_done_v1',
  IRRIGATION_STEPS: 'yakuadapt_irrigation_steps_v1',
  FINANCE: 'yakuadapt_finance_v1',
  LANGUAGE: 'yakuadapt_language_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in hackathon MVP
  }
}

export function loadProfile(): MypeProfile {
  const stored = safeRead<Partial<MypeProfile> | null>(KEYS.PROFILE, null);
  if (!stored) return DEFAULT_PROFILE;
  const mergedArea = stored.cultivatedArea ?? DEFAULT_PROFILE.cultivatedArea;
  const inferredUnit = stored.cultivatedAreaUnit
    ? stored.cultivatedAreaUnit
    : mergedArea.toLowerCase().includes('ha')
      ? 'ha'
      : mergedArea.toLowerCase().includes('topo')
        ? 'topos'
        : 'm²';
  const inferredValue =
    stored.cultivatedAreaValue ??
    (mergedArea.match(/[\d.,]+/)?.[0] || DEFAULT_PROFILE.cultivatedAreaValue);

  return {
    ...DEFAULT_PROFILE,
    ...stored,
    cultivatedArea: mergedArea,
    cultivatedAreaUnit: inferredUnit,
    cultivatedAreaValue: inferredValue,
    additionalNotes: stored.additionalNotes ?? DEFAULT_PROFILE.additionalNotes,
    vulnerabilities: {
      ...DEFAULT_PROFILE.vulnerabilities,
      ...(stored.vulnerabilities ?? {}),
    },
  };
}

export function saveProfile(profile: MypeProfile): void {
  safeWrite(KEYS.PROFILE, profile);
}

export function loadRegistered(): boolean {
  return safeRead<boolean>(KEYS.REGISTERED, false);
}

export function saveRegistered(val: boolean): void {
  safeWrite(KEYS.REGISTERED, val);
}

interface CachedAnalysisRecord {
  signature: string;
  dateKey: string;
  analysis: AiAnalysis;
}

export function loadCachedAnalysis(
  profile: MypeProfile,
  language: Language = 'es'
): AiAnalysis | null {
  const cached = safeRead<CachedAnalysisRecord | null>(
    `${KEYS.ANALYSIS}_${language}`,
    null
  );
  if (!cached) return null;
  const todayKey = new Date().toISOString().slice(0, 10);
  if (
    cached.signature === getProfileSignature(profile) &&
    cached.dateKey === todayKey
  ) {
    return cached.analysis;
  }
  return null;
}

export function saveCachedAnalysis(
  profile: MypeProfile,
  analysis: AiAnalysis,
  language: Language = 'es'
): void {
  const record: CachedAnalysisRecord = {
    signature: getProfileSignature(profile),
    dateKey: new Date().toISOString().slice(0, 10),
    analysis,
  };
  safeWrite(`${KEYS.ANALYSIS}_${language}`, record);
}

export function clearCachedAnalysis(): void {
  try {
    localStorage.removeItem(KEYS.ANALYSIS);
    localStorage.removeItem(`${KEYS.ANALYSIS}_es`);
    localStorage.removeItem(`${KEYS.ANALYSIS}_qu`);
  } catch {
    // ignore
  }
}

export function loadLanguage(): Language {
  const stored = safeRead<string>(KEYS.LANGUAGE, 'es');
  return stored === 'qu' ? 'qu' : 'es';
}

export function saveLanguage(lang: Language): void {
  safeWrite(KEYS.LANGUAGE, lang);
}

const VALID_SCREENS: ScreenId[] = [
  'landing',
  'register',
  'home',
  'climate',
  'risks',
  'plan',
  'more',
  'profile',
  'pests',
  'production',
  'simulator',
  'business',
  'training',
  'market',
  'whatsapp',
];

export function loadLastScreen(fallback: ScreenId): ScreenId {
  try {
    const stored = sessionStorage.getItem(KEYS.SCREEN);
    if (stored && VALID_SCREENS.includes(stored as ScreenId)) {
      return stored as ScreenId;
    }
  } catch {
    // ignore
  }
  return fallback;
}

export function saveLastScreen(screen: ScreenId): void {
  try {
    sessionStorage.setItem(KEYS.SCREEN, screen);
  } catch {
    // ignore
  }
}

export interface RegisterDraft {
  step: 1 | 2 | 3 | 4 | 5;
  form: MypeProfile;
}

export function loadRegisterDraft(): RegisterDraft | null {
  return safeRead<RegisterDraft | null>(KEYS.REGISTER_DRAFT, null);
}

export function saveRegisterDraft(draft: RegisterDraft): void {
  safeWrite(KEYS.REGISTER_DRAFT, draft);
}

export function clearRegisterDraft(): void {
  try {
    localStorage.removeItem(KEYS.REGISTER_DRAFT);
  } catch {
    // ignore
  }
}

export function loadActionStatuses(): Record<string, ActionStatus> {
  return safeRead<Record<string, ActionStatus>>(KEYS.ACTION_STATUSES, {});
}

export function saveActionStatuses(statuses: Record<string, ActionStatus>): void {
  safeWrite(KEYS.ACTION_STATUSES, statuses);
}

export function loadPestStatuses(): Record<string, PestSolutionStatus> {
  return safeRead<Record<string, PestSolutionStatus>>(KEYS.PEST_STATUSES, {});
}

export function savePestStatuses(statuses: Record<string, PestSolutionStatus>): void {
  safeWrite(KEYS.PEST_STATUSES, statuses);
}

export function loadWhatsappPrefs(): WhatsappPrefs {
  return safeRead<WhatsappPrefs>(KEYS.WHATSAPP_PREFS, DEFAULT_WHATSAPP_PREFS);
}

export function saveWhatsappPrefs(prefs: WhatsappPrefs): void {
  safeWrite(KEYS.WHATSAPP_PREFS, prefs);
}

export function loadCompletedTrainings(): Record<string, boolean> {
  return safeRead<Record<string, boolean>>(KEYS.TRAININGS_DONE, {});
}

export function saveCompletedTrainings(done: Record<string, boolean>): void {
  safeWrite(KEYS.TRAININGS_DONE, done);
}

export function loadIrrigationStepsDone(): Record<number, boolean> {
  return safeRead<Record<number, boolean>>(KEYS.IRRIGATION_STEPS, {});
}

export function saveIrrigationStepsDone(done: Record<number, boolean>): void {
  safeWrite(KEYS.IRRIGATION_STEPS, done);
}

export interface FinanceData {
  salesIncome: number;
  productionCosts: number;
  inputsCosts: number;
  operatingExpenses: number;
}

export const DEFAULT_FINANCE: FinanceData = {
  salesIncome: 3600,
  productionCosts: 1800,
  inputsCosts: 820,
  operatingExpenses: 900,
};

export function loadFinance(): FinanceData {
  return safeRead<FinanceData>(KEYS.FINANCE, DEFAULT_FINANCE);
}

export function saveFinance(data: FinanceData): void {
  safeWrite(KEYS.FINANCE, data);
}
