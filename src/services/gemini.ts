import { generateLocalFallbackAnalysis, isAgriSector } from '../data/defaults';
import {
  VERIFIED_SOURCES,
  formatKnowledgeBaseForPrompt,
} from '../data/knowledgeBase';
import type {
  AdaptationAction,
  AiAnalysis,
  Language,
  MypeProfile,
  PestGuideItem,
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
    'pestsGuide',
    'irrigationPlan',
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
          estimatedWaterSavedLiters: { type: 'INTEGER' },
          impactSummary: { type: 'STRING' },
          howToApplySteps: {
            type: 'ARRAY',
            items: { type: 'STRING' },
          },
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
    pestsGuide: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        required: ['id', 'name', 'riskLevel', 'symptoms', 'climateTrigger', 'solutions'],
        properties: {
          id: { type: 'STRING' },
          name: { type: 'STRING' },
          riskLevel: {
            type: 'STRING',
            enum: ['Alto', 'Moderado', 'Bajo', 'Información insuficiente'],
          },
          symptoms: { type: 'STRING' },
          climateTrigger: { type: 'STRING' },
          solutions: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              required: [
                'id',
                'rank',
                'name',
                'category',
                'chemicalOrActiveType',
                'whyRecommended',
                'applicationNote',
                'technicalSource',
              ],
              properties: {
                id: { type: 'STRING' },
                rank: { type: 'INTEGER' },
                name: { type: 'STRING' },
                category: { type: 'STRING', enum: ['Natural', 'Química'] },
                chemicalOrActiveType: { type: 'STRING' },
                whyRecommended: { type: 'STRING' },
                applicationNote: { type: 'STRING' },
                technicalSource: { type: 'STRING' },
              },
            },
          },
        },
      },
    },
    irrigationPlan: {
      type: 'OBJECT',
      required: [
        'currentMethod',
        'recommendedMethod',
        'headline',
        'whyOptimal',
        'savings',
        'estimatedInvestment',
        'requiredMaterials',
        'implementationSteps',
        'trainingGuideTitle',
        'trainingGuideIntro',
        'localZoneNotes',
        'technicalSource',
      ],
      properties: {
        currentMethod: { type: 'STRING' },
        recommendedMethod: { type: 'STRING' },
        headline: { type: 'STRING' },
        whyOptimal: { type: 'STRING' },
        savings: {
          type: 'OBJECT',
          required: [
            'waterLitersPerWeek',
            'waterPercentLabel',
            'timeHoursPerWeek',
            'moneySolesPerMonth',
          ],
          properties: {
            waterLitersPerWeek: { type: 'INTEGER' },
            waterPercentLabel: { type: 'STRING' },
            timeHoursPerWeek: { type: 'STRING' },
            moneySolesPerMonth: { type: 'STRING' },
          },
        },
        estimatedInvestment: { type: 'STRING' },
        requiredMaterials: { type: 'ARRAY', items: { type: 'STRING' } },
        implementationSteps: { type: 'ARRAY', items: { type: 'STRING' } },
        trainingGuideTitle: { type: 'STRING' },
        trainingGuideIntro: { type: 'STRING' },
        localZoneNotes: { type: 'STRING' },
        technicalSource: { type: 'STRING' },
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
  const isAgri = isAgriSector(profile.sector);
  const languageRule =
    language === 'qu'
      ? `IDIOMA DE SALIDA OBLIGATORIO: RUNASIMI (QUECHUA CUSQUEÑO / QUECHUA SUREÑO DE CUSCO-COLLAO).
   - Escribe TODOS los textos legibles para el usuario en Quechua Cusqueño auténtico, natural y claro para emprendedores de Cusco.
   - EXCEPCIÓN TÉCNICA: Mantén las claves JSON en inglés y los valores exactos de los enums "riskLevel"/"level" ("Alto"|"Moderado"|"Bajo"|"Información insuficiente") y "priority" ("Alta"|"Media"|"Baja").`
      : `1. Toda la respuesta debe ser JSON válido en español, conciso, práctico y directo para la MYPE.`;

  const sectorContext = isAgri
    ? `BASE DE CONOCIMIENTO TÉCNICO VERIFICADA:\n${formatKnowledgeBaseForPrompt()}`
    : `CONTEXTO DE RUBRO NO AGRÍCOLA (${profile.sector}):
- Esta MYPE NO es agrícola; pertenece al rubro "${profile.sector}" (${profile.activityType}).
- Oferta/productos: "${profile.cropType}". Capacidad/local: "${profile.cultivatedArea}". Uso de agua: "${profile.irrigationSystem}".
- Funciones descritas por el usuario: "${profile.additionalNotes || 'Operación comercial diaria'}".
- Adapta TODAS las recomendaciones al negocio real (atención al cliente, cadena de frío/insumos, rutas/logística, ahorro de agua en local/lavado, continuidad ante lluvias/cortes) usando fuentes verificadas (SENAMHI, GORE Cusco, SUNASS, PRODUCE, MINCETUR, INDECI).
- En "pestsGuide", devuelve un arreglo vacío [] porque no aplica a este rubro.
- En "irrigationPlan", recomienda medidas prácticas de eficiencia hídrica operativa para el local o negocio (aireadores, lavado por tandas, reserva limpia) con ahorros reales de agua, tiempo y dinero.`;

  return `Eres el motor técnico de resiliencia climática y operativa de YakuSmart en Cusco, Perú.
Recibes el perfil de la MYPE, el clima real de Open-Meteo, los riesgos preliminares evaluados y la guía técnica.

${sectorContext}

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
3. Cada acción en "actions" debe citar al menos una fuente verificada (${VERIFIED_SOURCES.join(', ')}) en "technicalSource", incluir "estimatedWaterSavedLiters" (entero >= 0 realista según el área "${profile.cultivatedArea}" y el clima), "impactSummary" (1 línea corta con el beneficio concreto) y "howToApplySteps" (3 pasos prácticos y claros explicando EXACTAMENTE cómo el productor debe ejecutar esa acción en campo).
4. En "irrigationPlan", evalúa el método actual "${profile.irrigationSystem || 'por confirmar'}" para ${profile.cropType || 'cultivo'} (${profile.cultivatedArea || 'área'}) en ${profile.district || 'Cusco'}, ${profile.province || 'Cusco'} con suelo ${profile.soilType}:
   - Si riega por gravedad, surcos o manual: recomienda tecnificar específicamente a Riego por Goteo localizado para su cultivo.
   - Si ya riega por goteo o aspersión: recomienda cómo optimizarlo (pulsos cortos, sectorización, filtro, mulch).
   - Calcula de forma realista "savings" (cuántos litros/semana, %, horas/semana y S//mes ahorra al implementarlo).
   - Detalla "requiredMaterials", "estimatedInvestment" y 4-5 pasos claros en "implementationSteps" + "trainingGuideTitle", "trainingGuideIntro" y "localZoneNotes" para la sección de Capacitaciones.
5. En "pestsGuide", genera entre 3 y 4 plagas/enfermedades principales específicas del cultivo "${profile.cropType || 'cultivo principal'}" (ej. para Fresa: Arañita roja, Botrytis/Moho gris, Pulgón, Trips; para Papa: Rancha, Gorgojo, Polilla; etc.) con su "riskLevel" según el clima actual. Para cada plaga, incluye 3 soluciones rankeadas ("rank": 1, 2, 3) mezclando "Natural" y "Química" (especificando el grupo químico / ingrediente activo / modo de acción en "chemicalOrActiveType"). Si el productor declaró manejo orgánico, pon las soluciones "Natural" en los primeros puestos (#1 y #2).
6. GUARDIAS DE SEGURIDAD OBLIGATORIAS (CRÍTICO):
   - NUNCA recomiendes regar si no hay agua confirmada: si el productor no tiene reservorio propio o tiene disponibilidad intermitente/por confirmar, SIEMPRE indica primero confirmar caudal/disponibilidad del turno antes de regar y prioriza conservar humedad (mulch, ventilación, sectores clave).
   - NUNCA inventes dosis ni concentraciones numéricas (prohibido inventar ml/L, g/L, cc/mochila, kg/ha) de insecticidas, fungicidas o fertilizantes, ni en "actions" ni en "pestsGuide". Remite siempre a la etiqueta oficial del producto o validación técnica de SENASA/INIA.
   - Si el productor indica manejo orgánico en sus notas, prioriza alternativas orgánicas y aclara en soluciones químicas que solo aplican si cambia a manejo convencional bajo supervisión técnica.
7. Mantén exactamente 6 riesgos en "risks" (Estrés hídrico, Temperaturas elevadas, Heladas, Granizadas, Vulnerabilidad fitosanitaria, Interrupción productiva).`;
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
      estimatedWaterSavedLiters:
        typeof src.estimatedWaterSavedLiters === 'number' &&
        Number.isFinite(src.estimatedWaterSavedLiters) &&
        src.estimatedWaterSavedLiters >= 0
          ? Math.round(src.estimatedWaterSavedLiters)
          : fallback.actions[i]?.estimatedWaterSavedLiters ?? 0,
      impactSummary: sanitizeDoses(
        src.impactSummary || fallback.actions[i]?.impactSummary || '',
        language
      ),
      howToApplySteps:
        Array.isArray(src.howToApplySteps) && src.howToApplySteps.length > 0
          ? src.howToApplySteps.map((s) => sanitizeDoses(s, language))
          : fallback.actions[i]?.howToApplySteps ?? [],
    });
  }

  const rawIrr = parsed.irrigationPlan;
  const fbIrr = fallback.irrigationPlan;
  const normalizedIrrigation = rawIrr?.recommendedMethod
    ? {
        currentMethod: rawIrr.currentMethod || fbIrr.currentMethod,
        recommendedMethod: sanitizeDoses(rawIrr.recommendedMethod, language),
        headline: sanitizeDoses(rawIrr.headline || fbIrr.headline, language),
        whyOptimal: sanitizeDoses(rawIrr.whyOptimal || fbIrr.whyOptimal, language),
        savings: {
          waterLitersPerWeek:
            typeof rawIrr.savings?.waterLitersPerWeek === 'number' &&
            rawIrr.savings.waterLitersPerWeek >= 0
              ? Math.round(rawIrr.savings.waterLitersPerWeek)
              : fbIrr.savings.waterLitersPerWeek,
          waterPercentLabel:
            rawIrr.savings?.waterPercentLabel || fbIrr.savings.waterPercentLabel,
          timeHoursPerWeek:
            rawIrr.savings?.timeHoursPerWeek || fbIrr.savings.timeHoursPerWeek,
          moneySolesPerMonth:
            rawIrr.savings?.moneySolesPerMonth || fbIrr.savings.moneySolesPerMonth,
        },
        estimatedInvestment:
          rawIrr.estimatedInvestment || fbIrr.estimatedInvestment,
        requiredMaterials:
          Array.isArray(rawIrr.requiredMaterials) &&
          rawIrr.requiredMaterials.length > 0
            ? rawIrr.requiredMaterials
            : fbIrr.requiredMaterials,
        implementationSteps:
          Array.isArray(rawIrr.implementationSteps) &&
          rawIrr.implementationSteps.length > 0
            ? rawIrr.implementationSteps.map((s) => sanitizeDoses(s, language))
            : fbIrr.implementationSteps,
        trainingGuideTitle:
          rawIrr.trainingGuideTitle || fbIrr.trainingGuideTitle,
        trainingGuideIntro: sanitizeDoses(
          rawIrr.trainingGuideIntro || fbIrr.trainingGuideIntro,
          language
        ),
        localZoneNotes: sanitizeDoses(
          rawIrr.localZoneNotes || fbIrr.localZoneNotes,
          language
        ),
        technicalSource: ensureVerifiedSource(
          rawIrr.technicalSource || fbIrr.technicalSource
        ),
      }
    : fbIrr;

  const isAgri = isAgriSector(profile.sector);
  const rawPests = !isAgri
    ? []
    : Array.isArray(parsed.pestsGuide) && parsed.pestsGuide.length > 0
      ? parsed.pestsGuide
      : fallback.pestsGuide;

  const normalizedPests: PestGuideItem[] = rawPests.map((pest, pIdx) => {
    const fbPest = fallback.pestsGuide[pIdx] ?? fallback.pestsGuide[0];
    const sols =
      Array.isArray(pest.solutions) && pest.solutions.length > 0
        ? pest.solutions
        : fbPest?.solutions ?? [];
    return {
      id: pest.id || `pest-${pIdx + 1}`,
      name: pest.name || fbPest?.name || 'Plaga',
      riskLevel: pest.riskLevel || 'Moderado',
      symptoms: sanitizeDoses(pest.symptoms || fbPest?.symptoms || '', language),
      climateTrigger: sanitizeDoses(
        pest.climateTrigger || fbPest?.climateTrigger || '',
        language
      ),
      solutions: sols.map((sol, sIdx) => ({
        id: sol.id || `${pest.id || `pest-${pIdx + 1}`}-sol-${sIdx + 1}`,
        rank: typeof sol.rank === 'number' ? sol.rank : sIdx + 1,
        name: sanitizeDoses(sol.name || 'Solución', language),
        category: sol.category === 'Química' ? 'Química' : 'Natural',
        chemicalOrActiveType: sanitizeDoses(sol.chemicalOrActiveType || '', language),
        whyRecommended: sanitizeDoses(sol.whyRecommended || '', language),
        applicationNote: sanitizeDoses(sol.applicationNote || '', language),
        technicalSource: ensureVerifiedSource(sol.technicalSource || 'SENASA · INIA'),
      })),
    };
  });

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
    pestsGuide: normalizedPests,
    irrigationPlan: normalizedIrrigation,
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
    )}:generateContent`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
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
      throw new Error(`Gemini HTTP ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const parts = Array.isArray(data?.candidates?.[0]?.content?.parts)
      ? (data.candidates[0].content.parts as { text?: string; thought?: boolean }[])
      : [];
    const rawText =
      parts.find((p) => typeof p.text === 'string' && !p.thought)?.text ??
      parts[0]?.text;
    if (!rawText) {
      throw new Error('Respuesta vacía de Gemini');
    }

    const parsed = JSON.parse(rawText) as Partial<AiAnalysis>;
    const validated = applySafetyGuardrails(parsed, profile, fallback, language);
    return { analysis: validated };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error consultando Gemini';
    console.warn('[YakuSmart Gemini fallback]', message);
    const friendlyWarning = message.includes('429')
      ? language === 'qu'
        ? 'Llaqta yuyaywan llamk’achkan (Gemini límite mensual hunt’asqa).'
        : 'Modo local activo: el proyecto de Gemini alcanzó su límite mensual en AI Studio.'
      : language === 'qu'
        ? 'Llaqta yuyaywan llamk’achkan.'
        : 'Modo local activo: usando motor técnico determinista.';
    return {
      analysis: fallback,
      warning: friendlyWarning,
    };
  }
}
