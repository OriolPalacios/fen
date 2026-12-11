import { generateLocalFallbackAnalysis } from '../data/defaults';
import type { AiAnalysis, MypeProfile, WeatherData } from '../types';

export interface GeminiResult {
  analysis: AiAnalysis;
  warning?: string;
}

function buildPrompt(profile: MypeProfile, weather: WeatherData): string {
  return `Eres un agrónomo experto en resiliencia climática para MYPEs agrícolas en Cusco, Perú.
Analiza el perfil de la MYPE y el pronóstico climático real de Open-Meteo y genera recomendaciones ALTAMENTE PERSONALIZADAS para su cultivo, tipo de suelo, infraestructura, acceso al agua y vulnerabilidades.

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

INSTRUCCIONES:
1. Toda la respuesta debe ser JSON válido en español, conciso, práctico y directo para un agricultor/MYPE.
2. Personaliza explícitamente según:
   - Cultivo: "${profile.cropType || 'cultivo principal'}"
   - Tipo de suelo: "${profile.soilType || 'por confirmar'}" (ajusta frecuencia/pulsos de riego, drenaje, mulch o retención de humedad)
   - Infraestructura: "${profile.infrastructure || 'parcela'}"
   - Acceso y turno de agua: "${profile.waterSource}" / "${profile.irrigationSystem}" / "${profile.waterSchedule}" / "${profile.storage}"
3. Devuelve exactamente esta estructura JSON:
{
  "heroAlert": {
    "riskLevel": "Alto" | "Moderado" | "Bajo",
    "category": "ESTRÉS HÍDRICO" | "HELADAS" | "TEMPERATURAS ELEVADAS" | "MANEJO DE RIEGO",
    "title": "Título corto accionable (máx 45 caracteres)",
    "description": "2 líneas claras explicando qué hacer según el clima, cultivo y suelo",
    "nextTurnLabel": "${profile.waterSchedule || 'Próximo turno'}"
  },
  "risks": [
    // Exactamente 6 elementos en este orden de títulos:
    // "Estrés hídrico", "Temperaturas elevadas", "Heladas", "Granizadas", "Vulnerabilidad fitosanitaria", "Interrupción productiva"
    {
      "id": "string",
      "title": "string",
      "level": "Alto" | "Moderado" | "Bajo" | "Información insuficiente",
      "summary": "1-2 líneas con cifras reales del pronóstico",
      "recommendedAction": "Acción concreta para este cultivo y tipo de suelo",
      "variables": "Variables consideradas",
      "impact": "Posible impacto productivo",
      "uncertainty": "Qué falta confirmar en campo"
    }
  ],
  "actions": [
    // 4 acciones priorizadas y específicas para el cultivo, suelo y clima
    {
      "id": "act-1",
      "priority": "Alta" | "Media" | "Baja",
      "title": "Acción concreta",
      "description": "Qué hacer paso a paso en campo",
      "whyPriority": "Explica cómo interactúa el clima real, el tipo de suelo (${profile.soilType}) y el turno de agua",
      "when": "Cuándo ejecutar",
      "resources": "Recursos necesarios",
      "cost": "Costo estimado en S/ o S/ 0",
      "feasibility": "Nivel de factibilidad",
      "technicalSource": "Criterio agronómico breve"
    }
  ],
  "whatsappPreview": "Mensaje breve (máx 320 caracteres) dirigido a ${profile.companyName || 'la MYPE'} con el clima de Cusco y la acción inmediata para su ${profile.cropType} en suelo ${profile.soilType}.",
  "simulatorAdvice": {
    "base": "Consejo para 100% de disponibilidad hídrica considerando suelo ${profile.soilType}",
    "minus20": "Consejo si se reduce 20% el agua disponible",
    "minus40": "Consejo de contingencia si se reduce 40% el agua"
  },
  "trainingHighlights": [
    // 4 capacitaciones recomendadas
    {
      "id": "tr-1",
      "title": "Título",
      "format": "Microcurso · 10 min" | "Guía descargable" | "Video · 6 min",
      "duration": "10 min",
      "reason": "Por qué aplica a su perfil",
      "priorityLabel": "Prioridad para tu perfil"
    }
  ]
}`;
}

export async function generatePersonalizedAnalysis(
  profile: MypeProfile,
  weather: WeatherData
): Promise<GeminiResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();
  const model = import.meta.env.VITE_GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  const fallback = generateLocalFallbackAnalysis(profile, weather);

  if (!apiKey) {
    return {
      analysis: fallback,
      warning: 'Agrega VITE_GEMINI_API_KEY en .env para activar personalización con Gemini.',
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
            parts: [{ text: buildPrompt(profile, weather) }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.4,
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 120)}`);
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Respuesta vacía de Gemini');
    }

    const parsed = JSON.parse(rawText) as Partial<AiAnalysis>;

    const merged: AiAnalysis = {
      generatedAt: new Date().toISOString(),
      source: 'gemini',
      heroAlert: parsed.heroAlert?.title ? parsed.heroAlert : fallback.heroAlert,
      risks:
        Array.isArray(parsed.risks) && parsed.risks.length >= 4
          ? parsed.risks
          : fallback.risks,
      actions:
        Array.isArray(parsed.actions) && parsed.actions.length >= 2
          ? parsed.actions
          : fallback.actions,
      whatsappPreview: parsed.whatsappPreview || fallback.whatsappPreview,
      simulatorAdvice: parsed.simulatorAdvice?.base
        ? parsed.simulatorAdvice
        : fallback.simulatorAdvice,
      trainingHighlights:
        Array.isArray(parsed.trainingHighlights) && parsed.trainingHighlights.length >= 2
          ? parsed.trainingHighlights
          : fallback.trainingHighlights,
    };

    return { analysis: merged };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error consultando Gemini';
    return {
      analysis: fallback,
      warning: `Usando análisis local de respaldo (${message}).`,
    };
  }
}
