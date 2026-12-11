import type {
  AiAnalysis,
  CropAreaUnit,
  Language,
  MypeProfile,
  OptimalIrrigationPlan,
  PestGuideItem,
  VulnerabilityKey,
  WeatherData,
  WhatsappPrefs,
} from '../types';

function buildDefaultIrrigationPlan(
  profile: MypeProfile,
  weather: WeatherData,
  language: Language
): OptimalIrrigationPlan {
  const currentSystem = profile.irrigationSystem?.trim() || 'Por confirmar';
  const sysLower = currentSystem.toLowerCase();
  const crop = profile.cropType || 'cultivo principal';
  const soil = profile.soilType || 'suelo declarado';
  const areaSqm = parseAreaToSquareMeters(profile);
  const zone = [profile.district, profile.province, 'Cusco']
    .filter((v) => v && v !== 'Sin dato')
    .join(', ');

  const isGravityOrManual =
    sysLower.includes('gravedad') ||
    sysLower.includes('surco') ||
    sysLower.includes('manual') ||
    sysLower.includes('inundación');
  const isSprinkler = sysLower.includes('aspers');

  const waterSavedLiters = Math.max(
    180,
    Math.round(areaSqm * (isGravityOrManual ? 1.1 : isSprinkler ? 0.8 : 0.45))
  );
  const waterPct = isGravityOrManual ? '~45 - 50 %' : isSprinkler ? '~35 %' : '~25 %';
  const timeSaved = isGravityOrManual ? '4 - 6 h/sem' : isSprinkler ? '2.5 h/sem' : '1.5 h/sem';
  const moneySaved = `S/ ${Math.max(70, Math.round(areaSqm * (isGravityOrManual ? 0.35 : 0.2))).toLocaleString('es-PE')}/mes`;
  const investment = isGravityOrManual
    ? `S/ ${Math.max(350, Math.round(areaSqm * 1.4)).toLocaleString('es-PE')} - S/ ${Math.max(550, Math.round(areaSqm * 2.1)).toLocaleString('es-PE')}`
    : 'S/ 60 - S/ 180 (accesorios y mulch)';

  if (language === 'qu') {
    const recommendedMethod = isGravityOrManual
      ? `Goteo qarpayman tikray (${crop}paq)`
      : isSprinkler
        ? `Goteo + mulch qatay (${crop}paq)`
        : `Pisi-pisimanta goteo qarpay + t’aqa kamachiy`;

    return {
      currentMethod: currentSystem,
      recommendedMethod,
      headline: isGravityOrManual
        ? `${currentSystem} nisqamanta Goteo qarpayman tikray`
        : `${currentSystem} qarpayniykita allinchay`,
      whyOptimal: `${zone} llaqtapi ${soil} allpapaq, ${crop} (${areaSqm} m²) chakraykiqa yakuta saphinmanlla chayanan, ama usuchispa.`,
      savings: {
        waterLitersPerWeek: waterSavedLiters,
        waterPercentLabel: waterPct,
        timeHoursPerWeek: timeSaved,
        moneySolesPerMonth: moneySaved,
      },
      estimatedInvestment: investment,
      requiredMaterials: [
        'Manguera matriz 1" utaq 3/4" (PE)',
        'Cinta de goteo (goteros cada 20 cm)',
        'Filtro de malla (120 mesh) ama k’isunanpaq',
        'Llave de paso, conectores, tapones ima',
        'Ch’aki ichhu utaq plástico mulch',
      ],
      implementationSteps: [
        `Chakraykita (${areaSqm} m²) t’aqakunapi rakiypas (${crop} surcokunata tupuy).`,
        'Yaku yaykunanpi filtro de mallata llave de pasotawan churay.',
        'Manguera matrizta churaspa sapa surcoman cinta de goteota watay.',
        'Llave kicharispa goterokuna allinta sut’usqanta qhaway (manaraq mulchtapas churaspa).',
        '15-20 minutolla pisi-pisimanta qarpay (06:00-08:30 h), manaraq qarpachkaspa yaku hamunanta takyachispa.',
      ],
      trainingGuideTitle: `${crop}paq Goteo Qarpay Yachachikuy (${zone})`,
      trainingGuideIntro: `${zone} llaqtapa pachaman (${weather.current.temp}°C, ${soil} allpa) tupachisqa ñan.`,
      localZoneNotes: `Qusqupi (${zone}) tuta chiri kaptin, tutamanta qarpayqa allpata mana qasachinchu, yaku ch’akiytapas pisiyachin.`,
      technicalSource: 'FAO · INIA · GORE Cusco',
    };
  }

  const recommendedMethod = isGravityOrManual
    ? `Tecnificar a Riego por Goteo localizado para ${crop}`
    : isSprinkler
      ? `Migrar a Goteo bajo acolchado (mulch) para ${crop}`
      : `Goteo por pulsos cortos + sectorización y mulch`;

  return {
    currentMethod: currentSystem,
    recommendedMethod,
    headline: isGravityOrManual
      ? `Pasa de riego por ${currentSystem.toLowerCase()} a Goteo localizado`
      : `Optimiza tu riego por ${currentSystem.toLowerCase()} con pulsos cortos`,
    whyOptimal: isGravityOrManual
      ? `El riego por ${currentSystem.toLowerCase()} pierde hasta la mitad del agua por infiltración y evaporación en suelo ${soil}. El goteo lleva el agua directo a la raíz de tu ${crop} (${areaSqm} m²), protege los frutos de pudrición y multiplica la eficiencia.`
      : `En suelo ${soil} y clima de ${zone} (${weather.current.temp}°C), dividir tu turno en pulsos cortos con acolchado evita percolación profunda y reduce la evaporación directa.`,
    savings: {
      waterLitersPerWeek: waterSavedLiters,
      waterPercentLabel: waterPct,
      timeHoursPerWeek: timeSaved,
      moneySolesPerMonth: moneySaved,
    },
    estimatedInvestment: investment,
    requiredMaterials: isGravityOrManual
      ? [
          'Manguera matriz PE (3/4" o 1")',
          'Cintas de goteo (goteros cada 20 cm para surcos)',
          'Filtro de malla 120 mesh (evita taponamientos)',
          'Llave de paso, conectores iniciales y tapones',
          'Rastrojo seco o plástico mulch para camellones',
        ]
      : [
          'Filtro de malla 120 mesh limpio + manómetro simple',
          'Llaves de paso por sector para dividir turnos',
          'Rastrojo seco o plástico mulch sobre camellones',
        ],
    implementationSteps: isGravityOrManual
      ? [
          `Mide los surcos o camas de tu ${crop} (${areaSqm} m²) y divide en 2 sectores si el caudal comunitario es bajo.`,
          'Instala una llave de paso y un filtro de malla 120 mesh en la entrada principal de agua (desde tu toma o tanque).',
          'Tiende la manguera matriz en la cabecera de las camas y conecta una cinta de goteo por hilera con goteros cada 20 cm.',
          'Purga las puntas abriendo 2 minutos antes de poner los tapones finales y verifica que todos los goteros goteen parejo.',
          'Coloca mulch alrededor del cultivo y riega en pulsos cortos de 15-20 minutos temprano (06:00-08:30 h) solo cuando confirmes disponibilidad en tu turno.',
        ]
      : [
          'Divide tu área en 2 o 3 sectores con llaves de paso para mantener buena presión en cada línea.',
          'Limpia el filtro de malla antes de cada turno comunitario y purga el final de las cintas.',
          'Fracciona el riego en 2 pulsos cortos de 15-20 min en vez de un riego largo para que el suelo absorba sin drenar.',
          'Coloca mulch sobre los camellones para conservar la humedad hasta el siguiente turno.',
        ],
    trainingGuideTitle: `Guía práctica: Riego tecnificado para ${crop} en ${zone}`,
    trainingGuideIntro: `Paso a paso adaptado a tu zona (${zone}), suelo ${soil} y clima actual (${weather.current.temp}°C, ${weather.current.humidity}% humedad).`,
    localZoneNotes: `En ${zone}, regar entre 06:00 y 08:30 h evita la evaporación del mediodía y reduce el riesgo de hongos nocturnos dentro de ${profile.infrastructure || 'la parcela'}.`,
    technicalSource: 'FAO · INIA · MIDAGRI · GORE Cusco',
  };
}

