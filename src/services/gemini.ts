import { generateLocalFallbackAnalysis } from '../data/defaults';
import {
  VERIFIED_SOURCES,
  formatKnowledgeBaseForPrompt,
} from '../data/knowledgeBase';
import type {
  AdaptationAction,
  AiAnalysis,
  Language,
  MypeProfile,
  WeatherData,
} from '../types';

export interface GeminiResult {
  analysis: AiAnalysis;
  warning?: string;
}

const AI_ANALYSIS_SCHEMA = {
  type: 'OBJECT',
  required: [
    'heroAlert',
    'risks',
    'actions',
    'whatsappPreview',
    'simulatorAdvice',
    'trainingHighlights',
  ],
  properties: {
    heroAlert: {
      type: 'OBJECT',
      required: ['riskLevel', 'category', 'title', 'description', 'nextTurnLabel'],
      properties: {
        riskLevel: {
          type: 'STRING',
          enum: ['Alto', 'Moderado', 'Bajo', 'Información insuficiente'],
        },
        category: { type: 'STRING' },
        title: { type: 'STRING' },
        description: { type: 'STRING' },
        nextTurnLabel: { type: 'STRING' },
      },
    },
    risks: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        required: [
          'id',
          'title',
          'level',
          'summary',
          'recommendedAction',
          'variables',
          'impact',
          'uncertainty',
        ],
        properties: {
          id: { type: 'STRING' },
          title: { type: 'STRING' },
          level: {
            type: 'STRING',
            enum: ['Alto', 'Moderado', 'Bajo', 'Información insuficiente'],
          },
          summary: { type: 'STRING' },
          recommendedAction: { type: 'STRING' },
          variables: { type: 'STRING' },
          impact: { type: 'STRING' },
          uncertainty: { type: 'STRING' },
        },
      },
    },
    actions: {
      type: 'ARRAY',
      minItems: 3,
      maxItems: 3,
      items: {
        type: 'OBJECT',
        required: [
          'id',
          'priority',
          'title',
          'description',
          'whyPriority',
          'when',
          'resources',
          'cost',
          'feasibility',
          'technicalSource',
        ],
        properties: {
          id: { type: 'STRING' },
          priority: { type: 'STRING', enum: ['Alta', 'Media', 'Baja'] },
          title: { type: 'STRING' },
          description: { type: 'STRING' },
          whyPriority: { type: 'STRING' },
          when: { type: 'STRING' },
          resources: { type: 'STRING' },
          cost: { type: 'STRING' },
          feasibility: { type: 'STRING' },
          technicalSource: { type: 'STRING' },
        },
      },
    },
    whatsappPreview: { type: 'STRING' },
    simulatorAdvice: {
      type: 'OBJECT',
      required: ['base', 'minus20', 'minus40'],
      properties: {
        base: { type: 'STRING' },
        minus20: { type: 'STRING' },
        minus40: { type: 'STRING' },
      },
    },
    trainingHighlights: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        required: ['id', 'title', 'format', 'duration', 'reason', 'priorityLabel'],
        properties: {
          id: { type: 'STRING' },
          title: { type: 'STRING' },
          format: { type: 'STRING' },
          duration: { type: 'STRING' },
          reason: { type: 'STRING' },
          priorityLabel: { type: 'STRING' },
        },
      },
    },
  },
};

