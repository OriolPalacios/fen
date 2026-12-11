export const VERIFIED_SOURCES = [
  'FAO',
  'INIA',
  'SENASA',
  'SENAMHI',
  'MIDAGRI',
  'GORE Cusco',
] as const;

export interface KnowledgeEntry {
  source: (typeof VERIFIED_SOURCES)[number];
  domain: string;
  guidelines: string[];
}

export const TECHNICAL_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    source: 'FAO',
    domain: 'Riego eficiente, textura de suelo y conservación de humedad',
    guidelines: [
      'En suelos franco arenosos o arenosos, aplicar pulsos cortos y fraccionados solo cuando exista agua confirmada para evitar pérdidas por percolación profunda.',
      'En suelos arcillosos, evitar saturación y encharcamiento controlando el drenaje radicular.',
      'El acolchado (mulch orgánico o plástico) reduce hasta 25-30% la evaporación directa del suelo entre turnos largos.',
    ],
  },
  {
    source: 'INIA',
    domain: 'Manejo agronómico altoandino y fitotoldos (Cusco)',
    guidelines: [
      'En fitotoldos de sierra sur, ventilar entre 10:00 y 15:00 h para evitar estrés térmico y cerrar cortinas desde las 16:30 h para retener calor nocturno.',
      'Priorizar riegos en horas de baja radiación (06:00-08:30 h) cuando el caudal esté disponible.',
    ],
  },
  {
    source: 'SENASA',
    domain: 'Sanidad vegetal y Manejo Integrado de Plagas (MIP)',
    guidelines: [
      'Realizar monitoreo preventivo en el envés de hojas (ácaros, pulgones) antes de cualquier aplicación.',
      'Aplicar insumos foliares solo con viento bajo y sin lluvia inminente para evitar deriva o lavado.',
      'PROHIBIDO inventar dosis o concentraciones: toda dosis debe seguir estrictamente la etiqueta oficial del producto o la validación de un técnico SENASA, respetando el periodo de carencia antes de cosecha.',
    ],
  },
  {
    source: 'SENAMHI',
    domain: 'Vigilancia meteorológica y eventos extremos en Cusco',
    guidelines: [
      'Vigilar amplitud térmica diaria (heladas radiativas en madrugada y picos de calor al mediodía) y avisos de granizo o vientos fuertes.',
      'La humedad ligera del suelo (cuando hay agua disponible) ayuda a amortiguar el descenso térmico nocturno frente a heladas.',
    ],
  },
  {
    source: 'MIDAGRI',
    domain: 'Gestión preventiva del riesgo agrario MYPE',
    guidelines: [
      'Ante restricción hídrica severa, priorizar sectores en floración o fructificación de mayor valor comercial y postergar siembras nuevas sin agua asegurada.',
    ],
  },
  {
    source: 'GORE Cusco',
    domain: 'Gobernanza hídrica local y soporte regional MYPE',
    guidelines: [
      'Confirmar previamente con la junta de regantes o asociación el horario y caudal real del turno comunitario antes de programar labores de fertirriego.',
      'Promover almacenamiento temporal o reservorio propio cuando el suministro sea intermitente.',
    ],
  },
];

export function formatKnowledgeBaseForPrompt(): string {
  return TECHNICAL_KNOWLEDGE_BASE.map(
    (entry) =>
      `- [${entry.source}] (${entry.domain}): ${entry.guidelines.join(' ')}`
  ).join('\n');
}