function buildDefaultPestsGuide(
  profile: MypeProfile,
  weather: WeatherData,
  language: Language
): PestGuideItem[] {
  const crop = (profile.cropType || 'Fresa').toLowerCase();
  const isOrganic =
    profile.additionalNotes.toLowerCase().includes('orgánic') ||
    profile.additionalNotes.toLowerCase().includes('organic') ||
    profile.additionalNotes.toLowerCase().includes('neem');
  const humidity = weather.current.humidity;
  const maxTemp = Math.max(...weather.daily7.map((d) => d.tempMax));
  const isStrawberry = crop.includes('fresa') || crop.includes('berry');
  const isPotato = crop.includes('papa');

  if (language === 'qu') {
    return [
      {
        id: 'pest-1',
        name: isStrawberry ? 'Puka arañita (Tetranychus urticae)' : isPotato ? 'Rancha (Phytophthora)' : 'Raphi khuru / Ácaros',
        riskLevel: profile.vulnerabilities.pests || maxTemp >= 22 ? 'Alto' : 'Moderado',
        symptoms: 'Raphikuna q’illuyarin, qhipanpiqa ch’iñi llikakuna rikurin.',
        climateTrigger: `Ruphay ${maxTemp}°C chiri-yaku ${humidity}% ima mirachin.`,
        solutions: [
          {
            id: 'pest-1-s1',
            rank: 1,
            name: 'Jabón potásico + aceite de neem',
            category: 'Natural',
            chemicalOrActiveType: 'Sales potásicas de ácidos grasos + azadiractina (extracto vegetal)',
            whyRecommended: 'Sallqa hampi, ruru qhali kayta waqaychan, allin qallariy.',
            applicationNote: 'Tutamanta (06:00-08:30 h) pisi wayrapi hampiy, etiqueta oficial nisqamanhina (SENASA).',
            technicalSource: 'SENASA · INIA',
          },
          {
            id: 'pest-1-s2',
            rank: 2,
            name: 'Extracto de ajo y ají (biopreparado) + poda sanitaria',
            category: 'Natural',
            chemicalOrActiveType: 'Compuestos azufrados naturales y capsaicina (repelente)',
            whyRecommended: 'Ch’aki raphikunata hurquspa khuru mirayninta sayachin.',
            applicationNote: 'Sapa simana raphikuna ukhunta qhawaspa churay.',
            technicalSource: 'INIA · FAO',
          },
          {
            id: 'pest-1-s3',
            rank: 3,
            name: 'Acaricida selectivo de contacto (solo convencional)',
            category: 'Química',
            chemicalOrActiveType: 'Acaricida específico (ej. abamectina o azufre micronizado)',
            whyRecommended: isOrganic
              ? 'Qamqa sallqa llamk’ayniyuq kanki; ancha sinchi kaptillan técnico nisqawan rimay.'
              : 'Sinchi khuru kaptinqa usqhaylla hark’an.',
            applicationNote: 'Etiqueta oficial nisqallata qatiy (mana musuq dosis ruwaspa) hinaspa pallay p’unchawta yupay (SENASA).',
            technicalSource: 'SENASA',
          },
        ],
      },
      {
        id: 'pest-2',
        name: isStrawberry ? 'Uqi qura / Botrytis (Moho gris)' : isPotato ? 'Gorgojo de los Andes' : 'Qura unquy / Hongos',
        riskLevel: humidity >= 65 ? 'Alto' : 'Moderado',
        symptoms: 'Rurukunapi uqi phuyu rikurin, ismun ima.',
        climateTrigger: `Chiri-yaku ${humidity}% hinaspa ${profile.infrastructure || 'chakra'} ukhupi wayra pisiyaptin.`,
        solutions: [
          {
            id: 'pest-2-s1',
            rank: 1,
            name: 'Wayrachiy + Trichoderma spp. (biocontrolador)',
            category: 'Natural',
            chemicalOrActiveType: 'Hongo benéfico antagonista (Trichoderma harzianum)',
            whyRecommended: 'Uqi unquyta atipan mana ruruta q’illichaspa.',
            applicationNote: '10:00-15:00 h wayrachiy, ismusqa rurukunata ch’uyanchay.',
            technicalSource: 'INIA · SENASA',
          },
          {
            id: 'pest-2-s2',
            rank: 2,
            name: 'Bicarbonato de potasio (preventivo foliar)',
            category: 'Natural',
            chemicalOrActiveType: 'Sal mineral alcalinizante de superficie foliar',
            whyRecommended: 'Raphi hawanpi unquy wiñayninta hark’an.',
            applicationNote: 'Pisi wayrapi churay, etiqueta oficial nisqamanhina.',
            technicalSource: 'FAO · INIA',
          },
          {
            id: 'pest-2-s3',
            rank: 3,
            name: 'Fungicida de acción preventiva/sistémica',
            category: 'Química',
            chemicalOrActiveType: 'Grupo químico preventivo/específico (consultar registro SENASA)',
            whyRecommended: 'Para achka kaptinqa hatun chikita hark’anapaq.',
            applicationNote: 'SENASA kamachisqanmanhina, manaraq pallachkaspa p’unchawkunata yupay.',
            technicalSource: 'SENASA',
          },
        ],
      },
      {
        id: 'pest-3',
        name: isStrawberry ? 'Pulgón hinaspa Trips' : 'Pulgón / Mosca blanca',
        riskLevel: 'Moderado',
        symptoms: 'Llullu raphikuna q’iwikun, t’ikakunapas waqllikun.',
        climateTrigger: `Ruphay ${maxTemp}°C mirachin.`,
        solutions: [
          {
            id: 'pest-3-s1',
            rank: 1,
            name: 'Q’illu, anqas trampakuna + jabón potásico',
            category: 'Natural',
            chemicalOrActiveType: 'Trampa cromática adhesiva + sales potásicas',
            whyRecommended: 'Mana hampiyuqlla hayk’a khuru kasqanta tupuyta atinki.',
            applicationNote: 'Chakrayki muyuriqpi churay.',
            technicalSource: 'SENASA · FAO',
          },
          {
            id: 'pest-3-s2',
            rank: 2,
            name: 'Aceite mineral o vegetal agrícola',
            category: 'Natural',
            chemicalOrActiveType: 'Aceite parafínico o vegetal emulsionable (asfixia física)',
            whyRecommended: 'Khuru qarachanta hark’an mana resistencia ruwaspa.',
            applicationNote: 'Tutamanta ch’iri pachapi churay, ama ruphaypi.',
            technicalSource: 'INIA',
          },
          {
            id: 'pest-3-s3',
            rank: 3,
            name: 'Insecticida sistémico selectivo',
            category: 'Química',
            chemicalOrActiveType: 'Ingrediente activo autorizado por SENASA para el cultivo',
            whyRecommended: 'Plaga hatunyaptinlla hinaspa técnico nisqawan.',
            applicationNote: 'Etiqueta oficial nisqata qatiy (mana musuq dosis).',
            technicalSource: 'SENASA',
          },
        ],
      },
    ];
  }

  return [
    {
      id: 'pest-1',
      name: isStrawberry
        ? 'Arañita roja (Tetranychus urticae)'
        : isPotato
          ? 'Rancha (Phytophthora infestans)'
          : `Ácaros y plagas foliares en ${profile.cropType || 'cultivo'}`,
      riskLevel: profile.vulnerabilities.pests || maxTemp >= 22 ? 'Alto' : 'Moderado',
      symptoms: isStrawberry
        ? 'Punteado amarillento en hojas, telaraña fina en el envés y caída de vigor.'
        : 'Manchas foliares, enrollamiento o pérdida de turgencia en brotes tiernos.',
      climateTrigger: `Máximas de ${maxTemp}°C y humedad de ${humidity}% en ${profile.infrastructure || 'parcela'}.`,
      solutions: [
        {
          id: 'pest-1-s1',
          rank: 1,
          name: 'Jabón potásico + extracto de neem',
          category: 'Natural',
          chemicalOrActiveType: 'Sales potásicas de ácidos grasos + azadiractina (extracto botánico)',
          whyRecommended: isOrganic
            ? 'Compatible 100% con tu manejo orgánico y con tus días de entrega sin dejar residuos tóxicos.'
            : 'Control eficaz de contacto en estados iniciales sin generar resistencia rápida.',
          applicationNote:
            'Aplicar de 06:00 a 08:30 h con viento bajo, cubriendo el envés foliar según etiqueta oficial (SENASA).',
          technicalSource: 'SENASA · INIA',
        },
        {
          id: 'pest-1-s2',
          rank: 2,
          name: 'Poda sanitaria + biopreparado de ajo/ají o azufre mojable',
          category: 'Natural',
          chemicalOrActiveType: 'Compuestos azufrados naturales / azufre elemental',
          whyRecommended:
            'Retira hojas viejas donde se refugian ácaros y reduce presión de plaga en fitotoldos.',
          applicationNote:
            'Evitar aplicar azufre en horas de sol fuerte (>25°C) para prevenir quemado foliar.',
          technicalSource: 'INIA · FAO',
        },
        {
          id: 'pest-1-s3',
          rank: 3,
          name: 'Acaricida específico de síntesis (solo manejo convencional)',
          category: 'Química',
          chemicalOrActiveType: 'Grupo químico específico (ej. abamectina o espiromesifen registrado)',
          whyRecommended: isOrganic
            ? 'Declaraste manejo orgánico: mantener solo como última referencia si un técnico SENASA evalúa pérdida severa.'
            : 'Alternativa de choque si el conteo supera el umbral económico.',
          applicationNote:
            'Seguir estrictamente la etiqueta oficial (nunca improvisar dosis) y respetar el periodo de carencia antes de cosecha.',
          technicalSource: 'SENASA',
        },
      ],
    },
    {
      id: 'pest-2',
      name: isStrawberry
        ? 'Botrytis / Moho gris (Botrytis cinerea)'
        : isPotato
          ? 'Gorgojo de los Andes (Premnotrypes spp.)'
          : `Hongos de humedad en ${profile.cropType || 'cultivo'}`,
      riskLevel: humidity >= 65 ? 'Alto' : 'Moderado',
      symptoms:
        'Pudrición blanda en frutos o flores con pelusa grisácea, especialmente tras condensación nocturna.',
      climateTrigger: `Humedad relativa de ${humidity}% y contraste térmico dentro de ${profile.infrastructure || 'cultivo'}.`,
      solutions: [
        {
          id: 'pest-2-s1',
          rank: 1,
          name: 'Ventilación dirigida + Trichoderma harzianum',
          category: 'Natural',
          chemicalOrActiveType: 'Control biológico antagonista (esporas de Trichoderma spp.)',
          whyRecommended:
            'Coloniza la superficie vegetal desplazando al hongo patógeno sin afectar floración ni entregas.',
          applicationNote:
            'Ventilar de 10:00 a 15:00 h y retirar frutos afectados en bolsas cerradas fuera del fitotoldo.',
          technicalSource: 'INIA · SENASA',
        },
        {
          id: 'pest-2-s2',
          rank: 2,
          name: 'Bicarbonato de potasio + acolchado (mulch)',
          category: 'Natural',
          chemicalOrActiveType: 'Sal mineral alcalinizante + barrera física sobre suelo',
          whyRecommended:
            'Evita contacto directo del fruto con el suelo húmedo y altera el pH superficial que frena esporas.',
          applicationNote:
            'Aplicar preventivo con cielo despejado siguiendo indicaciones del fabricante.',
          technicalSource: 'FAO · INIA',
        },
        {
          id: 'pest-2-s3',
          rank: 3,
          name: 'Fungicida preventivo/sistémico registrado',
          category: 'Química',
          chemicalOrActiveType: 'Ingrediente activo autorizado por SENASA (ej. boscalid / fenhexamid)',
          whyRecommended:
            'Opción de respaldo ante lluvias continuas en sistema convencional.',
          applicationNote:
            'Validar producto autorizado y días de carencia con técnico SENASA; prohibido improvisar dosis.',
          technicalSource: 'SENASA',
        },
      ],
    },
    {
      id: 'pest-3',
      name: isStrawberry
        ? 'Pulgón y Trips (Chaetosiphon / Frankliniella)'
        : 'Pulgones y mosca blanca',
      riskLevel: maxTemp >= 23 ? 'Moderado' : 'Bajo',
      symptoms:
        'Brotes tiernos encrespados, melaza pegajosa y deformación de flores o frutos.',
      climateTrigger: `Temperaturas diurnas de hasta ${maxTemp}°C favorecen ciclos rápidos.`,
      solutions: [
        {
          id: 'pest-3-s1',
          rank: 1,
          name: 'Trampas cromáticas (amarillas y azules) + jabón potásico',
          category: 'Natural',
          chemicalOrActiveType: 'Control etológico adhesivo + sales potásicas de ácidos grasos',
          whyRecommended:
            'Permite capturar adultos voladores y monitorear incidencia antes de aplicar cualquier producto.',
          applicationNote:
            'Colocar a 15-20 cm sobre el dosel del cultivo y revisar 2 veces por semana.',
          technicalSource: 'SENASA · FAO',
        },
        {
          id: 'pest-3-s2',
          rank: 2,
          name: 'Aceite agrícola vegetal o parafínico + Beauveria bassiana',
          category: 'Natural',
          chemicalOrActiveType: 'Hongo entomopatógeno + aceite emulsionable de acción física',
          whyRecommended:
            'Control biológico seguro para polinizadores cuando se aplica al atardecer o muy temprano.',
          applicationNote:
            'Aplicar en baja radiación solar siguiendo ficha técnica oficial.',
          technicalSource: 'INIA · SENASA',
        },
        {
          id: 'pest-3-s3',
          rank: 3,
          name: 'Insecticida selectivo autorizado (uso convencional)',
          category: 'Química',
          chemicalOrActiveType: 'Neonicotinoide o piretroide selectivo registrado en SENASA',
          whyRecommended:
            'Solo para infestación severa en producción convencional, protegiendo abejas fuera de floración.',
          applicationNote:
            'Respetar estrictamente etiqueta oficial (sin inventar dosis) y horario sin polinizadores.',
          technicalSource: 'SENASA',
        },
      ],
    },
  ];
}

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