function buildPrompt(
  profile: MypeProfile,
  weather: WeatherData,
  language: Language,
  preliminaryRisks: AiAnalysis['risks']
): string {
  const languageRule =
    language === 'qu'
      ? `IDIOMA DE SALIDA OBLIGATORIO: RUNASIMI (QUECHUA CUSQUEÑO / QUECHUA SUREÑO DE CUSCO-COLLAO).
   - Escribe TODOS los textos legibles para el usuario en Quechua Cusqueño auténtico, natural y claro para agricultores de Cusco (yaku, allpa, chakra, qarpay, qasa, chikchi, para, wayra, ruphay, puquy).
   - EXCEPCIÓN TÉCNICA: Mantén las claves JSON en inglés y los valores exactos de los enums "riskLevel"/"level" ("Alto"|"Moderado"|"Bajo"|"Información insuficiente") y "priority" ("Alta"|"Media"|"Baja").`
      : `1. Toda la respuesta debe ser JSON válido en español, conciso, práctico y directo para el productor.`;

  return `Eres el motor técnico agronómico de YakuSmart en Cusco, Perú.
Recibes el perfil de la MYPE, el clima real de Open-Meteo, los riesgos preliminares evaluados y la BASE DE CONOCIMIENTO TÉCNICO VERIFICADA.

BASE DE CONOCIMIENTO TÉCNICO VERIFICADA:
${formatKnowledgeBaseForPrompt()}

PERFIL DE LA MYPE:
${JSON.stringify(profile, null, 2)}

CLIMA REAL (Open-Meteo):
${JSON.stringify(
  {
    locationLabel: weather.locationLabel,
    current: weather.current,
    next24Hours: weather.hourly24,
    next7Days: weather.daily7,
  },
  null,
  2
)}

RIESGOS CONTEXTUALES PRELIMINARES:
${JSON.stringify(
  preliminaryRisks.map((r) => ({ title: r.title, level: r.level, summary: r.summary })),
  null,
  2
)}

INSTRUCCIONES:
${languageRule}
2. Genera EXACTAMENTE 3 recomendaciones en "actions", priorizadas y 100% personalizadas para:
   - Empresa: "${profile.companyName || 'Tu MYPE'}"
   - Cultivo: "${profile.cropType || 'cultivo principal'}" (${profile.cultivatedArea || 'área por confirmar'})
   - Suelo: "${profile.soilType || 'por confirmar'}"
   - Acceso al agua: "${profile.waterSource}" / "${profile.irrigationSystem}" / "${profile.waterSchedule}" / "${profile.storage}" / "${profile.waterAvailability}"
   - Manejo adicional: "${profile.additionalNotes || 'No especificado'}"
3. Cada acción en "actions" debe citar al menos una fuente verificada (${VERIFIED_SOURCES.join(', ')}) en "technicalSource".
4. GUARDIAS DE SEGURIDAD OBLIGATORIAS (CRÍTICO):
   - NUNCA recomiendes regar si no hay agua confirmada: si el productor no tiene reservorio propio o tiene disponibilidad intermitente/por confirmar, SIEMPRE indica primero confirmar caudal/disponibilidad del turno antes de regar y prioriza conservar humedad (mulch, ventilación, sectores clave).
   - NUNCA inventes dosis ni concentraciones numéricas (prohibido inventar ml/L, g/L, cc/mochila, kg/ha) de insecticidas, fungicidas o fertilizantes. Remite siempre a la etiqueta oficial del producto o validación técnica de SENASA/INIA.
   - Si el productor indica manejo orgánico, no sugieras químicos sintéticos.
5. Mantén exactamente 6 riesgos en "risks" (Estrés hídrico, Temperaturas elevadas, Heladas, Granizadas, Vulnerabilidad fitosanitaria, Interrupción productiva).`;
}

const DOSE_REGEX =
  /\b\d+([.,]\d+)?\s*(ml|cc|g|gr|kg|l|lt)\s*\/\s*(l|lt|litro|litros|mochila|ha|hectarea|hectárea)\b/gi;

function sanitizeDoses(text: string, language: Language): string {
  if (!DOSE_REGEX.test(text)) return text;
  DOSE_REGEX.lastIndex = 0;
  const replacement =
    language === 'qu'
      ? 'etiqueta oficial nisqamanhina (SENASA)'
      : 'según etiqueta oficial (validado por SENASA)';
  return text.replace(DOSE_REGEX, replacement);
}

function ensureVerifiedSource(source: string): string {
  const hasKnown = VERIFIED_SOURCES.some((s) =>
    source.toLowerCase().includes(s.toLowerCase())
  );
  return hasKnown ? source : `${source ? `${source} · ` : ''}FAO · INIA`;
}

