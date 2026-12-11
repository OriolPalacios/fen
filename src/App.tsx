import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { FALLBACK_WEATHER, generateLocalFallbackAnalysis } from './data/defaults';
import { BusinessScreen } from './screens/BusinessScreen';
import { ClimateScreen } from './screens/ClimateScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LandingScreen } from './screens/LandingScreen';
import { MarketScreen } from './screens/MarketScreen';
import { MoreScreen } from './screens/MoreScreen';
import { PlanScreen } from './screens/PlanScreen';
import { ProductionScreen } from './screens/ProductionScreen';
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
  MypeProfile,
  ScreenId,
  WeatherData,
  WhatsappPrefs,
} from './types';
import {
  clearCachedAnalysis,
  loadActionStatuses,
  loadCachedAnalysis,
  loadCompletedTrainings,
  loadFinance,
  loadProfile,
  loadRegistered,
  loadWhatsappPrefs,
  saveActionStatuses,
  saveCachedAnalysis,
  saveCompletedTrainings,
  saveFinance,
  saveProfile,
  saveRegistered,
  saveWhatsappPrefs,
  type FinanceData,
} from './utils/storage';

export function App() {
  const [profile, setProfile] = useState<MypeProfile>(() => loadProfile());
  const [screen, setScreen] = useState<ScreenId>(() =>
    loadRegistered() ? 'home' : 'landing'
  );
  const [weather, setWeather] = useState<WeatherData>(FALLBACK_WEATHER);
  const [analysis, setAnalysis] = useState<AiAnalysis>(() => {
    const p = loadProfile();
    return loadCachedAnalysis(p) ?? generateLocalFallbackAnalysis(p, FALLBACK_WEATHER);
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiWarning, setAiWarning] = useState<string | undefined>(undefined);

  const [actionStatuses, setActionStatuses] = useState<Record<string, ActionStatus>>(() =>
    loadActionStatuses()
  );
  const [whatsappPrefs, setWhatsappPrefs] = useState<WhatsappPrefs>(() =>
    loadWhatsappPrefs()
  );
  const [completedTrainings, setCompletedTrainings] = useState<Record<string, boolean>>(
    () => loadCompletedTrainings()
  );
  const [finance, setFinance] = useState<FinanceData>(() => loadFinance());

  const runWeatherAndAi = useCallback(
    async (targetProfile: MypeProfile, forceAi: boolean) => {
      setIsAnalyzing(true);
      setAiWarning(undefined);

      const liveWeather = await fetchCuscoWeather(targetProfile);
      setWeather(liveWeather);

      if (!forceAi) {
        const cached = loadCachedAnalysis(targetProfile);
        if (cached) {
          setAnalysis(cached);
          setIsAnalyzing(false);
          return;
        }
      }

      const result = await generatePersonalizedAnalysis(targetProfile, liveWeather);
      setAnalysis(result.analysis);
      setAiWarning(result.warning);
      if (result.analysis.source === 'gemini') {
        saveCachedAnalysis(targetProfile, result.analysis);
      }
      setIsAnalyzing(false);
    },
    []
  );

  useEffect(() => {
    void runWeatherAndAi(profile, false);
    // Run once on mount with initial profile; subsequent updates are triggered explicitly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCompleteRegister = (newProfile: MypeProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
    saveRegistered(true);
    clearCachedAnalysis();
    setScreen('home');
    void runWeatherAndAi(newProfile, true);
  };

  const handleActionStatusChange = (actionId: string, status: ActionStatus) => {
    const next = { ...actionStatuses, [actionId]: status };
    setActionStatuses(next);
    saveActionStatuses(next);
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

  const handleUpdateFinance = (data: FinanceData) => {
    setFinance(data);
    saveFinance(data);
  };

  return (
    <AppShell
      screen={screen}
      onNavigate={setScreen}
      aiSource={analysis.source}
      isAnalyzing={isAnalyzing}
      onRefreshAi={() => void runWeatherAndAi(profile, true)}
    >
      {screen === 'landing' && (
        <LandingScreen profile={profile} analysis={analysis} onNavigate={setScreen} />
      )}
      {screen === 'register' && (
        <RegisterScreen initialProfile={profile} onComplete={handleCompleteRegister} />
      )}
      {screen === 'home' && (
        <HomeScreen
          profile={profile}
          weather={weather}
          analysis={analysis}
          actionStatuses={actionStatuses}
          aiWarning={aiWarning}
          onNavigate={setScreen}
        />
      )}
      {screen === 'climate' && (
        <ClimateScreen
          profile={profile}
          weather={weather}
          analysis={analysis}
          onNavigate={setScreen}
        />
      )}
      {screen === 'risks' && (
        <RisksScreen profile={profile} analysis={analysis} onNavigate={setScreen} />
      )}
      {screen === 'plan' && (
        <PlanScreen
          profile={profile}
          analysis={analysis}
          actionStatuses={actionStatuses}
          isAnalyzing={isAnalyzing}
          onStatusChange={handleActionStatusChange}
          onRegenerate={() => void runWeatherAndAi(profile, true)}
        />
      )}
      {screen === 'more' && <MoreScreen profile={profile} onNavigate={setScreen} />}
      {screen === 'simulator' && (
        <SimulatorScreen profile={profile} analysis={analysis} />
      )}
      {screen === 'production' && <ProductionScreen profile={profile} />}
      {screen === 'business' && (
        <BusinessScreen finance={finance} onUpdateFinance={handleUpdateFinance} />
      )}
      {screen === 'training' && (
        <TrainingScreen
          profile={profile}
          analysis={analysis}
          completedMap={completedTrainings}
          onToggleCompleted={handleToggleTraining}
        />
      )}
      {screen === 'market' && <MarketScreen profile={profile} />}
      {screen === 'whatsapp' && (
        <WhatsappScreen
          profile={profile}
          analysis={analysis}
          prefs={whatsappPrefs}
          onUpdatePrefs={handleUpdateWhatsappPrefs}
          onNavigate={setScreen}
        />
      )}
    </AppShell>
  );
}

export default App;
