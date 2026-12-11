import type {
  AiAnalysis,
  CropAreaUnit,
  Language,
  MypeProfile,
  VulnerabilityKey,
  WeatherData,
  WhatsappPrefs,
} from '../types';

export const AREA_UNITS: { value: CropAreaUnit; label: string; toSqm: number }[] = [
  { value: 'm²', label: 'm²', toSqm: 1 },
  { value: 'ha', label: 'ha', toSqm: 10000 },
  { value: 'topos', label: 'topos', toSqm: 3300 },
];

export const AREA_PRESETS: { label: string; value: string; unit: CropAreaUnit }[] = [
  { label: '250 m²', value: '250', unit: 'm²' },
  { label: '480 m²', value: '480', unit: 'm²' },
  { label: '1 000 m²', value: '1000', unit: 'm²' },
  { label: '0.5 ha', value: '0.5', unit: 'ha' },
  { label: '1 ha', value: '1', unit: 'ha' },
];

export function formatCultivatedArea(value: string, unit: CropAreaUnit): string {
  const clean = value.trim();
  if (!clean) return '';
  const num = Number(clean.replace(',', '.'));
  if (!Number.isFinite(num) || num <= 0) {
    return `${clean} ${unit}`;
  }
  if (unit === 'm²') {
    return `${num.toLocaleString('es-PE')} m²`;
  }
  const sqm = Math.round(num * (unit === 'ha' ? 10000 : 3300));
  return `${clean} ${unit} (${sqm.toLocaleString('es-PE')} m²)`;
}

export function parseAreaToSquareMeters(profile: MypeProfile): number {
  const rawVal = (profile.cultivatedAreaValue || profile.cultivatedArea || '').replace(',', '.');
  const match = rawVal.match(/[\d.]+/);
  const num = match ? Number(match[0]) : 480;
  if (!Number.isFinite(num) || num <= 0) return 480;

  if (profile.cultivatedAreaUnit === 'ha' || profile.cultivatedArea.toLowerCase().includes('ha')) {
    return Math.round(num * 10000);
  }
  if (profile.cultivatedAreaUnit === 'topos' || profile.cultivatedArea.toLowerCase().includes('topo')) {
    return Math.round(num * 3300);
  }
  return Math.round(num);
}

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
  cultivatedAreaValue: '480',
  cultivatedAreaUnit: 'm²',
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

  additionalNotes:
    'Manejo orgánico en fitotoldos. Se aplica preventivo natural (extracto de neem / jabón potásico) cada semana contra ácaros. Cosecha y entrega a clientes en Cusco martes y viernes.',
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
  cultivatedAreaValue: '',
  cultivatedAreaUnit: 'm²',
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

  additionalNotes: '',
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
    activityType: profile.activityType,
    cropType: profile.cropType,
    soilType: profile.soilType,
    cultivatedArea: profile.cultivatedArea,
    typicalProduction: profile.typicalProduction,
    infrastructure: profile.infrastructure,
    waterSource: profile.waterSource,
    irrigationSystem: profile.irrigationSystem,
    waterAvailability: profile.waterAvailability,
    waterSchedule: profile.waterSchedule,
    storage: profile.storage,
    sensors: profile.sensors,
    vulnerabilities: profile.vulnerabilities,
    additionalNotes: profile.additionalNotes,
  });
}

