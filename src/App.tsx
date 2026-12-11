import { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { LoginSectorModal } from './components/LoginSectorModal';
import {
  EMPTY_PROFILE,
  FALLBACK_WEATHER,
  SECTOR_DEMO_PROFILES,
  generateLocalFallbackAnalysis,
} from './data/defaults';
import { BusinessScreen } from './screens/BusinessScreen';
import { ClimateScreen } from './screens/ClimateScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LandingScreen } from './screens/LandingScreen';
import { MarketScreen } from './screens/MarketScreen';
import { MoreScreen } from './screens/MoreScreen';
import { PestsScreen } from './screens/PestsScreen';
import { PlanScreen } from './screens/PlanScreen';
import { ProductionScreen } from './screens/ProductionScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { RisksScreen } from './screens/RisksScreen';
import { SimulatorScreen } from './screens/SimulatorScreen';
import { TrainingScreen } from './screens/TrainingScreen';
import { WhatsappScreen } from './screens/WhatsappScreen';
import { generatePersonalizedAnalysis } from './services/gemini';
import { fetchCuscoWeather } from './services/weather';
import type {
  ActionStatus,
  AiAnalysis,
  Language,
  MypeProfile,
  PestSolutionStatus,
  ScreenId,
  WeatherData,
  WhatsappPrefs,
} from './types';
import {
  clearCachedAnalysis,
  clearRegisterDraft,
  loadActionStatuses,
  loadCachedAnalysis,
  loadCompletedTrainings,
  loadFinance,
  loadIrrigationStepsDone,
  loadLanguage,
  loadLastScreen,
  loadPestStatuses,
  loadProfile,
  loadRegistered,
  loadWhatsappPrefs,
  saveActionStatuses,
  saveCachedAnalysis,
  saveCompletedTrainings,
  saveFinance,
  saveIrrigationStepsDone,
  saveLanguage,
  saveLastScreen,
  savePestStatuses,
  saveProfile,
  saveRegisterDraft,
  saveRegistered,
  saveWhatsappPrefs,
  type FinanceData,
} from './utils/storage';

export function App() {
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [profile, setProfile] = useState<MypeProfile>(() => loadProfile());
  const [screen, setScreen] = useState<ScreenId>(() => loadLastScreen('landing'));
  const [weather, setWeather] = useState<WeatherData>(FALLBACK_WEATHER);
  const [analysis, setAnalysis] = useState<AiAnalysis>(() => {
    const p = loadProfile();
    const lang = loadLanguage();
    const cached = loadCachedAnalysis(p, lang);
    const fb = generateLocalFallbackAnalysis(p, FALLBACK_WEATHER, lang);
    if (!cached) return fb;
    return {
      ...fb,
      ...cached,
      pestsGuide:
        Array.isArray(cached.pestsGuide) && cached.pestsGuide.length > 0
          ? cached.pestsGuide
          : fb.pestsGuide,
      irrigationPlan: cached.irrigationPlan?.recommendedMethod
        ? cached.irrigationPlan
        : fb.irrigationPlan,
    };
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiWarning, setAiWarning] = useState<string | undefined>(undefined);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [actionStatuses, setActionStatuses] = useState<Record<string, ActionStatus>>(() =>
    loadActionStatuses()
  );
  const [pestStatuses, setPestStatuses] = useState<Record<string, PestSolutionStatus>>(
    () => loadPestStatuses()
  );
  const [whatsappPrefs, setWhatsappPrefs] = useState<WhatsappPrefs>(() =>
    loadWhatsappPrefs()
  );
  const [completedTrainings, setCompletedTrainings] = useState<Record<string, boolean>>(
    () => loadCompletedTrainings()
  );
  const [irrigationStepsDone, setIrrigationStepsDone] = useState<Record<number, boolean>>(
    () => loadIrrigationStepsDone()
  );
  const [finance, setFinance] = useState<FinanceData>(() => loadFinance());

  const requestIdRef = useRef(0);
  const currentLangRef = useRef<Language>(language);

  const runWeatherAndAi = useCallback(
    async (targetProfile: MypeProfile, forceAi: boolean, targetLang: Language) => {
      const reqId = ++requestIdRef.current;
      setIsAnalyzing(true);
      setAiWarning(undefined);

      const liveWeather = await fetchCuscoWeather(targetProfile);
      if (reqId !== requestIdRef.current) return;
      setWeather(liveWeather);

      if (!forceAi) {
        const cached = loadCachedAnalysis(targetProfile, targetLang);
        if (
          cached &&
          Array.isArray(cached.pestsGuide) &&
          cached.pestsGuide.length > 0 &&
          cached.irrigationPlan?.recommendedMethod
        ) {
          if (reqId === requestIdRef.current && targetLang === currentLangRef.current) {
            setAnalysis(cached);
            setIsAnalyzing(false);
          }
          return;
        }
      }

      const result = await generatePersonalizedAnalysis(
        targetProfile,
        liveWeather,
        targetLang
      );

      if (result.analysis.source === 'gemini') {
        saveCachedAnalysis(targetProfile, result.analysis, targetLang);
      }

      if (reqId === requestIdRef.current && targetLang === currentLangRef.current) {
        setAnalysis(result.analysis);
        setAiWarning(result.warning);
        setIsAnalyzing(false);
      }
    },
    []
  );

  useEffect(() => {
    void runWeatherAndAi(profile, false, language);
    // Run once on mount with initial profile; subsequent updates are triggered explicitly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLanguageChange = (nextLang: Language) => {
    if (nextLang === language) return;
    currentLangRef.current = nextLang;
    requestIdRef.current += 1;
    setLanguage(nextLang);
    saveLanguage(nextLang);
    const cached = loadCachedAnalysis(profile, nextLang);
    if (cached) {
      setAnalysis(cached);
      setAiWarning(undefined);
      setIsAnalyzing(false);
    } else {
      setAnalysis(generateLocalFallbackAnalysis(profile, weather, nextLang));
      void runWeatherAndAi(profile, false, nextLang);
    }
  };

  const handleNavigate = useCallback((nextScreen: ScreenId) => {
    setScreen(nextScreen);
    saveLastScreen(nextScreen);
  }, []);

  const handleCompleteRegister = (newProfile: MypeProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
    saveRegistered(true);
    clearRegisterDraft();
    clearCachedAnalysis();
    handleNavigate('home');
    void runWeatherAndAi(newProfile, true, language);
  };

  const handleSelectSectorDemo = (sector: string) => {
    const demo = SECTOR_DEMO_PROFILES[sector] ?? SECTOR_DEMO_PROFILES.Agropecuario;
    setShowLoginModal(false);
    setProfile(demo);
    saveProfile(demo);
    saveRegistered(true);
    clearRegisterDraft();
    clearCachedAnalysis();
    setAnalysis(generateLocalFallbackAnalysis(demo, weather, language));
    handleNavigate('home');
    void runWeatherAndAi(demo, true, language);
  };

  const handleStartRegisterSector = (sector: string) => {
    const draftProfile: MypeProfile = {
      ...EMPTY_PROFILE,
      sector,
    };
    setShowLoginModal(false);
    saveRegisterDraft({ step: 1, form: draftProfile });
    handleNavigate('register');
  };

  const handleActionStatusChange = (actionId: string, status: ActionStatus) => {
    const next = { ...actionStatuses, [actionId]: status };
    setActionStatuses(next);
    saveActionStatuses(next);
  };

  const handlePestStatusChange = (solutionId: string, status: PestSolutionStatus) => {
    const next = { ...pestStatuses, [solutionId]: status };
    setPestStatuses(next);
    savePestStatuses(next);
  };

  const handleUpdateWhatsappPrefs = (prefs: WhatsappPrefs) => {
    setWhatsappPrefs(prefs);
    saveWhatsappPrefs(prefs);
  };

  const handleToggleTraining = (id: string) => {
    const next = { ...completedTrainings, [id]: !completedTrainings[id] };
    setCompletedTrainings(next);
    saveCompletedTrainings(next);
  };

  const handleToggleIrrigationStep = (idx: number) => {
    const next = { ...irrigationStepsDone, [idx]: !irrigationStepsDone[idx] };
    setIrrigationStepsDone(next);
    saveIrrigationStepsDone(next);
  };

  const handleUpdateFinance = (data: FinanceData) => {
    setFinance(data);
    saveFinance(data);
  };

  return (
    <AppShell
      screen={screen}
      onNavigate={handleNavigate}
      onLoginClick={() => setShowLoginModal(true)}
      aiSource={analysis.source}
      isAnalyzing={isAnalyzing}
      onRefreshAi={() => void runWeatherAndAi(profile, true, language)}
      language={language}
      onLanguageChange={handleLanguageChange}
    >
      <LoginSectorModal
        open={showLoginModal}
        hasSavedProfile={loadRegistered()}
        savedCompanyName={profile.companyName || 'Mi MYPE'}
        onClose={() => setShowLoginModal(false)}
        onContinueSaved={() => {
          setShowLoginModal(false);
          handleNavigate('home');
        }}
        onSelectSectorDemo={handleSelectSectorDemo}
        onStartRegisterSector={handleStartRegisterSector}
      />
      {screen === 'landing' && (
        <LandingScreen
          profile={profile}
          analysis={analysis}
          language={language}
          onNavigate={handleNavigate}
          onLoginClick={() => setShowLoginModal(true)}
        />
      )}
      {screen === 'register' && (
        <RegisterScreen
          initialProfile={profile}
          language={language}
          onComplete={handleCompleteRegister}
        />
      )}
      {screen === 'home' && (
        <HomeScreen
          profile={profile}
          weather={weather}
          analysis={analysis}
          actionStatuses={actionStatuses}
          aiWarning={aiWarning}
          language={language}
          onNavigate={handleNavigate}
        />
      )}
      {screen === 'climate' && (
        <ClimateScreen
          profile={profile}
          weather={weather}
          analysis={analysis}
          language={language}
          onNavigate={handleNavigate}
        />
      )}
      {screen === 'risks' && (
        <RisksScreen
          profile={profile}
          analysis={analysis}
          language={language}
          onNavigate={handleNavigate}
        />
      )}
      {screen === 'plan' && (
        <PlanScreen
          profile={profile}
          analysis={analysis}
          actionStatuses={actionStatuses}
          isAnalyzing={isAnalyzing}
          language={language}
          onStatusChange={handleActionStatusChange}
          onRegenerate={() => void runWeatherAndAi(profile, true, language)}
          onNavigate={handleNavigate}
        />
      )}
      {screen === 'more' && (
        <MoreScreen profile={profile} language={language} onNavigate={handleNavigate} />
      )}
      {screen === 'profile' && (
        <ProfileScreen profile={profile} language={language} onNavigate={handleNavigate} />
      )}
      {screen === 'pests' && (
        <PestsScreen
          profile={profile}
          weather={weather}
          analysis={analysis}
          pestStatuses={pestStatuses}
          language={language}
          onStatusChange={handlePestStatusChange}
        />
      )}
      {screen === 'simulator' && (
        <SimulatorScreen profile={profile} analysis={analysis} language={language} />
      )}
      {screen === 'production' && (
        <ProductionScreen profile={profile} language={language} />
      )}
      {screen === 'business' && (
        <BusinessScreen
          finance={finance}
          language={language}
          onUpdateFinance={handleUpdateFinance}
        />
      )}
      {screen === 'training' && (
        <TrainingScreen
          profile={profile}
          analysis={analysis}
          completedMap={completedTrainings}
          irrigationStepsDone={irrigationStepsDone}
          language={language}
          onToggleCompleted={handleToggleTraining}
          onToggleIrrigationStep={handleToggleIrrigationStep}
        />
      )}
      {screen === 'market' && <MarketScreen profile={profile} language={language} />}
      {screen === 'whatsapp' && (
        <WhatsappScreen
          profile={profile}
          analysis={analysis}
          prefs={whatsappPrefs}
          language={language}
          onUpdatePrefs={handleUpdateWhatsappPrefs}
          onNavigate={handleNavigate}
        />
      )}
    </AppShell>
  );
}

export default App;
