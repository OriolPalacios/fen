export type Language = 'es' | 'qu';

export type VulnerabilityKey =
  | 'drought'
  | 'frost'
  | 'hail'
  | 'highTemp'
  | 'pests'
  | 'costIncrease'
  | 'supplyIssues';

export type CropAreaUnit = 'm²' | 'ha' | 'topos';

export interface MypeProfile {
  // Paso 1: Tu empresa
  companyName: string;
  sector: string;
  province: string;
  district: string;
  community: string;
  activityType: string;
  workers: string;
  phone: string;

  // Paso 2: Tu producción
  cropType: string;
  soilType: string;
  cultivatedArea: string;
  cultivatedAreaValue: string;
  cultivatedAreaUnit: CropAreaUnit;
  plantCount: string;
  typicalProduction: string;
  currentProductionRange: string;
  season: string;
  infrastructure: string;

  // Paso 3: Cómo accedes al agua
  waterSource: string;
  irrigationSystem: string;
  waterAvailability: string;
  waterSchedule: string;
  storage: string;
  sensors: string;

  // Paso 4: Tus vulnerabilidades
  vulnerabilities: Record<VulnerabilityKey, boolean>;

  // Paso 5: Información adicional (fumigación, insumos, manejo, clientes)
  additionalNotes: string;
}

export interface HourlyPoint {
  hourLabel: string;
  temp: number;
  precipProb: number;
  precipMm: number;
}

export interface DailyPoint {
  date: string;
  dayShort: string;
  tempMax: number;
  tempMin: number;
  precipMm: number;
  weatherCode: number;
}

export interface WeatherData {
  locationLabel: string;
  updatedAt: string;
  current: {
    temp: number;
    humidity: number;
    precipitation: number;
    windSpeed: number;
    windDirection: string;
    weatherCode: number;
    conditionLabel: string;
  };
  hourly24: HourlyPoint[];
  daily7: DailyPoint[];
  isFallback: boolean;
}

export type ActionStatus =
  | 'Pendiente'
  | 'En ejecución'
  | 'Completada'
  | 'No puedo realizarla';

export type RiskLevel =
  | 'Alto'
  | 'Moderado'
  | 'Bajo'
  | 'Información insuficiente';

export interface RiskItem {
  id: string;
  title: string;
  level: RiskLevel;
  summary: string;
  recommendedAction: string;
  variables: string;
  impact: string;
  uncertainty: string;
}

export interface AdaptationAction {
  id: string;
  priority: 'Alta' | 'Media' | 'Baja';
  title: string;
  description: string;
  whyPriority: string;
  when: string;
  resources: string;
  cost: string;
  feasibility: string;
  technicalSource: string;
  estimatedWaterSavedLiters?: number;
  impactSummary?: string;
  howToApplySteps?: string[];
}

export interface OptimalIrrigationPlan {
  currentMethod: string;
  recommendedMethod: string;
  headline: string;
  whyOptimal: string;
  savings: {
    waterLitersPerWeek: number;
    waterPercentLabel: string;
    timeHoursPerWeek: string;
    moneySolesPerMonth: string;
  };
  estimatedInvestment: string;
  requiredMaterials: string[];
  implementationSteps: string[];
  trainingGuideTitle: string;
  trainingGuideIntro: string;
  localZoneNotes: string;
  technicalSource: string;
}

export type PestSolutionCategory = 'Natural' | 'Química';
export type PestSolutionStatus = 'Pendiente' | 'En curso' | 'Aplicada';

export interface PestSolution {
  id: string;
  rank: number;
  name: string;
  category: PestSolutionCategory;
  chemicalOrActiveType: string;
  whyRecommended: string;
  applicationNote: string;
  technicalSource: string;
}

export interface PestGuideItem {
  id: string;
  name: string;
  riskLevel: RiskLevel;
  symptoms: string;
  climateTrigger: string;
  solutions: PestSolution[];
}

export interface TrainingItem {
  id: string;
  title: string;
  format: string;
  duration: string;
  reason: string;
  priorityLabel: string;
}

export interface AiAnalysis {
  generatedAt: string;
  source: 'gemini' | 'local';
  heroAlert: {
    riskLevel: RiskLevel;
    category: string;
    title: string;
    description: string;
    nextTurnLabel: string;
  };
  risks: RiskItem[];
  actions: AdaptationAction[];
  whatsappPreview: string;
  simulatorAdvice: {
    base: string;
    minus20: string;
    minus40: string;
  };
  trainingHighlights: TrainingItem[];
  pestsGuide: PestGuideItem[];
  irrigationPlan: OptimalIrrigationPlan;
}

export interface WhatsappPrefs {
  alerts: string[];
  frequency: string;
}

export type ScreenId =
  | 'landing'
  | 'register'
  | 'home'
  | 'climate'
  | 'risks'
  | 'plan'
  | 'more'
  | 'profile'
  | 'pests'
  | 'production'
  | 'simulator'
  | 'business'
  | 'training'
  | 'market'
  | 'whatsapp';