export function generateLocalFallbackAnalysis(
  profile: MypeProfile,
  weather: WeatherData,
  language: Language = 'es'
): AiAnalysis {
  const company = profile.companyName || 'Tu MYPE';
  const crop = profile.cropType || 'cultivo principal';
  const soil = profile.soilType || 'suelo declarado';
  const area = profile.cultivatedArea || 'superficie declarada';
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

  if (language === 'qu') {
    return {
      generatedAt: new Date().toISOString(),
      source: 'local',
      heroAlert: {
        riskLevel: isDry && hasNoStorage ? 'Alto' : 'Moderado',
        category: 'YAKU PISIYAY',
        title: `Qarpay p’unchawniykita qhaway (${schedule})`,
        description: `72 pachapi ${totalRainNext3.toFixed(1)} mm paralla kanqa, ruphaypas ${maxTemp7}°C kama chayanqa ${crop} (${area}) chakraykipaq. ${soil} allpapi yakuta allinta tupuy.`,
        nextTurnLabel: schedule,
      },
      risks: [
        {
          id: 'water-stress',
          title: 'Yaku pisiyay',
          level: isDry && hasNoStorage ? 'Alto' : 'Moderado',
          summary: `Pisi para (${totalRainNext3.toFixed(1)} mm 3 p’unchawpi), qarpay ${schedule.toLowerCase()} hinaspa ${profile.storage.toLowerCase()}.`,
          recommendedAction: `${crop} chakraykipaq yaku hamunanta takyachiy, manaraq qarpachkaspa ${soil} allpapi 10 cm ukhuta qhaway.`,
          variables: `72 pachapi ${totalRainNext3.toFixed(1)} mm para, ${soil} allpa, ${profile.irrigationSystem || 'goteo'} qarpay.`,
          impact: `Yaku chinkaptinqa ${crop} puquyqa pisiyanmanmi.`,
          uncertainty: 'Yaku hayk’a chayamunanta llaqta huñunakuypi tapurikuna.',
        },
        {
          id: 'high-temp',
          title: 'Sinchi ruphay',
          level: isHot || profile.vulnerabilities.highTemp ? 'Moderado' : 'Bajo',
          summary: `Hawa ruphay ${maxTemp7}°C kama chayanqa ${weather.locationLabel} llaqtapi; ${infra} ukhupiqa aswan q’uñim.`,
          recommendedAction: `10:00 pachamanta 15:00 pachakama ${infra} punkukunata kichay wayrananpaq.`,
          variables: `Hawa ruphay ${maxTemp7}°C, chiri-yaku ${weather.current.humidity}%.`,
          impact: `${soil} allpamanta yaku usqhaylla ch’akin, ${crop} t’ikapas sayk’unman.`,
          uncertainty: 'Ukhu ruphayta tupunapaq termómetro munakun.',
        },
        {
          id: 'frost',
          title: 'Qasa',
          level: minTemp7 <= 3 ? 'Alto' : isFrostRisk ? 'Moderado' : 'Bajo',
          summary: `Tutapi ${minTemp7}°C kama chiri chayamunqa kay simanapi.`,
          recommendedAction: `17:00 pachamanta ${infra} allinta wisq’ay, ${soil} allpatapas ch’ullallata waqaychay.`,
          variables: `Tuta chiri ${minTemp7}°C, ñawpaq qasa willakuy ima.`,
          impact: `2°C urayman urmaykuptinqa ${crop} t’ikakuna qasakunman.`,
          uncertainty: 'Chakrayki wayran tutapi maykama chayan.',
        },
        {
          id: 'hail',
          title: 'Chikchi',
          level: profile.vulnerabilities.hail ? 'Moderado' : 'Información insuficiente',
          summary: `Kunan para ${weather.current.precipitation} mm; manaraq chikchi willakuy kanchu.`,
          recommendedAction: `Phuyuyaptinqa ${infra} qatankunata allinta qhaway.`,
          variables: `Phuyu (${weather.current.conditionLabel}) willakuyniyki ima.`,
          impact: `Chikchiqa ${crop} raphikunata, qatankunatapas waqllichinman.`,
          uncertainty: 'Chikchiqa qunqayllamanta chayamun.',
        },
        {
          id: 'pests',
          title: 'Khuru-kuru unquykuna',
          level: profile.vulnerabilities.pests ? 'Moderado' : 'Bajo',
          summary: `Chiri-yaku ${weather.current.humidity}% ruphaypas ${maxTemp7}°C ácaros khurukunata mirachin.`,
          recommendedAction: `Simanapi iskay kutita ${crop} raphikuna ukhunta qhaway.`,
          variables: `Khuru willakuy, ${weather.current.humidity}% chiri-yaku, ${maxTemp7}°C ruphay.`,
          impact: `Puquy llasayninpas allin kayninpas urmaykunman.`,
          uncertainty: 'Chakrapi hayk’a khuru kasqanta yupana.',
        },
        {
          id: 'interruption',
          title: 'Llamk’ay tatichiy',
          level: hasNoStorage ? 'Moderado' : 'Bajo',
          summary: `${profile.waterSource || 'Ayñi yaku'} (${schedule}) nisqapi sayachkan.`,
          recommendedAction: `Yaku huñunakuyniykiwan rimanakuy wak yaku kananpaq.`,
          variables: `Yaku pukyuyki, waqaychana (${profile.storage}).`,
          impact: `Qarpaypas, pallaypas qhipanman.`,
          uncertainty: 'Yaku red imayna purisqan.',
        },
      ],
      actions: [
        {
          id: 'act-1',
          priority: 'Alta',
          title: `Qarpay p’unchawta takyachiy (${soil} allpapi)`,
          description: `${schedule} qarpayta takyachiy hinaspa pisi-pisimanta qarpay ${soil} allpa yakuta allinta ch’unqananpaq.`,
          whyPriority: `72 pachapi ${totalRainNext3.toFixed(1)} mm paralla kaptin, ${crop} (${area}) chakraykiqa qarpay p’unchawllapi sayachkan.`,
          when: `Manaraq ${schedule}`,
          resources: 'Yaku huñunakuywan rimanakuy, goterokuna qhaway',
          cost: 'S/ 0',
          feasibility: 'Ancha atikun',
          technicalSource: 'FAO · GORE Cusco (qarpay kamachiy)',
        },
        {
          id: 'act-2',
          priority: 'Alta',
          title: `${infra} wayrachiy hinaspa q’uñi waqaychay`,
          description: `10:00 - 15:00 pachakama punkukunata kichay, 16:30 pachapitaq wisq’ay tuta qasamanta (${minTemp7}°C) hark’anapaq. ${crop} sikinman ch’aki ichhuta (mulch) churay.`,
          whyPriority: `P’unchaw ruphay (${maxTemp7}°C) tuta chiripas (${minTemp7}°C) ${crop} t’ikakunata sayk’uchin; ichhuqa ${soil} allpapi chiri-yakuta waqaychan.`,
          when: 'Sapa p’unchaw · tutamanta, chisi ima',
          resources: 'Chakra llamk’aqkuna, ch’aki ichhu',
          cost: 'S/ 0 - pisi chanin',
          feasibility: 'Ancha atikun',
          technicalSource: 'INIA · SENAMHI · FAO',
        },
        {
          id: 'act-3',
          priority: 'Media',
          title: profile.additionalNotes
            ? `Hampiyta pachawan tupachiy (${crop})`
            : `Khurukunata, allpa chiri-yakuta qhaway`,
          description: profile.additionalNotes
            ? `Willasqaykimanhina ("${profile.additionalNotes.slice(0, 90)}..."), 06:00-08:30 pachapi hampiy wayra pisi kaptin (${weather.current.windSpeed} km/h), etiqueta oficial nisqamanhina (mana musuq dosis ruwaspa).`
            : `${infra} ukhupi 5 chiqankunapi allpata llamiy hinaspa ${crop} raphikunata qhaway khuru-kurukunamanta.`,
          whyPriority: `Pisi wayrapi mana parapi hampiyqa ruruykita waqaychan ${area} chakraykipi, etiqueta oficial nisqata qatispa.`,
          when: 'Killachaw, illapachaw · 06:00 - 08:30 h',
          resources: 'Mochila pulverizadora, etiqueta oficial',
          cost: 'Hampiykimanhina',
          feasibility: 'Ancha atikun',
          technicalSource: 'SENASA · MIDAGRI',
        },
      ],
      whatsappPreview: `Allillanchu, ${company}. Qusqu pacha: max ${maxTemp7}°C, min ${minTemp7}°C, wayra ${weather.current.windSpeed} km/h, para ${totalRainNext3.toFixed(1)} mm. ${crop} (${area}, ${soil}) chakraykipaq qarpayta (${schedule}) takyachiy hinaspa tutamanta hampiy.`,
      simulatorAdvice: {
        base: `100% yaku kaptinqa, tutamanta (06:00-08:00 h) pisi-pisimanta qarpay ${soil} allpa ama usuchinanpaq.`,
        minus20: `20% yaku pisiyaptinqa, ${crop} sikinman ichhuwan qatay hinaspa t’ikaq chiqankunallata qarpay.`,
        minus40: `40% yaku pisiyaptinqa, wak chiqankunapi qarpayta sayachiy hinaspa reservorio yakuta maskay.`,
      },
      trainingHighlights: [
        {
          id: 'tr-1',
          title: `${soil} allpapi allin goteo qarpay`,
          format: 'Yachachikuy · 10 min',
          duration: '10 min',
          reason: `${crop} puquypaq, ${schedule.toLowerCase()} qarpaypaq`,
          priorityLabel: 'Qampaq ñawpaq',
        },
        {
          id: 'tr-2',
          title: 'Allpapi chiri-yaku waqaychay (mulch)',
          format: 'Qillqa · 8 min',
          duration: '8 min',
          reason: `${infra} ukhupi ama ch’akinanpaq`,
          priorityLabel: 'Allpapas munanmi',
        },
        {
          id: 'tr-3',
          title: `${crop} raphipi ácaros khuru hark’ay`,
          format: 'Video · 6 min',
          duration: '6 min',
          reason: 'Chakraykipi qhawarinapaq',
          priorityLabel: 'Puquy qhali kay',
        },
        {
          id: 'tr-4',
          title: 'Fitotoldopi qasamanta hark’akuy',
          format: 'Qillqa · 12 min',
          duration: '12 min',
          reason: `Tuta chiri ${minTemp7}°C kama`,
          priorityLabel: 'Qallariy yachay',
        },
      ],
    };
  }

  return {
    generatedAt: new Date().toISOString(),
    source: 'local',
    heroAlert: {
      riskLevel: isDry && hasNoStorage ? 'Alto' : 'Moderado',
      category: 'ESTRÉS HÍDRICO',
      title: `Confirma tu turno de agua (${schedule})`,
      description: `Se proyectan ${totalRainNext3.toFixed(1)} mm de lluvia en 72 h y máximas de ${maxTemp7}°C para ${crop} (${area}) en ${infra}. ${soilDrainageNote}`,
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
        description: `Primero confirma el horario y caudal de ${schedule} con tu asociación. Solo si hay agua disponible, divide el riego por ${profile.irrigationSystem || 'goteo'} en pulsos cortos para evitar percolación en suelo ${soil}.`,
        whyPriority: `Con ${totalRainNext3.toFixed(1)} mm de lluvia en 72 h y ${profile.storage.toLowerCase()}, tu ${crop} (${area}) requiere asegurar el turno antes de programar riego y evitar pérdidas por drenaje en suelo ${soil}.`,
        when: `Antes del ${schedule}`,
        resources: `Contacto de ${profile.waterSource || 'asociación'} y revisión de goteros`,
        cost: 'S/ 0 (gestión operativa)',
        feasibility: 'Alta · ejecutable de inmediato',
        technicalSource: 'FAO · GORE Cusco',
      },
      {
        id: 'act-2',
        priority: 'Alta',
        title: `Ventilación en ${infra} y acolchado (mulch) en suelo ${soil}`,
        description: `Abre ventilación lateral entre 10:00 y 15:00 h si supera ${Math.max(18, maxTemp7 - 2)}°C, cierra a las 16:30 h ante mínimas de ${minTemp7}°C y coloca paja seca o mulch alrededor de ${crop}.`,
        whyPriority: `Reduce hasta 25-30% la evaporación directa del suelo ${soil} y amortigua el contraste térmico (${minTemp7}°C a ${maxTemp7}°C) en floración de ${crop}.`,
        when: 'Diario · mañana y tarde',
        resources: 'Personal de parcela y rastrojo seco / mulch',
        cost: 'S/ 0 - Bajo (S/ 40 aprox.)',
        feasibility: 'Alta · rutina diaria',
        technicalSource: 'INIA · SENAMHI · FAO',
      },
      {
        id: 'act-3',
        priority: 'Media',
        title: profile.additionalNotes
          ? `Sincronizar manejo y aplicación foliar con clima (${crop})`
          : `Monitoreo preventivo MIP de ácaros y humedad al tacto`,
        description: profile.additionalNotes
          ? `Según tu manejo declarado ("${profile.additionalNotes.slice(0, 110)}${
              profile.additionalNotes.length > 110 ? '...' : ''
            }"), aplica entre 06:00 y 08:30 h con viento bajo (${weather.current.windSpeed} km/h) y sin lluvia inmediata, siguiendo estrictamente la etiqueta oficial (sin improvisar dosis).`
          : `Verifica humedad a 10 cm en 5 puntos de ${infra} y revisa el envés de hojas de ${crop} para detectar ácaros antes de que escalen con el calor.`,
        whyPriority: profile.additionalNotes
          ? `Aplicar con viento bajo y sin lluvia evita deriva o lavado, respeta el periodo de carencia antes de cosecha y protege el rendimiento de ${area}.`
          : `Sin sensor de humedad (${profile.sensors}) y con antecedente de plagas, el monitoreo visual temprano evita pérdidas productivas.`,
        when: 'Lunes y jueves · 06:00 - 08:30 h',
        resources: 'Mochila calibrada y etiqueta oficial / lupa de campo',
        cost: 'Según insumo declarado (S/ 0 monitoreo)',
        feasibility: 'Alta',
        technicalSource: 'SENASA · MIDAGRI',
      },
    ],
    whatsappPreview: `Hola, ${company}. Clima Cusco: máx ${maxTemp7}°C, mín ${minTemp7}°C, viento ${weather.current.windSpeed} km/h y ${totalRainNext3.toFixed(1)} mm en 72 h. Para tu ${crop} (${area}, suelo ${soil}), confirma tu turno (${schedule})${
      profile.additionalNotes ? ' y aplica tu manejo temprano sin viento fuerte' : ''
    }.`,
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