export const CUSCO_DISTRICTS_BY_PROVINCE: Record<string, string[]> = {
  Cusco: ['Cusco', 'San Jerónimo', 'San Sebastián', 'Santiago', 'Wanchaq', 'Poroy', 'Saylla', 'Ccorca'],
  Acomayo: ['Acomayo', 'Acopia', 'Acos', 'Mosoc Llacta', 'Pomacanchi', 'Rondocan', 'Sangarará'],
  Anta: ['Anta', 'Ancahuasi', 'Cachimayo', 'Chinchaypujio', 'Huarocondo', 'Limatambo', 'Mollepata', 'Pucyura', 'Zurite'],
  Calca: ['Calca', 'Coya', 'Lamay', 'Lares', 'Pisac', 'San Salvador', 'Taray', 'Yanatile'],
  Canas: ['Yanaoca', 'Checca', 'Kunturkanki', 'Langui', 'Layo', 'Pampamarca', 'Quehue', 'Túpac Amaru'],
  Canchis: ['Sicuani', 'Checacupe', 'Combapata', 'Marangani', 'Pitumarca', 'San Pablo', 'San Pedro', 'Tinta'],
  Chumbivilcas: ['Santo Tomás', 'Capacmarca', 'Chamaca', 'Colquemarca', 'Livitaca', 'Llusco', 'Quiñota', 'Velille'],
  Espinar: ['Espinar', 'Alto Pichigua', 'Condoroma', 'Coporaque', 'Ocoruro', 'Pallpata', 'Pichigua', 'Suyckutambo'],
  'La Convención': ['Santa Ana (Quillabamba)', 'Echarate', 'Huayopata', 'Maranura', 'Ocobamba', 'Quellouno', 'Kimbiri', 'Pichari', 'Santa Teresa', 'Vilcabamba'],
  Paruro: ['Paruro', 'Accha', 'Ccapi', 'Colcha', 'Huanoquite', 'Omacha', 'Paccaritambo', 'Pillpinto', 'Yaurisque'],
  Paucartambo: ['Paucartambo', 'Caicay', 'Challabamba', 'Colquepata', 'Huancarani', 'Kosñipata'],
  Quispicanchi: ['Urcos', 'Andahuaylillas', 'Camanti', 'Ccarhuayo', 'Ccatca', 'Cusipata', 'Huaro', 'Lucre', 'Marcapata', 'Ocongate', 'Oropesa', 'Quiquijana'],
  Urubamba: ['Urubamba', 'Chinchero', 'Huayllabamba', 'Machupicchu', 'Maras', 'Ollantaytambo', 'Yucay'],
};

