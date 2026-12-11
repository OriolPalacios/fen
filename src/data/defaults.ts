import type { AiAnalysis, MypeProfile, VulnerabilityKey, WeatherData, WhatsappPrefs } from '../types';

export const CUSCO_PROVINCES = [
  'Cusco',
  'Acomayo',
  'Anta',
  'Calca',
  'Canas',
  'Canchis',
  'Chumbivilcas',
  'Espinar',
  'La Convención',
  'Paruro',
  'Paucartambo',
  'Quispicanchi',
  'Urubamba',
];

export const SOIL_TYPES = [
  { value: 'Franco arenoso', hint: 'Drena rápido, requiere riegos cortos y frecuentes' },
  { value: 'Franco arcilloso', hint: 'Buena retención de agua y nutrientes' },
  { value: 'Arcilloso', hint: 'Retiene mucha humedad, cuidado con encharcamiento' },
  { value: 'Arenoso', hint: 'Alta filtración, muy sensible a turnos espaciados' },
  { value: 'Orgánico / sustrato en fitotoldo', hint: 'Alta materia orgánica, pierde humedad por evaporación' },
  { value: 'Por confirmar', hint: 'Se usará recomendación conservadora' },
];

export const VULNERABILITY_LABELS: { key: VulnerabilityKey; label: string }[] = [
  { key: 'drought', label: 'Sequía' },
  { key: 'frost', label: 'Heladas' },
  { key: 'hail', label: 'Granizadas' },
  { key: 'highTemp', label: 'Temperaturas elevadas' },
  { key: 'pests', label: 'Plagas · ácaros' },
  { key: 'costIncrease', label: 'Incremento de costos' },
  { key: 'supplyIssues', label: 'Problemas de abastecimiento' },
];

export const DEFAULT_PROFILE: MypeProfile = {
  companyName: 'Delifressiorganic',
  sector: 'Agropecuario',
  province: 'Cusco',
  district: 'San Jerónimo',
  community: 'Sin dato',
  activityType: 'Producción de fresas y derivados',
  workers: 'Sin dato',
  phone: '+51 984 000 000',

  cropType: 'Fresa',
  soilType: 'Franco arenoso',
  cultivatedArea: '480 m²',
  plantCount: 'Aprox. 4 000',
  typicalProduction: 'Aprox. 100 kg por semana',
  currentProductionRange: '60-80 kg',
  season: 'Sin dato',
  infrastructure: '2 fitotoldos (240 m² cada uno)',

  waterSource: 'Red comunitaria',
  irrigationSystem: 'Goteo',
  waterAvailability: 'Intermitente · volumen por confirmar',
  waterSchedule: 'Semanal · domingo',
  storage: 'Sin reservorio propio',
  sensors: 'Sin sensor de humedad',

  vulnerabilities: {
    drought: true,
    frost: true,
    hail: false,
    highTemp: true,
    pests: true,
    costIncrease: false,
    supplyIssues: true,
  },
};

export const EMPTY_PROFILE: MypeProfile = {
  companyName: '',
  sector: 'Agropecuario',
  province: 'Cusco',
  district: '',
  community: '',
  activityType: '',
  workers: '',
  phone: '',

  cropType: '',
  soilType: 'Franco arenoso',
  cultivatedArea: '',
  plantCount: '',
  typicalProduction: '',
  currentProductionRange: '',
  season: '',
  infrastructure: '',

  waterSource: '',
  irrigationSystem: 'Goteo',
  waterAvailability: '',
  waterSchedule: '',
  storage: 'Sin reservorio propio',
  sensors: 'Sin sensor de humedad',

  vulnerabilities: {
    drought: false,
    frost: false,
    hail: false,
    highTemp: false,
    pests: false,
    costIncrease: false,
    supplyIssues: false,
  },
};

export const DEFAULT_WHATSAPP_PREFS: WhatsappPrefs = {
  alerts: ['Estrés hídrico', 'Turnos de agua', 'Heladas'],
  frequency: 'Solo alertas prioritarias',
};