function applySafetyGuardrails(
  parsed: Partial<AiAnalysis>,
  profile: MypeProfile,
  fallback: AiAnalysis,
  language: Language
): AiAnalysis {
  const waterUncertain =
    profile.storage.toLowerCase().includes('sin reservorio') ||
    profile.waterAvailability.toLowerCase().includes('intermitente') ||
    profile.waterAvailability.toLowerCase().includes('por confirmar');

  const rawActions =
    Array.isArray(parsed.actions) && parsed.actions.length > 0
      ? parsed.actions
      : fallback.actions;

  const normalizedActions: AdaptationAction[] = [];
  for (let i = 0; i < 3; i++) {
    const src = rawActions[i] ?? fallback.actions[i] ?? fallback.actions[0];
    let description = sanitizeDoses(src.description || '', language);
    const whyPriority = sanitizeDoses(src.whyPriority || '', language);

    // Guardia hídrica: nunca ordenar regar sin confirmar agua si el suministro es incierto
    const mentionsIrrigation = /\b(riega|regar|riego|qarpay)\b/i.test(description);
    const mentionsConfirm = /\b(confirm|verifica|disponibilidad|caudal|takyachiy|qhaway)\b/i.test(
      description
    );
    if (waterUncertain && mentionsIrrigation && !mentionsConfirm) {
      const prefix =
        language === 'qu'
          ? 'Ñawpaqta yaku hamunanta takyachiy. '
          : 'Solo si confirmas disponibilidad y caudal en tu turno: ';
      description = `${prefix}${description}`;
    }

    normalizedActions.push({
      id: src.id || `act-${i + 1}`,
      priority: src.priority || 'Media',
      title: sanitizeDoses(src.title || fallback.actions[i]?.title || 'Acción', language),
      description,
      whyPriority,
      when: src.when || 'Esta semana',
      resources: src.resources || 'Recursos de parcela',
      cost: src.cost || 'Por confirmar',
      feasibility: src.feasibility || 'Viable',
      technicalSource: ensureVerifiedSource(src.technicalSource || 'FAO · GORE Cusco'),
    });
  }

  return {
    generatedAt: new Date().toISOString(),
    source: 'gemini',
    heroAlert: parsed.heroAlert?.title ? parsed.heroAlert : fallback.heroAlert,
    risks:
      Array.isArray(parsed.risks) && parsed.risks.length >= 4
        ? parsed.risks.slice(0, 6)
        : fallback.risks,
    actions: normalizedActions,
    whatsappPreview: sanitizeDoses(
      parsed.whatsappPreview || fallback.whatsappPreview,
      language
    ),
    simulatorAdvice: parsed.simulatorAdvice?.base
      ? {
          base: sanitizeDoses(parsed.simulatorAdvice.base, language),
          minus20: sanitizeDoses(parsed.simulatorAdvice.minus20, language),
          minus40: sanitizeDoses(parsed.simulatorAdvice.minus40, language),
        }
      : fallback.simulatorAdvice,
    trainingHighlights:
      Array.isArray(parsed.trainingHighlights) && parsed.trainingHighlights.length >= 2
        ? parsed.trainingHighlights
        : fallback.trainingHighlights,
  };
}

export async function generatePersonalizedAnalysis(
  profile: MypeProfile,
  weather: WeatherData,
  language: Language = 'es'
): Promise<GeminiResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();
  const model = import.meta.env.VITE_GEMINI_MODEL?.trim() || 'gemini-4-hydrogen';
  const fallback = generateLocalFallbackAnalysis(profile, weather, language);

  if (!apiKey) {
    return {
      analysis: fallback,
      warning: 'Agrega VITE_GEMINI_API_KEY en .env para activar Gemini 4 Hydrogen.',
    };
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: buildPrompt(profile, weather, language, fallback.risks) }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: AI_ANALYSIS_SCHEMA,
          temperature: 0.6,
          thinkingConfig: {
            thinkingLevel: 'LOW',
          },
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 140)}`);
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Respuesta vacía de Gemini');
    }

    const parsed = JSON.parse(rawText) as Partial<AiAnalysis>;
    const validated = applySafetyGuardrails(parsed, profile, fallback, language);
    return { analysis: validated };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error consultando Gemini';
    return {
      analysis: fallback,
      warning: `Respaldo determinista activo (${message}).`,
    };
  }
}