export const SECTOR_OPTIONS = [
  'Agropecuario',
  'Agroindustria y alimentos',
  'Gastronomía / Restaurante',
  'Turismo y hospedaje',
  'Textil y artesanía',
  'Transporte y logística',
  'Comercio / Bodega',
  'Servicios generales',
] as const;

export function isAgriSector(sector: string): boolean {
  const s = (sector || '').toLowerCase();
  return (
    s.includes('agro') ||
    s.includes('agríc') ||
    s.includes('agric') ||
    s.includes('ganad') ||
    s.includes('café') ||
    s.includes('cafe') ||
    s.includes('cultiv') ||
    s.includes('granja') ||
    s.includes('campo')
  );
}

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

export const SECTOR_DEMO_PROFILES: Record<string, MypeProfile> = {
  Agropecuario: DEFAULT_PROFILE,
  'Gastronomía / Restaurante': {
    ...EMPTY_PROFILE,
    companyName: 'Picantería El Valle Cusco',
    sector: 'Gastronomía / Restaurante',
    province: 'Cusco',
    district: 'San Sebastián',
    community: 'Larapa',
    activityType: 'Restaurante de comida típica cusqueña y delivery',
    workers: '6',
    phone: '+51 984 111 222',
    cropType: 'Almuerzos típicos, chicharrón y sopas calientes',
    soilType: 'No aplica',
    cultivatedArea: '95 m² · 14 mesas',
    cultivatedAreaValue: '95',
    cultivatedAreaUnit: 'm²',
    typicalProduction: '75 platos por día',
    currentProductionRange: '60-80 platos/día',
    season: 'Todo el año · pico viernes a domingo',
    infrastructure: 'Cocina comercial, cámara fría y salón',
    waterSource: 'Red pública SEDACUSCO',
    irrigationSystem: 'Cocina, lavado de menaje y baños',
    waterAvailability: 'Cortes programados por zonas',
    waterSchedule: 'Continuo con bajas de presión en la tarde',
    storage: 'Tanque Rotoplas 1 100 L',
    sensors: 'Medidor de caudal estándar',
    vulnerabilities: {
      drought: true,
      frost: false,
      hail: false,
      highTemp: false,
      pests: false,
      costIncrease: true,
      supplyIssues: true,
    },
    additionalNotes:
      'Atendemos almuerzos de 11:30 a 16:00 h. Compramos verduras y papa en el mercado de San Jerónimo cada martes y sábado. Si se corta el agua se frena el lavado de cocina.',
  },
  'Turismo y hospedaje': {
    ...EMPTY_PROFILE,
    companyName: 'Hospedaje & Tours Inti Valle',
    sector: 'Turismo y hospedaje',
    province: 'Urubamba',
    district: 'Ollantaytambo',
    community: 'Centro Histórico',
    activityType: 'Alojamiento boutique y salidas guiadas al Valle Sagrado',
    workers: '5',
    phone: '+51 984 333 444',
    cropType: '10 habitaciones + tours diarios',
    soilType: 'No aplica',
    cultivatedArea: '240 m² · 10 habitaciones',
    cultivatedAreaValue: '240',
    cultivatedAreaUnit: 'm²',
    typicalProduction: '70 % ocupación semanal',
    currentProductionRange: '55-75 % ocupación',
    season: 'Abril a noviembre (temporada seca)',
    infrastructure: 'Habitaciones con terma solar, lavandería y recepción',
    waterSource: 'Red municipal / junta local',
    irrigationSystem: 'Duchas, lavandería y limpieza',
    waterAvailability: 'Presión baja en horas pico (06:00-09:00 h)',
    waterSchedule: 'Todo el día · baja presión mañana',
    storage: 'Tanque elevado 2 500 L',
    sensors: 'Sin medidor inteligente',
    vulnerabilities: {
      drought: true,
      frost: true,
      hail: true,
      highTemp: false,
      pests: false,
      costIncrease: true,
      supplyIssues: false,
    },
    additionalNotes:
      'Los huéspedes salen a tours a las 06:30 h y regresan a las 18:00 h. En noches frías necesitamos asegurar agua caliente y rutas seguras ante lluvias.',
  },
  'Textil y artesanía': {
    ...EMPTY_PROFILE,
    companyName: 'Taller Textil Andino Qosqo',
    sector: 'Textil y artesanía',
    province: 'Calca',
    district: 'Pisac',
    community: 'Barrio Textil',
    activityType: 'Teñido natural, tejido en telar y venta de prendas de alpaca',
    workers: '4',
    phone: '+51 984 555 666',
    cropType: 'Chompas, chales y ponchos de alpaca',
    soilType: 'No aplica',
    cultivatedArea: '70 m² · 4 telares',
    cultivatedAreaValue: '70',
    cultivatedAreaUnit: 'm²',
    typicalProduction: '45 prendas por semana',
    currentProductionRange: '35-50 prendas/sem',
    season: 'Todo el año',
    infrastructure: 'Área de teñido, secadero techado y tienda',
    waterSource: 'Red comunitaria / municipal',
    irrigationSystem: 'Teñido con tintes naturales y lavado de fibra',
    waterAvailability: 'Intermitente en época seca',
    waterSchedule: 'Lunes, miércoles y viernes',
    storage: 'Cilindros de 600 L',
    sensors: 'Sin medidor',
    vulnerabilities: {
      drought: true,
      frost: false,
      hail: true,
      highTemp: false,
      pests: false,
      costIncrease: true,
      supplyIssues: true,
    },
    additionalNotes:
      'Teñimos con cochinilla y plantas locales los lunes y miércoles. Si llueve o hay mucha humedad las prendas demoran en secar y atrasa entregas a ferias.',
  },
  'Transporte y logística': {
    ...EMPTY_PROFILE,
    companyName: 'Transportes Sur Andino',
    sector: 'Transporte y logística',
    province: 'Cusco',
    district: 'Wanchaq',
    community: 'Zona Industrial',
    activityType: 'Transporte turístico y carga ligera Cusco - Valle Sagrado',
    workers: '7',
    phone: '+51 984 777 888',
    cropType: 'Traslado diario de pasajeros y carga',
    soilType: 'No aplica',
    cultivatedArea: '4 unidades (vans y camión ligero)',
    cultivatedAreaValue: '4',
    cultivatedAreaUnit: 'm²',
    typicalProduction: '18 viajes por semana',
    currentProductionRange: '14-20 viajes/sem',
    season: 'Todo el año',
    infrastructure: 'Cochera, zona de lavado y despacho',
    waterSource: 'Red pública',
    irrigationSystem: 'Lavado de unidades y limpieza de cochera',
    waterAvailability: 'Restricción horaria nocturna',
    waterSchedule: 'Diario · mañana',
    storage: 'Tanque 1 000 L',
    sensors: 'Sin medidor',
    vulnerabilities: {
      drought: false,
      frost: true,
      hail: true,
      highTemp: false,
      pests: false,
      costIncrease: true,
      supplyIssues: true,
    },
    additionalNotes:
      'Salidas desde las 05:30 h hacia Ollantaytambo y Pisac. Lluvias intensas o neblina en ruta generan retrasos y mayor desgaste de frenos/llantas.',
  },
  'Comercio / Bodega': {
    ...EMPTY_PROFILE,
    companyName: 'Bodega & Minimarket San Blas',
    sector: 'Comercio / Bodega',
    province: 'Cusco',
    district: 'Cusco',
    community: 'San Blas',
    activityType: 'Venta de abarrotes, frutas, bebidas y productos locales',
    workers: '3',
    phone: '+51 984 999 000',
    cropType: 'Abarrotes, perecibles y bebidas',
    soilType: 'No aplica',
    cultivatedArea: '45 m² · local comercial',
    cultivatedAreaValue: '45',
    cultivatedAreaUnit: 'm²',
    typicalProduction: '90 ventas por día',
    currentProductionRange: '80-100 ventas/día',
    season: 'Todo el año',
    infrastructure: '2 congeladoras, exhibidores y almacén seco',
    waterSource: 'Red pública SEDACUSCO',
    irrigationSystem: 'Limpieza de local y servicios higiénicos',
    waterAvailability: 'Cortes eventuales en zona alta',
    waterSchedule: 'Continuo',
    storage: 'Bidones de respaldo (200 L)',
    sensors: 'Sin medidor',
    vulnerabilities: {
      drought: true,
      frost: false,
      hail: false,
      highTemp: true,
      pests: false,
      costIncrease: true,
      supplyIssues: true,
    },
    additionalNotes:
      'Recibimos mercadería fresca lunes y jueves. Si hace calor en el local se malogran frutas y lácteos rápido; en lluvias bajan las visitas a pie.',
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
  const areaSqm = parseAreaToSquareMeters(profile);
  const infra = profile.infrastructure || 'parcela';
  const schedule = profile.waterSchedule || 'próximo turno';
  const hasNoStorage = profile.storage.toLowerCase().includes('sin reservorio');
  const maxTemp7 = Math.max(...weather.daily7.map((d) => d.tempMax));
  const minTemp7 = Math.min(...weather.daily7.map((d) => d.tempMin));
  const totalRainNext3 = weather.daily7
    .slice(0, 3)
    .reduce((acc, d) => acc + d.precipMm, 0);

  const pulseWaterSaved = Math.max(80, Math.round(areaSqm * (totalRainNext3 >= 3 ? 0.55 : 0.35)));
  const mulchWaterSaved = Math.max(60, Math.round(areaSqm * 0.25));
  const isAgri = isAgriSector(profile.sector);
  const pestsGuide = isAgri ? buildDefaultPestsGuide(profile, weather, language) : [];
  const irrigationPlan = buildDefaultIrrigationPlan(profile, weather, language);

  if (!isAgri) {
    const sectorName = profile.sector || 'Comercio / Servicios';
    const offer = profile.cropType || profile.activityType || 'tu actividad';
    const waterUse = profile.irrigationSystem || 'operación diaria';
    const notesSnippet = profile.additionalNotes
      ? profile.additionalNotes.slice(0, 100)
      : 'operación diaria con clientes y proveedores';
    const savedBizLiters = Math.max(120, Math.round(areaSqm * 1.2));

    return {
      generatedAt: new Date().toISOString(),
      source: 'local',
      heroAlert: {
        riskLevel: totalRainNext3 >= 4 || minTemp7 <= 3 ? 'Alto' : 'Moderado',
        category: sectorName.toUpperCase(),
        title: `Plan preventivo para ${company} (${weather.locationLabel})`,
        description: `Se esperan máx. ${maxTemp7}°C, mín. ${minTemp7}°C y ${totalRainNext3.toFixed(
          1
        )} mm de lluvia en 72 h. Protege tu continuidad operativa en ${offer} asegurando agua (${profile.storage}) y entregas.`,
        nextTurnLabel: schedule,
      },
      risks: [
        {
          id: 'water-cut',
          title: 'Continuidad de agua',
          level: hasNoStorage ? 'Alto' : 'Moderado',
          summary: `Uso principal en ${waterUse} con ${profile.storage.toLowerCase()} (${profile.waterSource}).`,
          recommendedAction:
            'Mantén reserva mínima para 24 h de operación y optimiza grifos/lavado.',
          variables: `Fuente ${profile.waterSource}, almacenamiento ${profile.storage}.`,
          impact: `Un corte imprevisto detiene ${offer} y afecta atención al cliente.`,
          uncertainty: 'Programación exacta de cortes de red local.',
        },
        {
          id: 'rain-access',
          title: 'Lluvias y accesos',
          level: totalRainNext3 >= 4 ? 'Alto' : 'Moderado',
          summary: `Se proyectan ${totalRainNext3.toFixed(1)} mm de lluvia en las próximas 72 h.`,
          recommendedAction:
            'Adelanta recepción de insumos/compras antes de tardes lluviosas y protege accesos.',
          variables: `Precipitación acumulada 72 h (${totalRainNext3.toFixed(1)} mm) y viento ${weather.current.windSpeed} km/h.`,
          impact: 'Demoras en entregas, menor flujo de clientes o humedad en almacén.',
          uncertainty: 'Intensidad horaria de lluvias en rutas de acceso.',
        },
        {
          id: 'cold-comfort',
          title: 'Frío y confort térmico',
          level: minTemp7 <= 3 ? 'Alto' : 'Moderado',
          summary: `Mínimas nocturnas de ${minTemp7}°C proyectadas en ${weather.locationLabel}.`,
          recommendedAction:
            'Asegura aislamiento de tuberías, agua caliente o stock de productos de temporada fría.',
          variables: `Mínima exterior de ${minTemp7}°C.`,
          impact: 'Mayor consumo energético o incomodidad para clientes/personal.',
          uncertainty: 'Sensación térmica en el local u horario de salida.',
        },
        {
          id: 'high-temp',
          title: 'Calor y conservación',
          level: maxTemp7 >= 23 ? 'Moderado' : 'Bajo',
          summary: `Máximas de hasta ${maxTemp7}°C pueden afectar cadena de frío o secado.`,
          recommendedAction:
            'Revisa sellado de refrigeración y ventilación del almacén al mediodía.',
          variables: `Máxima de ${maxTemp7}°C y humedad ${weather.current.humidity}%.`,
          impact: 'Merma de perecibles o sobrecarga de equipos de frío.',
          uncertainty: 'Temperatura interna del área de almacén.',
        },
        {
          id: 'supply',
          title: 'Abastecimiento y costos',
          level: profile.vulnerabilities.supplyIssues ? 'Moderado' : 'Bajo',
          summary: 'Posibles variaciones en precios o llegada de insumos clave desde proveedores.',
          recommendedAction:
            'Confirma pedidos con 24 h de anticipación y ten un proveedor alterno.',
          variables: `Actividad: ${offer} y vulnerabilidad declarada.`,
          impact: 'Quiebre de stock o alza de costos unitarios.',
          uncertainty: 'Disponibilidad en mercados mayoristas.',
        },
        {
          id: 'infra',
          title: 'Infraestructura y equipos',
          level: 'Bajo',
          summary: `Operación sobre ${profile.infrastructure || 'local comercial'}.`,
          recommendedAction:
            'Revisa canaletas, conexiones eléctricas y reservorios antes de lluvias.',
          variables: `Infraestructura: ${profile.infrastructure || 'local'}.`,
          impact: 'Filtraciones o paradas de equipos.',
          uncertainty: 'Estado actual de techos y desagües.',
        },
      ],
      actions: [
        {
          id: 'act-1',
          priority: 'Alta',
          title: `Asegurar continuidad operativa y reserva de agua en ${company}`,
          description: `Para ${offer} (${waterUse}), mantén lleno tu almacenamiento (${profile.storage}) e instala aireadores de bajo flujo o válvulas de cierre rápido para reducir desperdicio.`,
          whyPriority: `Con ${profile.waterAvailability || 'posibles cortes'}, asegurar 24 h de agua evita detener la atención al público.`,
          when: 'Esta semana',
          resources: 'Aireadores económicos, checklist de llaves y reserva limpia',
          cost: 'S/ 30 - S/ 90',
          feasibility: 'Alta · rápida implementación',
          technicalSource: 'SUNASS · PRODUCE · GORE Cusco',
          estimatedWaterSavedLiters: savedBizLiters,
          impactSummary: `Ahorra aprox. ${savedBizLiters} L/semana y reduce el recibo mensual.`,
          howToApplySteps: [
            `Mide cuánta agua consume ${waterUse} en un día pico y verifica el llenado de ${profile.storage}.`,
            'Coloca reductores/aireadores en caños de lavado y repara cualquier goteo.',
            'Define un protocolo de lavado por tandas para no dejar caños abiertos.',
          ],
        },
        {
          id: 'act-2',
          priority: 'Alta',
          title: `Sincronizar compras, entregas y horarios con el pronóstico (${totalRainNext3.toFixed(1)} mm)`,
          description: `Considerando tus funciones ("${notesSnippet}"), programa traslados y abastecimiento en las mañanas despejadas y protege mercadería/equipos ante lluvias de tarde y mínimas de ${minTemp7}°C.`,
          whyPriority: `Evita retrasos logísticos, mermas por humedad/calor y protege la puntualidad con tus clientes.`,
          when: 'Diario · planificación semanal',
          resources: 'Checklist de proveedores y empaque impermeable',
          cost: 'S/ 0',
          feasibility: 'Alta',
          technicalSource: 'SENAMHI · MINCETUR · INDECI',
          estimatedWaterSavedLiters: 0,
          impactSummary: 'Evita retrasos, mermas y pérdidas operativas por clima.',
          howToApplySteps: [
            'Revisa el pronóstico de 7 días cada domingo antes de confirmar pedidos o viajes.',
            'Adelanta carga, compras o secado entre 07:00 y 12:00 h cuando hay menos probabilidad de lluvia.',
            'Acondiciona una zona seca/ventilada para insumos o productos terminados.',
          ],
        },
        {
          id: 'act-3',
          priority: 'Media',
          title: `Control de energía, cadena de frío y confort para ${sectorName}`,
          description: `Ajusta refrigeración/ventilación ante máximas de ${maxTemp7}°C y protege tuberías o ambientes de atención frente a noches de ${minTemp7}°C.`,
          whyPriority: `Reduce el gasto eléctrico y mejora la experiencia del cliente o la conservación de tus insumos.`,
          when: 'Revisión semanal',
          resources: 'Limpieza de sellos/filtros y termómetro de ambiente',
          cost: 'S/ 0 - S/ 40',
          feasibility: 'Alta',
          technicalSource: 'PRODUCE · GORE Cusco',
          estimatedWaterSavedLiters: 0,
          impactSummary: 'Menor consumo eléctrico y cero merma de insumos.',
          howToApplySteps: [
            'Limpia los jebes y rejillas de tus congeladoras/equipos térmicos.',
            'Abre ventilación natural entre 10:00 y 15:00 h y cierra antes del frío nocturno.',
            'Registra temperaturas críticas si manejas alimentos o insumos sensibles.',
          ],
        },
      ],
      whatsappPreview: `Hola, ${company} (${sectorName}). Clima Cusco: máx ${maxTemp7}°C, mín ${minTemp7}°C y ${totalRainNext3.toFixed(
        1
      )} mm en 72 h. Mantén tu reserva de agua (${profile.storage}) y programa entregas/compras temprano.`,
      simulatorAdvice: {
        base: `Con 100% de suministro en ${company}, implementa lavado por tandas y aireadores para bajar consumo sin afectar a tus clientes.`,
        minus20: `Ante -20% de agua, prioriza agua potable para producción/atención directa y reutiliza agua de enjuague para limpieza de pisos.`,
        minus40: `Ante -40% de corte, activa tu reserva (${profile.storage}), usa descartables biodegradables si aplica y coordina cisterna de respaldo.`,
      },
      trainingHighlights: [
        {
          id: 'tr-1',
          title: `Ahorro de agua y costos en ${sectorName}`,
          format: 'Microcurso · 10 min',
          duration: '10 min',
          reason: `Adaptado a ${offer}`,
          priorityLabel: 'Prioridad para tu negocio',
        },
        {
          id: 'tr-2',
          title: 'Plan de continuidad ante lluvias y cortes en Cusco',
          format: 'Guía descargable',
          duration: '8 min',
          reason: 'Protege entregas y atención al cliente',
          priorityLabel: 'Continuidad operativa',
        },
        {
          id: 'tr-3',
          title: 'Control de mermas y cadena de frío/almacén',
          format: 'Video · 6 min',
          duration: '6 min',
          reason: `Ante máximas de ${maxTemp7}°C`,
          priorityLabel: 'Eficiencia MYPE',
        },
      ],
      pestsGuide: [],
      irrigationPlan: {
        currentMethod: waterUse,
        recommendedMethod: `Sistema de ahorro hídrico operativo (${sectorName})`,
        headline: `Reduce hasta 35% el consumo de agua en ${company}`,
        whyOptimal: `Con grifos de cierre automático/aireadores, lavado por tandas y reserva segura (${profile.storage}), mantienes operando ${offer} incluso en días de corte.`,
        savings: {
          waterLitersPerWeek: savedBizLiters,
          waterPercentLabel: '~30 - 35 %',
          timeHoursPerWeek: '2 - 3 h/sem',
          moneySolesPerMonth: 'S/ 65 - S/ 140/mes',
        },
        estimatedInvestment: 'S/ 45 - S/ 160 (aireadores y válvulas)',
        requiredMaterials: [
          'Aireadores / reductores de caudal para caños',
          'Válvulas de cierre rápido o pedal (si aplica)',
          'Baldes medidores para lavado por tandas',
          'Tapa y limpieza periódica de tanque de reserva',
        ],
        implementationSteps: [
          `Identifica los 2 puntos de mayor consumo en ${waterUse}.`,
          'Instala aireadores económicos en los grifos principales (toma 10 minutos).',
          'Reemplaza el lavado bajo chorro continuo por tandas en recipientes medidos.',
          'Verifica cada viernes el nivel de tu reserva de agua y limpia el filtro de entrada.',
        ],
        trainingGuideTitle: `Guía operativa de ahorro de agua para ${sectorName}`,
        trainingGuideIntro: `Pasos prácticos para ${company} en ${weather.locationLabel} (${offer}).`,
        localZoneNotes: `En ${weather.locationLabel}, los cortes de red suelen coincidir con tardes secas o trabajos de mantenimiento; tener reserva limpia garantiza atención continua.`,
        technicalSource: 'SUNASS · PRODUCE · GORE Cusco',
      },
    };
  }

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
          estimatedWaterSavedLiters: pulseWaterSaved,
          impactSummary: `${pulseWaterSaved} L yakuta waqaychanki pisi-pisimanta qarpaspa.`,
          howToApplySteps: [
            `Yaku huñunakuywan (${profile.waterSource}) rimanakuy hayk’a yaku chayamunanta yachanaykipaq.`,
            'Filtro de mallata pichay hinaspa goterokunata qhaway.',
            '15-20 minutolla pisi-pisimanta qarpay, allpa 10 cm ukhuta llamispa.',
          ],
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
          estimatedWaterSavedLiters: mulchWaterSaved,
          impactSummary: `${mulchWaterSaved} L yakuta waqaychanki allpa ama ch’akinanpaq.`,
          howToApplySteps: [
            `10:00 pachapi ${infra} punkukunata kichay wayrananpaq.`,
            `${crop} sikinkunaman ch’aki ichhuta (mulch) mast’ay.`,
            '16:30 pachapi wisq’ay tuta qasamanta hark’anapaq.',
          ],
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
          estimatedWaterSavedLiters: 0,
          impactSummary: `${crop} puquyniykita waqaychan khuru-kurukunamanta.`,
          howToApplySteps: [
            'Tutamanta (06:00-08:30 h) pisi wayrapi raphikuna ukhunta qhaway.',
            'Etiqueta oficial nisqallata qatiy (mana musuq dosis ruwaspa).',
            'Manaraq pallachkaspa p’unchawkunata yupay.',
          ],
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
      pestsGuide,
      irrigationPlan,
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
        estimatedWaterSavedLiters: pulseWaterSaved,
        impactSummary: `Ahorra aprox. ${pulseWaterSaved} L/semana evitando percolación en suelo ${soil}.`,
        howToApplySteps: [
          `Confirma un día antes con tu asociación (${profile.waterSource || 'junta'}) el horario y caudal real del turno.`,
          'Limpia el filtro o malla de entrada y revisa que no haya mangueras o goteros tapados.',
          `Solo con agua confirmada, riega en 2 pulsos cortos (15-20 min) en suelo ${soil} y verifica humedad a 10 cm al tacto.`,
        ],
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
        estimatedWaterSavedLiters: mulchWaterSaved,
        impactSummary: `Conserva aprox. ${mulchWaterSaved} L/semana reduciendo evaporación directa.`,
        howToApplySteps: [
          `Abre las cortinas laterales de ${infra} a las 10:00 h cuando suba el calor y ciérralas a las 16:30 h.`,
          `Cubre la base de las hileras de ${crop} con 3-5 cm de paja seca o plástico mulch sin tapar el cuello de la planta.`,
          'Comprueba que el suelo bajo el mulch se mantenga fresco entre turnos.',
        ],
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
        estimatedWaterSavedLiters: 0,
        impactSummary: `Protege la calidad comercializable de ${crop} evitando pérdidas por plagas.`,
        howToApplySteps: [
          `Revisa el envés de 10 hojas al azar en ${crop} antes de aplicar cualquier insumo.`,
          'Aplica únicamente entre 06:00 y 08:30 h con viento < 12 km/h y sin lluvia en las siguientes 6 horas.',
          'Sigue estrictamente la etiqueta oficial del producto (sin improvisar dosis) y respeta los días de carencia antes de cosecha.',
        ],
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
    pestsGuide,
    irrigationPlan,
  };
}