export const FALLBACK_WEATHER: WeatherData = {
  locationLabel: 'Cusco, Perú',
  updatedAt: new Date().toISOString(),
  current: {
    temp: 22,
    humidity: 51,
    precipitation: 0,
    windSpeed: 11,
    windDirection: 'SE',
    weatherCode: 2,
    conditionLabel: 'Parcialmente nublado',
  },
  hourly24: [
    { hourLabel: '12 h', temp: 22, precipProb: 10, precipMm: 0 },
    { hourLabel: '15 h', temp: 23, precipProb: 15, precipMm: 0 },
    { hourLabel: '18 h', temp: 16, precipProb: 10, precipMm: 0 },
    { hourLabel: '21 h', temp: 13, precipProb: 5, precipMm: 0 },
    { hourLabel: '00 h', temp: 10, precipProb: 5, precipMm: 0 },
    { hourLabel: '03 h', temp: 9, precipProb: 5, precipMm: 0 },
    { hourLabel: '06 h', temp: 11, precipProb: 5, precipMm: 0 },
    { hourLabel: '09 h', temp: 17, precipProb: 10, precipMm: 0 },
  ],
  daily7: [
    { date: 'Hoy', dayShort: 'Hoy', tempMax: 22, tempMin: 7, precipMm: 0, weatherCode: 2 },
    { date: 'Sáb', dayShort: 'Sáb', tempMax: 23, tempMin: 8, precipMm: 0, weatherCode: 1 },
    { date: 'Dom', dayShort: 'Dom', tempMax: 24, tempMin: 7, precipMm: 0.4, weatherCode: 2 },
    { date: 'Lun', dayShort: 'Lun', tempMax: 21, tempMin: 6, precipMm: 2.1, weatherCode: 3 },
    { date: 'Mar', dayShort: 'Mar', tempMax: 20, tempMin: 6, precipMm: 3.5, weatherCode: 61 },
    { date: 'Mié', dayShort: 'Mié', tempMax: 21, tempMin: 7, precipMm: 1.2, weatherCode: 2 },
    { date: 'Jue', dayShort: 'Jue', tempMax: 22, tempMin: 8, precipMm: 0, weatherCode: 1 },
  ],
  isFallback: true,
};

export function getProfileSignature(profile: MypeProfile): string {
  return JSON.stringify({
    companyName: profile.companyName,
    province: profile.province,
    district: profile.district,
    cropType: profile.cropType,
    soilType: profile.soilType,
    infrastructure: profile.infrastructure,
    waterSource: profile.waterSource,
    irrigationSystem: profile.irrigationSystem,
    waterSchedule: profile.waterSchedule,
    storage: profile.storage,
    vulnerabilities: profile.vulnerabilities,
  });
}

