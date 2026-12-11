import type { ActionStatus, Language, RiskLevel } from '../types';

export const TRANSLATIONS = {
  es: {
    // Header & Nav
    login: 'Iniciar sesión',
    backHome: 'Volver al inicio',
    analyzing: 'Analizando...',
    aiGemini: 'IA Gemini',
    demoLocal: 'Demo local',
    updatingStrip: 'Actualizando clima de Cusco y personalizando recomendaciones...',
    backToClimate: 'Volver a Clima',
    backToMore: 'Volver a Más',
    navHome: 'Inicio',
    navClimate: 'Clima',
    navPlan: 'Plan',
    navMore: 'Más',
    chooseLanguage: 'Idioma',

    // Landing
    landingTag: 'RESILIENCIA CLIMÁTICA PARA MYPE · CUSCO',
    landingTitle: 'Anticípate al clima. Protege tu producción.',
    landingSub:
      'Transformamos información climática real en decisiones personalizadas según tu cultivo, área, tipo de suelo y acceso al agua.',
    landingCta: 'Registrar mi empresa',
    landingSectionTitle: 'Decide qué hacer antes del próximo turno',
    landingStep1Title: 'Registra tu actividad',
    landingStep1Sub: 'Indica qué produces, tu área, tipo de suelo y cómo accedes al agua.',
    landingStep2Title: 'Cruza clima real con IA',
    landingStep2Sub: 'Evaluamos el pronóstico de Cusco frente a tus vulnerabilidades y manejo.',
    landingStep3Title: 'Ejecuta tu plan de acción',
    landingStep3Sub: 'Sigue acciones concretas, simula déficits hídricos y recibe alertas por WhatsApp.',

    // Register
    stepOf5: 'Paso {step} de 5',
    loadDemo: 'Cargar demo',
    clearForm: 'Limpiar',
    stepCompany: 'Empresa',
    stepCrop: 'Cultivo',
    stepWater: 'Agua',
    stepRisks: 'Riesgos',
    stepExtra: 'Extra',
    regStep1Title: 'Tu empresa',
    regStep1Sub: 'Ubicamos tu parcela en Cusco para traer el pronóstico real.',
    regStep2Title: 'Tu producción',
    regStep2Sub: 'La IA personaliza el plan según tu cultivo, área y tipo de suelo.',
    regStep3Title: 'Cómo accedes al agua',
    regStep3Sub: 'Ajustamos tus alertas al turno y capacidad de almacenamiento.',
    regStep4Title: 'Tus vulnerabilidades',
    regStep4Sub: 'Marca lo que ya afecta o preocupa en tu parcela.',
    regStep5Title: 'Información adicional',
    regStep5Sub:
      'Cuéntanos sobre fumigaciones, insecticidas, abonos o entregas a clientes. La IA cruzará todo esto con el clima real.',
    regBack: 'Atrás',
    regContinue: 'Continuar',
    regSave: 'Guardar y generar mi plan',

    // Home
    hello: 'Hola',
    edit: 'Editar',
    soilPrefix: 'Suelo',
    areaPrefix: 'Área',
    customHandlingActive: '• Manejo personalizado activo',
    riskPrefix: 'Riesgo',
    openMyPlan: 'Abrir mi plan',
    viewTrafficLight: 'Ver semáforo',
    keyActionsTitle: 'Acciones clave para hoy',
    completedOfPlan: '{done} de {total} completadas en tu plan',
    viewAll: 'Ver todas',
    weatherIn: 'Tiempo en',
    liveOpenMeteo: '• En vivo Open-Meteo',
    reference: '• Referencia',
    humidity: 'humedad',
    wind: 'Viento',
    nextTurn: 'Próximo turno',
    forecast7Days: 'Pronóstico para 7 días',
    viewDetail: 'Ver detalle',
    noRain: 'Sin lluvia',

    // Climate
    climateTitle: 'Inteligencia climática',
    updatedLabel: 'Actualizado',
    reviewRisksBtn: 'Revisar semáforo de riesgos',
    tempLabel: 'Temperatura',
    humidityLabel: 'Humedad relativa',
    outsideAir: 'Aire exterior',
    precipLabel: 'Precipitación',
    currentRecord: 'Registro actual',
    windLabel: 'Viento',
    direction: 'Dirección',
    next24h: 'Próximas 24 horas',
    estimatedTemp: 'Temperatura exterior estimada · °C',
    every3h: 'Cada 3 h',
    advisoriesTitle: 'Avisos y perspectivas',
    tapInfoHint: 'Toca ⓘ en cualquier tarjeta para saber qué significa',
    whatItMeans: '¿Qué significa para tu cultivo?',
    helpTemp:
      'Indica qué tan caliente o frío está el aire afuera. Si sube de 22 °C, abre la ventilación de tus fitotoldos; si baja cerca de 2 °C en la noche, protege los brotes del frío.',
    helpHumidity:
      'Es la cantidad de agua que hay en el aire. Si está alta (más de 70 %), pueden aparecer hongos como botrytis; si está muy baja, la planta pierde agua más rápido.',
    helpPrecip:
      'Mide cuánta lluvia está cayendo (1 mm equivale a 1 litro de agua por cada metro cuadrado). Si llueve fuerte, puedes reducir el riego; si marca 0 mm, depende de tu turno.',
    helpWind:
      'Muestra qué tan fuerte sopla el aire. Si supera 12 km/h, evita fumigar o aplicar foliares porque el viento se lleva el producto y no llega bien a la planta.',

    // Risks
    risksTitle: 'Semáforo de riesgos',
    riskHigh: 'Riesgo alto',
    riskModerate: 'Moderado',
    riskLow: 'Bajo',
    recommendedAction: 'Acción recomendada',
    openAdaptPlan: 'Abrir plan de adaptación',
    variablesConsidered: 'Variables consideradas',
    possibleImpact: 'Posible impacto',
    uncertainty: 'Incertidumbre',

    // Plan
    planTitle: 'Plan de adaptación',
    regenerate: 'Regenerar',
    generating: 'Generando...',
    planProgress: 'Avance del plan',
    completedCount: '{done} de {total} completadas',
    allFilter: 'Todas',
    priorityLabel: 'Prioridad',
    whyPriority: 'Por qué es prioritario',
    executionStatus: 'Estado de ejecución',
    showTechSheet: 'Ver ficha técnica',
    hideTechSheet: 'Ocultar ficha técnica',
    resources: 'Recursos',
    cost: 'Costo',
    feasibility: 'Factibilidad',
    technicalSource: 'Fuente técnica',
    noActionsInStatus: 'No hay acciones en estado "{filter}".',

    // More
    moreTitle: 'Más',
    moreSub: 'Accesos adicionales de tu espacio MYPE',
    menuProfile: 'Perfil',
    menuPests: 'Plagas y soluciones',
    menuProduction: 'Mi producción',
    menuSimulator: 'Simulador hídrico',
    menuBusiness: 'Gestión empresarial',
    menuTraining: 'Capacitaciones',
    menuMarket: 'Inteligencia de mercado',
    menuWhatsapp: 'Configuración y WhatsApp',
    editProfileBtn: 'Editar perfil de mi empresa, cultivo o suelo',

    // Simulator
    simTitle: 'Simulador hídrico',
    simBannerTitle: 'Escenario ilustrativo',
    simBannerSub: 'Estimación base según tu área ({area}) y turno ({schedule}). Ajusta la demanda semanal:',
    weeklyDemand: 'Demanda semanal (L)',
    hypotheticalCut: 'Reducción hipotética del suministro',
    base: 'Base',
    baseScenario: 'Escenario base',
    cut20Scenario: 'Con una reducción del 20 %',
    cut40Scenario: 'Con una reducción del 40 %',
    refDemand: 'Demanda referencial: {demand} L por semana',
    available: 'Disponible',
    deficit: 'Déficit',
    coverage: 'Cobertura',
    cut20Label: 'Reducción del 20 %',
    cut40Label: 'Reducción del 40 %',
    adaptAlternative: 'Alternativa de adaptación',

    // Production
    prodTitle: 'Mi producción',
    prodCurrent: 'Actual',
    prodCurrentSub: 'Por semana · reportado',
    prodTypical: 'Habitual',
    prodTypicalSub: 'Referencia semanal',
    prodArea: 'Área de cultivo',
    prodSoil: 'Tipo de suelo',
    prodCompared: 'Producción semanal comparada',
    prodLow: 'Actual · extremo bajo',
    prodHigh: 'Actual · extremo alto',
    prodNote: 'La variación observada puede responder a estrés hídrico, contraste térmico o incidencia de plagas en tu {crop}.',

    // Business
    bizTitle: 'Gestión empresarial',
    bizSub: 'Resumen mensual editable para tu MYPE',
    editAmounts: 'Editar montos',
    doneEditing: 'Listo',
    income: 'Ingresos',
    incomeSub: 'Ventas del mes',
    costs: 'Costos y gastos',
    costsSub: 'Producción + operación',
    result: 'Resultado',
    resultSub: 'Ingresos menos costos',
    pnl: 'Pérdidas y ganancias',
    salesIncome: 'Ingresos por ventas',
    prodCosts: 'Costos de producción',
    includesInputs: 'Incluye insumos',
    opExpenses: 'Gastos operativos',

    // Training
    trainTitle: 'Capacitaciones',
    trainSub: 'Recomendadas para {crop} y suelo {soil}',
    completed: 'Completado',
    pending: 'Pendiente',

    // Market
    mktTitle: 'Inteligencia de mercado',
    mktSub: 'Precios referenciales locales en Cusco',
    product: 'Producto',
    market: 'Mercado',
    period: 'Periodo',
    availableRef: 'Referencia disponible',
    dataCoverage: 'Cobertura de los datos',
    dataUpdate: 'Actualización',
    weeklyCuscoRef: 'Referencia semanal Cusco',

    // WhatsApp
    waTitle: 'WhatsApp',
    waSub: 'Notificaciones para {company} · {phone}',
    waPreviewTitle: 'Vista previa del mensaje',
    waPreviewSub: 'Personalizado con clima real, cultivo, área y suelo',
    copy: 'Copiar',
    copied: 'Copiado',
    waPrefsTitle: 'Preferencias de avisos',
    waPrefsSub: 'Elige qué alertas recibir y con qué frecuencia',
    waChosenAlerts: 'Alertas elegidas',
    waFrequency: 'Frecuencia',

    // Profile
    profileTitle: 'Perfil de la empresa',
    profileSub: 'Información registrada y sincronizada con la IA',
    editAllProfile: 'Editar toda la información',
    secCompany: 'Empresa y ubicación',
    secProduction: 'Producción y suelo',
    secWater: 'Acceso al agua',
    secVulnerabilities: 'Vulnerabilidades reportadas',
    secAdditional: 'Información adicional',
    noNotesYet: 'Sin notas adicionales registradas.',
    noVulnsYet: 'Sin vulnerabilidades marcadas.',

    // Pests & Solutions + Water Saved Impact
    pestsTitle: 'Plagas y soluciones',
    pestsSub: '{crop} · {area} · {location}',
    pestsAppliedCount: '{count} aplicadas',
    pestsSolutionsTitle: 'Ranking de soluciones recomendadas',
    filterAll: 'Todas',
    filterNatural: 'Natural / Orgánica',
    filterChemical: 'Química',
    symptomsLabel: 'Síntomas en campo',
    climateTriggerLabel: 'Condición climática actual',
    activeTypeLabel: 'Características / ingrediente activo',
    applicationWindowLabel: 'Ventana segura y cuidado',
    pestStatusPending: 'Pendiente',
    pestStatusInProgress: 'En curso',
    pestStatusApplied: 'Aplicada',
    waterSavedBanner: '¡Gran trabajo! Ahorraste aprox. {liters} L de agua al aplicar tus recomendaciones.',
    waterSavedBadge: '+{liters} L ahorrados',
    actionEstimatedWater: 'Ahorro estimado: ~{liters} L de agua',
    actionCompletedImpact: 'Completada · Ahorraste aprox. {liters} L de agua',
    actionCompletedImpactGeneric: 'Completada · Impacto aplicado en tu parcela',

    // Optimal Irrigation & Step-by-step Guides
    optimalIrrigationTag: 'RIEGO ÓPTIMO PERSONALIZADO',
    currentVsOptimal: 'Actual: {current} → Óptimo: {optimal}',
    savingsWater: 'Ahorro de agua',
    savingsTime: 'Tiempo',
    savingsMoney: 'Dinero',
    howToApplyTitle: 'Cómo aplicarlo paso a paso',
    showHowToApply: 'Ver proceso paso a paso',
    hideHowToApply: 'Ocultar proceso',
    materialsNeeded: 'Materiales necesarios',
    refInvestment: 'Inversión referencial',
    openTrainingGuide: 'Ver guía completa en Capacitaciones',
    trainingIrrigationBadge: 'GUÍA PERSONALIZADA DE RIEGO',
    trainingZoneNote: 'Adaptado a tu zona y suelo',
    stepsProgress: '{done} de {total} pasos completados',
  },
  qu: {
    // Header & Nav (Runasimi · Quechua Cusqueño)
    login: 'Yaykuy',
    backHome: 'Qallariyman kutiy',
    analyzing: 'Yuyaychachkan...',
    aiGemini: 'IA Gemini',
    demoLocal: 'Llaqta yuyay',
    updatingStrip: 'Qusqu pacha willakuyta musuqyachichkan, qampaq yuyaychayta rurachkan...',
    backToClimate: 'Pachaman kutiy',
    backToMore: 'Aswanman kutiy',
    navHome: 'Qallariy',
    navClimate: 'Pacha',
    navPlan: 'Yuyaychay',
    navMore: 'Aswan',
    chooseLanguage: 'Simi',

    // Landing
    landingTag: 'MYPE CHAKRAKUNAPAQ · QUSQU',
    landingTitle: 'Pachata ñawpaqta yachay. Puquyniykita waqaychay.',
    landingSub:
      'Chiqap pacha willakuyta ruraykunaman tikrayku, puquyniykiman, chakrayki hatun kayninman, allpaykiman, yakuykiman ima.',
    landingCta: 'Llamk’ayniyta qillqay',
    landingSectionTitle: 'Manaraq qarpay p’unchaw chayamuchkaptin akllay',
    landingStep1Title: 'Chakraykita qillqay',
    landingStep1Sub: 'Willay ima puquchinki, hayk’a allpa, ima rikch’aq allpa, imayna yakuman yaykunki.',
    landingStep2Title: 'Chiqap pachawan tupachiy',
    landingStep2Sub: 'Qusqu pacha willakuyta chakrayki sasachakuyninkunawan tupunakuyku.',
    landingStep3Title: 'Yuyaychayniykita ruray',
    landingStep3Sub: 'Ruraykunata qatiy, yaku pisiyayta tupuy, WhatsApp nisqantapas willakuyta chaskiy.',

    // Register
    stepOf5: 'T’aqa {step} / 5',
    loadDemo: 'Rikuchiyta churay',
    clearForm: 'Pichay',
    stepCompany: 'MYPE',
    stepCrop: 'Puquy',
    stepWater: 'Yaku',
    stepRisks: 'Sasa',
    stepExtra: 'Aswan',
    regStep1Title: 'Llamk’ayniyki',
    regStep1Sub: 'Qusqupi chakraykita tariniku chiqap pacha willakuyta apamunaykupaq.',
    regStep2Title: 'Puquyniyki',
    regStep2Sub: 'Puquyniykiman, chakrayki hatun kayninman, allpaykiman ima yuyaychayta rurayku.',
    regStep3Title: 'Imayna yakuman yaykunki',
    regStep3Sub: 'Qarpay p’unchawniykiman, yaku waqaychanaykiman ima tupachiyku.',
    regStep4Title: 'Sasachakuyniykikuna',
    regStep4Sub: 'Chakraykipi ima sasachakuykuna kan chayta akllay.',
    regStep5Title: 'Aswan willakuykuna',
    regStep5Sub:
      'Willawayku hampiykunamanta, wanukunamanta, rantiqkunaman quymantapas. Chaywan chiqap pachata tupachisaqku.',
    regBack: 'Qhipaman',
    regContinue: 'Ñawpaqman',
    regSave: 'Waqaychay hinaspa yuyaychayta ruray',

    // Home
    hello: 'Allillanchu',
    edit: 'Allichay',
    soilPrefix: 'Allpa',
    areaPrefix: 'Chaka',
    customHandlingActive: '• Sapaqchasqa llamk’ay kachkan',
    riskPrefix: 'Chiki',
    openMyPlan: 'Yuyaychayniyta kichay',
    viewTrafficLight: 'Chikikunata qhaway',
    keyActionsTitle: 'Kunan p’unchawpaq ruraykuna',
    completedOfPlan: '{done} / {total} ruraykuna tukusqa',
    viewAll: 'Llapanta qhaway',
    weatherIn: 'Pacha kaypi:',
    liveOpenMeteo: '• Kunan Open-Meteo',
    reference: '• Rikuchiy',
    humidity: 'chiri-yaku',
    wind: 'Wayra',
    nextTurn: 'Hamuq qarpay',
    forecast7Days: '7 p’unchawpaq pacha willakuy',
    viewDetail: 'Astawan qhaway',
    noRain: 'Mana para',

    // Climate
    climateTitle: 'Pacha yachay',
    updatedLabel: 'Musuqyachisqa',
    reviewRisksBtn: 'Chiki tupuyta qhaway',
    tempLabel: 'Ruphay',
    humidityLabel: 'Pacha chiri-yaku',
    outsideAir: 'Hawa wayra',
    precipLabel: 'Para',
    currentRecord: 'Kunan tupusqa',
    windLabel: 'Wayra',
    direction: 'Mayman risqan',
    next24h: 'Hamuq 24 pachakuna',
    estimatedTemp: 'Hawa ruphay tupusqa · °C',
    every3h: 'Sapa 3 pacha',
    advisoriesTitle: 'Willakuykuna',
    tapInfoHint: 'ⓘ nisqapi ñit’iy sapanka tupuypa sut’inchayninta yachanaykipaq',
    whatItMeans: '¿Imatam chakraykipaq nin?',
    helpTemp:
      'Hawa wayra hayk’a q’uñi utaq chiri kasqanta rikuchin. 22 °C pataman siqaptinqa fitotoldo punkuta kichay; tutapi 2 °C urayman chiriptinqa qasamanta hark’ay.',
    helpHumidity:
      'Wayra ukhupi hayk’a yaku wapsi kasqanta nin. Ancha achka kaptinqa (70 % patapi) qura unquykuna rikurinman; pisi kaptinqa allpa usqhaylla ch’akin.',
    helpPrecip:
      'Hayk’a para urmamuchkasqanta tupun (1 mm ninayan 1 litro yaku sapa metro cuadradopi). Sinchi paraptinqa pisillata qarpay; 0 mm kaptinqa qarpay p’unchawniykita qhaway.',
    helpWind:
      'Wayra hayk’a kallpawan phukusqanta rikuchin. 12 km/h patapi kaptinqa ama hampiychu, wayra hampita apakunman.',

    // Risks
    risksTitle: 'Chiki tupuy',
    riskHigh: 'Ancha hatun',
    riskModerate: 'Chawpi',
    riskLow: 'Pisi',
    recommendedAction: 'Allin rurana',
    openAdaptPlan: 'Yuyaychayta kichay',
    variablesConsidered: 'Qhawasqa willakuykuna',
    possibleImpact: 'Ima pasanman',
    uncertainty: 'Mana yachasqa',

    // Plan
    planTitle: 'Allichakuy yuyaychay',
    regenerate: 'Musuqyachiy',
    generating: 'Rurachkan...',
    planProgress: 'Ruraykuna ñawpaqman',
    completedCount: '{done} / {total} tukusqa',
    allFilter: 'Llapan',
    priorityLabel: 'Ñawpaq',
    whyPriority: 'Imarayku ñawpaq kan',
    executionStatus: 'Imayna kachkan',
    showTechSheet: 'Allin willakuyta qhaway',
    hideTechSheet: 'Willakuyta pakay',
    resources: 'Imakuna munakun',
    cost: 'Chanin',
    feasibility: 'Atikunmanchu',
    technicalSource: 'Yachay pukyus',
    noActionsInStatus: '"{filter}" nisqapi mana ruraykuna kanchu.',

    // More
    moreTitle: 'Aswan',
    moreSub: 'MYPE chakraykipaq yanapaykuna',
    menuProfile: 'Chakraypa sutin (Perfil)',
    menuPests: 'Khuru-kurukuna hampiy',
    menuProduction: 'Puquyniy',
    menuSimulator: 'Yaku tupuna',
    menuBusiness: 'Qullqi kamachiy',
    menuTraining: 'Yachachikuykuna',
    menuMarket: 'Qhatu yachay',
    menuWhatsapp: 'WhatsApp willakuykuna',
    editProfileBtn: 'MYPE, puquy, allpa willakuykunata allichay',

    // Simulator
    simTitle: 'Yaku tupuna',
    simBannerTitle: 'Rikuchiy tupuy',
    simBannerSub: 'Chakrayki ({area}) qarpayniyki ({schedule}) ima tupusqa. Sapa simana yaku munasqaykita churay:',
    weeklyDemand: 'Sapa simana yaku (L)',
    hypotheticalCut: 'Yaku pisiyaptin qhaway',
    base: 'Kikin',
    baseScenario: 'Kikin yaku kaptin',
    cut20Scenario: '20 % pisiyaptin',
    cut40Scenario: '40 % pisiyaptin',
    refDemand: 'Sapa simana munasqa: {demand} L',
    available: 'Kachkan',
    deficit: 'Pisin',
    coverage: 'Hayk’a aypan',
    cut20Label: '20 % pisiyay',
    cut40Label: '40 % pisiyay',
    adaptAlternative: 'Allichakuy ñan',

    // Production
    prodTitle: 'Puquyniy',
    prodCurrent: 'Kunan',
    prodCurrentSub: 'Sapa simana · willasqa',
    prodTypical: 'Sapa kuti',
    prodTypicalSub: 'Sapa simana tupuy',
    prodArea: 'Chakra hatun kaynin',
    prodSoil: 'Allpa rikch’ay',
    prodCompared: 'Sapa simana puquy tupachisqa',
    prodLow: 'Kunan · aswan pisi',
    prodHigh: 'Kunan · aswan achka',
    prodNote: 'Kay tikrayqa yaku pisiyaymanta, ruphaymanta utaq khuru-kurukunamanta kanman ({crop}).',

    // Business
    bizTitle: 'Qullqi kamachiy',
    bizSub: 'Sapa killa qullqi tupuy (allichanapaq)',
    editAmounts: 'Qullqita allichay',
    doneEditing: 'Tukusqa',
    income: 'Yaykuy qullqi',
    incomeSub: 'Killa rantikuykuna',
    costs: 'Lluqsiy qullqi',
    costsSub: 'Puquy + llamk’ay',
    result: 'Puchuq',
    resultSub: 'Yaykuy qullqimanta lluqsiynin',
    pnl: 'Yaykuy lluqsiy qullqi',
    salesIncome: 'Rantikuymanta qullqi',
    prodCosts: 'Puquy gastokuna',
    includesInputs: 'Hampi, wanu ima',
    opExpenses: 'Llamk’ay gastokuna',

    // Training
    trainTitle: 'Yachachikuykuna',
    trainSub: '{crop} puquypaq, {soil} allpapaq ima',
    completed: 'Tukusqa',
    pending: 'Suyachkan',

    // Market
    mktTitle: 'Qhatu yachay',
    mktSub: 'Qusqu qhatukunapi chanikuna',
    product: 'Puquy',
    market: 'Qhatu',
    period: 'Pacha',
    availableRef: 'Chanikuna kachkan',
    dataCoverage: 'Willakuy pacha',
    dataUpdate: 'Musuqyachisqa',
    weeklyCuscoRef: 'Qusqu sapa simana chani',

    // WhatsApp
    waTitle: 'WhatsApp',
    waSub: '{company} willakuykuna · {phone}',
    waPreviewTitle: 'Willakuy qhaway',
    waPreviewSub: 'Chiqap pacha, puquy, allpa ima tupachisqa',
    copy: 'Kikinchay',
    copied: 'Kikinchasqa',
    waPrefsTitle: 'Willakuy akllaykuna',
    waPrefsSub: 'Ima willakuykunata chaskiyta munanki chayta akllay',
    waChosenAlerts: 'Akllasqa willakuykuna',
    waFrequency: 'Hayk’aqllapi',

    // Profile
    profileTitle: 'Llamk’ayniypa willakuynin',
    profileSub: 'Chakraykimanta qillqasqa willakuykuna',
    editAllProfile: 'Llapan willakuyta allichay',
    secCompany: 'MYPE hinaspa maypi kasqan',
    secProduction: 'Puquy hinaspa allpa',
    secWater: 'Yakuman yaykuy',
    secVulnerabilities: 'Sasachakuykuna',
    secAdditional: 'Aswan willakuykuna',
    noNotesYet: 'Mana aswan willakuy qillqasqachu.',
    noVulnsYet: 'Mana sasachakuykuna akllasqachu.',

    // Pests & Solutions + Water Saved Impact
    pestsTitle: 'Khuru-kurukuna hampiy',
    pestsSub: '{crop} · {area} · {location}',
    pestsAppliedCount: '{count} hampisqa',
    pestsSolutionsTitle: 'Allin hampikuna ñiqinchasqa',
    filterAll: 'Llapan',
    filterNatural: 'Sallqa / Orgánico',
    filterChemical: 'Químico',
    symptomsLabel: 'Chakrapi rikch’aynin',
    climateTriggerLabel: 'Kunan pacha',
    activeTypeLabel: 'Ima hampi kasqan',
    applicationWindowLabel: 'Allin pacha hampinapaq',
    pestStatusPending: 'Suyachkan',
    pestStatusInProgress: 'Ruwakuchkan',
    pestStatusApplied: 'Hampisqa',
    waterSavedBanner: '¡Ancha allin! {liters} L yakuta waqaycharqanki yuyaychaykunata ruraspa.',
    waterSavedBadge: '+{liters} L waqaychasqa',
    actionEstimatedWater: 'Waqaychana yaku: ~{liters} L',
    actionCompletedImpact: 'Tukusqa · {liters} L yakuta waqaycharqanki',
    actionCompletedImpactGeneric: 'Tukusqa · Chakraykipi rurasqa',

    // Optimal Irrigation & Step-by-step Guides
    optimalIrrigationTag: 'ALLIN QARPAY QAMPAQ',
    currentVsOptimal: 'Kunan: {current} → Allin: {optimal}',
    savingsWater: 'Yaku waqaychay',
    savingsTime: 'Pacha',
    savingsMoney: 'Qullqi',
    howToApplyTitle: 'Imayna ruranapaq (paso a paso)',
    showHowToApply: 'Imayna ruranata qhaway',
    hideHowToApply: 'Pakay',
    materialsNeeded: 'Imakuna munakun',
    refInvestment: 'Chanin tupusqa',
    openTrainingGuide: 'Yachachikuykunapi llapanta qhaway',
    trainingIrrigationBadge: 'QARPAY YACHACHIKUY QAMPAQ',
    trainingZoneNote: 'Llaqtaykiman, allpaykiman tupachisqa',
    stepsProgress: '{done} / {total} ruraykuna tukusqa',
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.es;

export function t(
  lang: Language,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  let text: string = TRANSLATIONS[lang][key] ?? TRANSLATIONS.es[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}

export function translateRiskLevel(lang: Language, level: RiskLevel): string {
  if (lang === 'es') return level;
  switch (level) {
    case 'Alto':
      return 'Ancha hatun';
    case 'Moderado':
      return 'Chawpi';
    case 'Bajo':
      return 'Pisi';
    default:
      return 'Mana llapa willakuy kanchu';
  }
}

export function translatePriority(
  lang: Language,
  priority: 'Alta' | 'Media' | 'Baja'
): string {
  if (lang === 'es') return priority.toLowerCase();
  switch (priority) {
    case 'Alta':
      return 'ñawpaq kaq';
    case 'Media':
      return 'chawpi';
    case 'Baja':
      return 'pisi';
  }
}

export function translateActionStatus(lang: Language, status: ActionStatus): string {
  if (lang === 'es') return status;
  switch (status) {
    case 'Pendiente':
      return 'Suyachkan';
    case 'En ejecución':
      return 'Ruwasqa kachkan';
    case 'Completada':
      return 'Tukusqa';
    case 'No puedo realizarla':
      return 'Mana atinichu';
  }
}

export function translateActionStatusShort(lang: Language, status: ActionStatus): string {
  if (lang === 'es') {
    if (status === 'En ejecución') return 'En curso';
    if (status === 'Completada') return 'Listo';
    if (status === 'No puedo realizarla') return 'No puedo';
    return 'Pendiente';
  }
  switch (status) {
    case 'Pendiente':
      return 'Suyachkan';
    case 'En ejecución':
      return 'Ruwakuchkan';
    case 'Completada':
      return 'Tukusqa';
    case 'No puedo realizarla':
      return 'Mana atini';
  }
}

export function translateWeatherCondition(lang: Language, label: string): string {
  if (lang === 'es') return label;
  const map: Record<string, string> = {
    Despejado: "Ch'uya pacha",
    'Mayormente despejado': "Ch'uyalla pacha",
    'Parcialmente nublado': 'Puyu-puyulla',
    Nublado: 'Phuyusqa',
    Neblina: 'Phuyu',
    Llovizna: 'Iphu para',
    Lluvia: 'Para',
    'Nieve / aguanieve': 'Rit’i / chikchi',
    Chubascos: 'Sinchi para',
    'Tormenta eléctrica': "Q'aqcha para",
  };
  return map[label] ?? label;
}

export function translateDayShort(lang: Language, dayShort: string): string {
  if (lang === 'es') return dayShort;
  const map: Record<string, string> = {
    Hoy: 'Kunan',
    Lun: 'Kil',
    Mar: 'Ati',
    Mié: 'Quy',
    Jue: 'Ill',
    Vie: "Ch'a",
    Sáb: "K'u",
    Dom: 'Int',
  };
  return map[dayShort] ?? dayShort;
}