export function generateLocalFallbackAnalysis(
  profile: MypeProfile,
  weather: WeatherData
): AiAnalysis {
  const company = profile.companyName || 'Tu MYPE';
  const crop = profile.cropType || 'cultivo principal';
  const soil = profile.soilType || 'suelo declarado';
  const infra = profile.infrastructure || 'parcela';
  const schedule = profile.waterSchedule || 'próximo turno';
  const hasNoStorage = profile.storage.toLowerCase().includes('sin reservorio');
  const maxTemp7 = Math.max(...weather.daily7.map((d) => d.tempMax));
  const minTemp7 = Math.min(...weather.daily7.map((d) => d.tempMin));
  const totalRainNext3 = weather.daily7
    .slice(0, 3)
    .reduce((acc, d) => acc + d.precipMm, 0);

  const isDry = totalRainNext3 < 2;
  const isHot = maxTemp7 >= 22;
  const isFrostRisk = minTemp7 <= 4 || profile.vulnerabilities.frost;

  const soilDrainageNote =
    soil.toLowerCase().includes('arenoso')
      ? `Al tener suelo ${soil}, el agua drena rápido y no retiene humedad entre turnos largos.`
      : soil.toLowerCase().includes('arcilloso')
        ? `Tu suelo ${soil} retiene humedad, pero exige controlar el exceso para evitar pudrición radicular.`
        : `Con suelo ${soil}, conviene ajustar la lámina de riego según la humedad a 10 cm de profundidad.`;

  return {
    generatedAt: new Date().toISOString(),
    source: 'local',
    heroAlert: {
      riskLevel: isDry && hasNoStorage ? 'Alto' : 'Moderado',
      category: 'ESTRÉS HÍDRICO',
      title: `Confirma tu turno de agua (${schedule})`,
      description: `Se proyectan ${totalRainNext3.toFixed(1)} mm de lluvia en 72 h y máximas de ${maxTemp7}°C para ${crop} en ${infra}. ${soilDrainageNote}`,
      nextTurnLabel: schedule,
    },
    risks: [
      {
        id: 'water-stress',
        title: 'Estrés hídrico',
        level: isDry && hasNoStorage ? 'Alto' : 'Moderado',
        summary: `Lluvia acumulada baja (${totalRainNext3.toFixed(1)} mm en 3 días) con suministro ${schedule.toLowerCase()} y ${profile.storage.toLowerCase()}.`,
        recommendedAction: `Confirma el caudal del turno para ${crop} y revisa humedad a 10 cm en suelo ${soil} antes de regar.`,
        variables: `Pronóstico de ${totalRainNext3.toFixed(1)} mm en 72 h, suelo ${soil} y riego por ${profile.irrigationSystem || 'goteo'}.`,
        impact: `Si falla el turno, ${crop} puede perder turgencia y caer el calibre comercializable.`,
        uncertainty: 'Caudal exacto de entrega y volumen disponible por confirmar con la asociación.',
      },
      {
        id: 'high-temp',
        title: 'Temperaturas elevadas',
        level: isHot || profile.vulnerabilities.highTemp ? 'Moderado' : 'Bajo',
        summary: `Máximas exteriores de hasta ${maxTemp7}°C en ${weather.locationLabel}; dentro de ${infra} la temperatura puede superar en 4-7°C al exterior.`,
        recommendedAction: `Abre cortinas laterales de ${infra} entre 10:00 y 15:00 h y evita riego al mediodía.`,
        variables: `Máxima exterior proyectada de ${maxTemp7}°C y humedad relativa actual de ${weather.current.humidity}%.`,
        impact: `Mayor evapotranspiración en suelo ${soil} y estrés térmico en floración de ${crop}.`,
        uncertainty: 'Temperatura interna real dentro de la infraestructura requiere termómetro local.',
      },
      {
        id: 'frost',
        title: 'Heladas',
        level: minTemp7 <= 3 ? 'Alto' : isFrostRisk ? 'Moderado' : 'Bajo',
        summary: `Mínimas nocturnas de ${minTemp7}°C proyectadas esta semana${profile.vulnerabilities.frost ? ' y antecedente reportado en perfil' : ''}.`,
        recommendedAction: `Verifica el sellado nocturno de ${infra} desde las 17:00 h y mantén humedad ligera en suelo ${soil} para amortiguar el frío.`,
        variables: `Mínima exterior de ${minTemp7}°C y antecedente de heladas en registro.`,
        impact: `Posible quemadura de brotes y flores de ${crop} si baja de 2°C en madrugada.`,
        uncertainty: 'Microclima de la parcela y viento nocturno local.',
      },
      {
        id: 'hail',
        title: 'Granizadas',
        level: profile.vulnerabilities.hail ? 'Moderado' : 'Información insuficiente',
        summary: `Precipitación actual de ${weather.current.precipitation} mm; sin aviso puntual de granizo en la serie horaria base.`,
        recommendedAction: `Revisa tensores y cubiertas de ${infra} antes de tardes nubladas.`,
        variables: `Nubosidad local (${weather.current.conditionLabel}) y vulnerabilidad declarada.`,
        impact: `Impacto físico en cubiertas y hojas expuestas de ${crop}.`,
        uncertainty: 'Eventos convectivos locales de granizo requieren alerta de corto plazo.',
      },
      {
        id: 'pests',
        title: 'Vulnerabilidad fitosanitaria',
        level: profile.vulnerabilities.pests ? 'Moderado' : 'Bajo',
        summary: `Humedad de ${weather.current.humidity}% y máximas de ${maxTemp7}°C favorecen ácaros si hay estrés hídrico en ${crop}.`,
        recommendedAction: `Inspecciona el envés de las hojas de ${crop} 2 veces por semana y retira hojas secas.`,
        variables: `Reporte previo de plagas/ácaros, humedad ${weather.current.humidity}% y temperatura ${maxTemp7}°C.`,
        impact: `Reducción de rendimiento semanal y calidad de fruto.`,
        uncertainty: 'Incidencia actual por planta pendiente de conteo en campo.',
      },
      {
        id: 'interruption',
        title: 'Interrupción productiva',
        level: hasNoStorage ? 'Moderado' : 'Bajo',
        summary: `Dependencia de ${profile.waterSource || 'fuente comunitaria'} (${schedule}) ${profile.storage.toLowerCase()}.`,
        recommendedAction: `Coordina con tu junta/asociación respaldo temporal de agua y prioriza sectores críticos de ${crop}.`,
        variables: `Acceso por ${profile.waterSource} y capacidad de almacenamiento (${profile.storage}).`,
        impact: `Retraso en fertirriego o cosecha de ${crop}.`,
        uncertainty: 'Continuidad operativa de la red comunitaria.',
      },
    ],
    actions: [
      {
        id: 'act-1',
        priority: 'Alta',
        title: `Asegurar turno de agua y pulso corto en suelo ${soil}`,
        description: `Confirma el horario exacto de ${schedule} con tu asociación y divide el riego por ${profile.irrigationSystem || 'goteo'} en pulsos cortos para evitar percolación en suelo ${soil}.`,
        whyPriority: `Con ${totalRainNext3.toFixed(1)} mm de lluvia en 72 h y ${profile.storage.toLowerCase()}, tu ${crop} depende 100% de aprovechar el turno sin pérdidas por drenaje en suelo ${soil}.`,
        when: `Antes del ${schedule}`,
        resources: `Contacto de ${profile.waterSource || 'asociación'} y revisión de goteros`,
        cost: 'S/ 0 (gestión operativa)',
        feasibility: 'Alta · ejecutable de inmediato',
        technicalSource: 'Manejo hídrico para suelos y goteo',
      },
      {
        id: 'act-2',
        priority: 'Alta',
        title: `Ventilación y control térmico en ${infra}`,
        description: `Abre ventilación lateral entre 10:00 y 15:00 h cuando el exterior supere ${Math.max(18, maxTemp7 - 2)}°C y cierra a las 16:30 h para conservar calor nocturno ante mínimas de ${minTemp7}°C.`,
        whyPriority: `El contraste térmico (${minTemp7}°C a ${maxTemp7}°C) estresa la floración de ${crop} y acelera la evaporación en suelo ${soil}.`,
        when: 'Diario · mañana y tarde',
        resources: 'Personal de parcela',
        cost: 'S/ 0',
        feasibility: 'Alta · rutina diaria',
        technicalSource: 'Manejo microclimático en fitotoldos altoandinos',
      },
      {
        id: 'act-3',
        priority: 'Media',
        title: `Acolchado (mulch) o cobertura orgánica sobre camellones`,
        description: `Coloca paja seca o mulch alrededor de ${crop} para reducir hasta 30% la evaporación directa del suelo ${soil}.`,
        whyPriority: `En suelo ${soil}, retener la humedad superficial entre turnos semanales protege la zona radicular superficial de ${crop}.`,
        when: 'Esta semana · post-riego',
        resources: 'Rastrojo seco o plástico mulch disponible',
        cost: 'Bajo (S/ 40 - S/ 120 aprox.)',
        feasibility: 'Viable por sectores prioritarios',
        technicalSource: 'Conservación de humedad en suelo agrícola',
      },
      {
        id: 'act-4',
        priority: 'Media',
        title: `Monitoreo preventivo de ácaros y humedad al tacto`,
        description: `Verifica humedad a 10 cm en 5 puntos de ${infra} y revisa envés de hojas de ${crop} para detectar ácaros antes de que escalen con el calor.`,
        whyPriority: `Sin sensor de humedad (${profile.sensors}) y con antecedente de plagas, el monitoreo visual evita pérdidas de hasta 20% en cosecha.`,
        when: 'Lunes y jueves · 08:00 h',
        resources: 'Lupa de campo o registro simple en libreta',
        cost: 'S/ 0',
        feasibility: 'Alta',
        technicalSource: 'MIP preventivo en berries y hortalizas',
      },
    ],
    whatsappPreview: `Hola, ${company}. Clima Cusco: máx ${maxTemp7}°C, mín ${minTemp7}°C y ${totalRainNext3.toFixed(1)} mm de lluvia en 72 h. Para tu ${crop} en suelo ${soil}, confirma tu turno (${schedule}), riega en pulsos cortos y ventila ${infra} al mediodía.`,
    simulatorAdvice: {
      base: `Con el 100% de tu volumen base, prioriza riegos tempranos (06:00-08:00 h) en pulsos cortos para que el suelo ${soil} absorba sin escorrentía.`,
      minus20: `Ante -20% de agua, aplica acolchado (mulch) en ${crop} y concentra el goteo solo en camas en floración/fructificación.`,
      minus40: `Ante -40% de déficit, suspende riego en sectores de menor rendimiento, reduce carga floral y gestiona cisterna o reservorio temporal.`,
    },
    trainingHighlights: [
      {
        id: 'tr-1',
        title: `Riego por goteo eficiente en suelo ${soil}`,
        format: 'Microcurso · 10 min',
        duration: '10 min',
        reason: `Adaptado a ${crop} con turno ${schedule.toLowerCase()}`,
        priorityLabel: 'Prioridad para tu perfil',
      },
      {
        id: 'tr-2',
        title: 'Conservación de humedad y mulch',
        format: 'Guía descargable',
        duration: '8 min',
        reason: `Reduce evaporación en ${infra}`,
        priorityLabel: 'Recomendado por suelo',
      },
      {
        id: 'tr-3',
        title: `Manejo integrado de ácaros en ${crop}`,
        format: 'Video · 6 min',
        duration: '6 min',
        reason: profile.vulnerabilities.pests ? 'Sugerido por antecedente reportado' : 'Prevención estacional',
        priorityLabel: 'Sanidad vegetal',
      },
      {
        id: 'tr-4',
        title: 'Protección frente a heladas en fitotoldos',
        format: 'Guía descargable',
        duration: '12 min',
        reason: `Mínimas proyectadas de ${minTemp7}°C`,
        priorityLabel: 'Nivel introductorio',
      },
    ],
  };
}
